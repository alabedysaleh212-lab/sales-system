// createOrder.js (debug + robust)
const { Client } = require('pg');

const dbConfig = {
  user: 'postgres',
  host: 'localhost',
  database: 'salesdb',
  password: 'Sa19961994', // حرّكها إن كانت مختلفة
  port: 5435,             // مهم: استخدم 5435 كما في جهازك
};

async function run() {
  const client = new Client(dbConfig);
  try {
    await client.connect();

    // DEBUG: اتصال وبيانات السيرفر
    const info = await client.query("SELECT current_database() AS db, current_user AS user, inet_server_port() AS port");
    console.log('Connected info:', info.rows[0]);

    // 1) أعرض العملاء الموجودين
    const customers = await client.query('SELECT id, name FROM customers ORDER BY id');
    console.log('Customers:', customers.rows);

    // إذا لم يوجد عميل واحد على الأقل، أدرج عميل تجريبي ثم استخدمه
    let customerId;
    if (customers.rowCount === 0) {
      const ins = await client.query(
        "INSERT INTO customers (name, email, phone) VALUES ($1,$2,$3) RETURNING id",
        ['Auto Customer', 'auto@example.com', '0500000000']
      );
      customerId = ins.rows[0].id;
      console.log('Inserted test customer id =', customerId);
    } else {
      // هنا نأخذ أول عميل متاح (أمن للتجارب)
      customerId = customers.rows[0].id;
      console.log('Using existing customer id =', customerId);
    }

    // 2) اعرض المنتجات المتاحة (id, price, stock)
    const productsAll = await client.query('SELECT id, name, price, stock FROM products ORDER BY id');
    console.log('Products (first 10):');
    console.table(productsAll.rows.slice(0, 10));

    if (productsAll.rowCount === 0) {
      throw new Error('لا يوجد منتجات في جدول products. أضف منتجات أولاً.');
    }

    // اختر منتجين اختباريين (أو واحد إن لم يتوفر أكثر)
    const chosen = [];
    chosen.push({ product_id: productsAll.rows[0].id, quantity: 1 });
    if (productsAll.rowCount > 1) chosen.push({ product_id: productsAll.rows[1].id, quantity: 1 });

    console.log('Will try to create order for customer', customerId, 'with items:', chosen);

    // 3) بدء المعاملة (transaction)
    await client.query('BEGIN');

    // سنستعمل قفل FOR UPDATE على صفوف المنتجات لترتيب الأمان
    let totalAmount = 0;
    for (const it of chosen) {
      console.log('Checking product id', it.product_id, 'qty', it.quantity);
      const prod = await client.query('SELECT id, price, stock FROM products WHERE id = $1 FOR UPDATE', [it.product_id]);
      if (prod.rowCount === 0) throw new Error(`Product ${it.product_id} not found`);
      const prodRow = prod.rows[0];
      if (prodRow.stock < it.quantity) throw new Error(`Insufficient stock for product ${it.product_id}`);
      const lineTotal = Number(prodRow.price) * it.quantity;
      totalAmount += lineTotal;
    }

    // 4) أدخل طلب في orders وارجع id
    const orderInsert = await client.query(
      'INSERT INTO orders (customer_id, order_date, total_amount) VALUES ($1, NOW(), $2) RETURNING id',
      [customerId, totalAmount]
    );
    const orderId = orderInsert.rows[0].id;
    console.log('Created order id =', orderId, 'total =', totalAmount);

    // 5) أدخل بنود الطلب وحدث المخزون
    for (const it of chosen) {
      const prodRow = (await client.query('SELECT price, stock FROM products WHERE id = $1 FOR UPDATE', [it.product_id])).rows[0];
      const lineTotal = Number(prodRow.price) * it.quantity;

      // تأكد اسم جدول البنود: إذا جدولك اسمه order_items فاستعمله (هنا نستخدم order_items)
      await client.query(
        `INSERT INTO order_items (order_id, product_id, quantity, price, line_total)
         VALUES ($1, $2, $3, $4, $5)`,
        [orderId, it.product_id, it.quantity, prodRow.price, lineTotal]
      );

      await client.query('UPDATE products SET stock = stock - $1 WHERE id = $2', [it.quantity, it.product_id]);
    }

    await client.query('COMMIT');
    console.log('✅ Order created successfully. Order id =', orderId);

  } catch (err) {
    try { await client.query('ROLLBACK'); } catch(e){/*ignore*/ }
    console.error('❌ Error:', err.message || err);
  } finally {
    await client.end();
  }
}

run();
