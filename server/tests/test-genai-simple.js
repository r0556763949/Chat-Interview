require('dotenv').config();
const axios = require('axios');

const apiKey = process.env.GOOGLE_API_KEY;
const model = process.env.GENAI_MODEL || 'gemma-3-4b-it';
const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

const data = {
  contents: [{
    parts: [{ text: "תגיד 'היי, אני עובד מתוך Node.js!'" }]
  }]
};

console.log('שולח בקשה מ-Node.js...');

axios.post(url, data)
  .then(response => {
    const answer = response.data.candidates?.[0]?.content?.parts?.[0]?.text;
    console.log('----------------------------');
    console.log('תשובה מה-AI:', answer);
    console.log('----------------------------');
  })
  .catch(error => {
    console.error('קרתה שגיאה:', error.response ? error.response.data : error.message);
  });
