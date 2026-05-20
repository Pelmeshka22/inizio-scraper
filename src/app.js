const express = require('express');
const path = require('path');
const { scrapeGoogle } = require('./scraper');

const app = express();

app.use(express.static(path.join(__dirname, '../public')));
app.use(express.json());

app.get('/api/search', async (req, res) => {
  const keyword = req.query.keyword;
  if (!keyword) {
    return res.status(400).json({ error: 'Chybí klíčové slovo (keyword)' });
  }

  try {
    const results = await scrapeGoogle(keyword);
    res.json({ keyword, results });
  } catch (error) {
    res.status(500).json({ error: 'Nepodařilo se načíst výsledky z Google' });
  }
});

module.exports = app;