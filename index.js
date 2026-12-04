const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: 'postgresql://neondb_owner:npg_F9bHDjaZCvO0@ep-hidden-tooth-be84ssz6-pooler.c-9.us-east-2.aws.neon.tech/Solicitudes?sslmode=require',
  ssl: { rejectUnauthorized: false }
});

app.get('/', (req, res) => {
  res.send('API de Vacaciones activa y funcionando correctamente');
});

app.get('/dias-libres', async (req, res) => {
  try {
    const { email } = req.query;
    const result = await pool.query(
      'SELECT * FROM dias_libres WHERE email = $1 LIMIT 1',
      [email]
    );
    res.json(result.rows[0] || {});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.patch('/dias-libres/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { vacation_days } = req.body;
    const result = await pool.query(
      'UPDATE dias_libres SET vacation_days = $1 WHERE id = $2 RETURNING *',
      [vacation_days, id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`API lista y corriendo en el puerto ${PORT}`);
});

server.on('error', (err) => {
  console.error('Error al iniciar el servidor:', err);
});

