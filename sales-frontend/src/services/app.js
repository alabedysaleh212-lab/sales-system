// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const mysql = require('mysql2/promise');

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'military_db',
  waitForConnections: true,
  connectionLimit: 10
});

// GET /api/employees
app.get('/api/employees', async (_req, res) => {
  const [rows] = await pool.query(
    'SELECT id, full_name, military_number, rank_title, branch FROM employees ORDER BY id DESC'
  );
  res.json(rows);
});

// POST /api/employees
app.post('/api/employees', upload.single('file'), async (req, res) => {
  try {
    const name = req.body.name || req.body.full_name;
    if (!name || !name.trim()) return res.status(400).json({ error: 'الاسم مطلوب' });

    const {
      branch, military_number, rank, national_id, classification,
      phone, bank, account_number, marital_status, insurance_number,
      mother_name, birth_date, birth_place, city, nearest_point,
      education, scientific_specialty, assign_unit, assign_date,
      secondment_unit, secondment_date, secondment_end_date,
      blood_type, id_card_number, passport_number, job_assigned,
      current_affiliation, previous_affiliation, assigned_rank,
      last_promotion_date, degree, promotion_type, promotion_decision_number
    } = req.body;

    const photoBuffer = req.file ? req.file.buffer : null;

    const sql = `
      INSERT INTO employees (
        branch, full_name, military_number, rank_title, national_id, classification,
        phone, bank, account_number, marital_status, insurance_number,
        mother_name, birth_date, birth_place, city, nearest_point,
        education, scientific_specialty, assign_unit, assign_date,
        secondment_unit, secondment_date, secondment_end_date,
        blood_type, id_card_number, passport_number, job_assigned,
        current_affiliation, previous_affiliation, assigned_rank,
        last_promotion_date, degree, promotion_type,
        promotion_decision_number, photo
      ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    `;

    const values = [
      branch, name, military_number, rank, national_id, classification,
      phone, bank, account_number, marital_status, insurance_number,
      mother_name, birth_date || null, birth_place, city, nearest_point,
      education, scientific_specialty, assign_unit, assign_date || null,
      secondment_unit, secondment_date || null, secondment_end_date || null,
      blood_type, id_card_number, passport_number, job_assigned,
      current_affiliation, previous_affiliation, assigned_rank,
      last_promotion_date || null, degree, promotion_type,
      promotion_decision_number, photoBuffer
    ];

    const [result] = await pool.execute(sql, values);
    res.status(201).json({ message: 'تم الحفظ بنجاح', id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'فشل الإدخال', details: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server ready on port ${PORT}`));

process.on('SIGINT', async () => {
  await pool.end();
  process.exit(0);
});