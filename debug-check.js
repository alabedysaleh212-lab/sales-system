// debug-check.js
const { Client } = require('pg');

const client = new Client({
  user: 'postgres',       // ← اسم المستخدم
  host: 'localhost',      // ← لا تغيّره
  database: 'salesdb',    // ← اسم قاعدة البيانات
  password: 'Sa19961994', // ← كلمة المرور
  port: 5435,             // ← غيّرها إلى 5435 إذا استخدمت هذا المنفذ في PostgreSQL
});

async function debugCheck() {
  try {
    await client.connect();
    console.log('✅ تم الاتصال بقاعدة البيانات بنجاح');

    const res = await client.query('SELECT * FROM products;');
    console.log('📦 المنتجات الموجودة في قاعدة البيانات:');
    console.table(res.rows);
  } catch (err) {
    console.error('❌ حدث خطأ أثناء الاتصال أو تنفيذ الاستعلام:', err);
  } finally {
    await client.end();
  }
}

debugCheck();
