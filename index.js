const express = require('express');
const fetch   = require('node-fetch');
const app     = express();

// Your GAS Web App URL — from WEB_APP_URL in TelegramBot.gs
const GAS_URL = 'https://script.google.com/macros/s/AKfycbyRac1ceQHUMS3xrRAArGLV4IopYn-p6ffWlUUzGagMw2_BelYbgvE_1wWROzPttzvd/exec';

app.use(express.json());

// Main webhook — Telegram sends all messages here
app.post('/', async (req, res) => {
  res.sendStatus(200); // Ack Telegram instantly (<200ms) — no more timeouts
  fetch(GAS_URL, {     // Forward to GAS in the background
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(req.body)
  }).catch(e => console.error('Forward error:', e.message));
});

// GET ping — keepWebAppWarm pings this to prevent Render cold starts
app.get('/', (req, res) => res.send('OK'));

app.listen(process.env.PORT || 3000, () => console.log('Lead proxy running'));
