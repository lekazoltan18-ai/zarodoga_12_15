const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'focis_kviz'
});

// 1. Kviz kerdesek lekerese
app.get('/api/kerdesek', (req, res) => {
    const sql = 'SELECT * FROM kerdesek ORDER BY RAND()';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ hiba: err.message });
        res.json(results);
    });
});

// 2. Parosito adatok lekerese (5 kulonbozo klubbal)
app.get('/api/parosito', (req, res) => {
    const sql = 'SELECT * FROM parosito ORDER BY RAND()';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ hiba: err.message });

        const egyediParok = [];
        const hasznaltKlubok = new Set();

        for (const sor of results) {
            if (!hasznaltKlubok.has(sor.klub)) {
                hasznaltKlubok.add(sor.klub);
                egyediParok.push(sor);
            }
            if (egyediParok.length === 5) break;
        }

        res.json(egyediParok);
    });
});

// 3. Ki vagyok en? feladvanyok lekerese (5 darab)
app.get('/api/kivagyoken', (req, res) => {
    const sql = 'SELECT * FROM ki_vagyok_en ORDER BY RAND() LIMIT 5';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ hiba: err.message });
        res.json(results);
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`A backend szerver fut a http://localhost:${3000} cimen`);
});
