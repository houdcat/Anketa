const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

// Token z environment proměnné (nebo fallback pro lokální testování)
const RESET_TOKEN = process.env.ADMIN_TOKEN || 'superTajnyToken123';

app.use(express.json());
app.use(express.static('public'));

// Pomocná funkce pro čtení dat
function readData() {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return { pc: 0, ps: 0, xbox: 0, switch: 0 };
    }
}

// Pomocná funkce pro zápis dat
function writeData(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

// F2: Vrátí aktuální výsledky
app.get('/api/results', (req, res) => {
    const results = readData();
    res.json(results);
});

// F1: Zpracuje nový hlas
app.post('/api/vote', (req, res) => {
    const { option } = req.body;
    const currentData = readData();

    if (currentData.hasOwnProperty(option)) {
        currentData[option] += 1;
        writeData(currentData);
        res.json({ message: 'Hlas úspěšně uložen.', results: currentData });
    } else {
        res.status(400).json({ error: 'Neplatná možnost hlasování.' });
    }
});

// F3: Reset hlasování
app.post('/api/reset', (req, res) => {
    const { token } = req.body;

    if (token === RESET_TOKEN) {
        const resetData = { pc: 0, ps: 0, xbox: 0, switch: 0 };
        writeData(resetData);
        res.json({ message: 'Hlasování bylo úspěšně resetováno.', results: resetData });
    } else {
        res.status(401).json({ error: 'Neplatný token. Reset zamítnut.' });
    }
});

app.listen(PORT, () => {
    console.log(`Server běží na portu ${PORT}`);
});