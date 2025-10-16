const { Client } = require('pg');

const client = new Client({
  user: 'postgres',
  host: 'localhost',
  database: 'salesdb',
  password: 'Sa19961994',
  port: 5435,
});

async function run() {
  try {
    await client.connect();
    console.log('✅ تم الاتصال بقاعدة البيانات بنجاح');

    // إدخال مفيد: يتجاهل المنتجات المكررة بحسب الاسم
    await client.query(`
      INSERT INTO products (name, description, price, stock)
      VALUES
        ('Laptop Dell', 'Core i7, 16GB RAM, 512GB SSD', 3500.00, 10),
        ('iPhone 14', '128GB Midnight', 4200.00, 5),
        ('Samsung TV 55"', 'Smart 4K UHD', 2800.00, 8)
      ON CONFLICT (name) DO NOTHING;
    `);

    console.log('✅ تم محاولة إدخال المنتجات (التكرار تجاهل تلقائياً)');
    const res = await client.query('SELECT * FROM products ORDER BY id;');
    console.table(res.rows);
  } catch (err) {
    console.error('❌ حدث خطأ أثناء التنفيذ:', err);
  } finally {
    await client.end();
  }
}

run();
