require('dotenv').config();
const { sendPromptAndQa } = require('../src/shared/openai.service');

(async () => {
  try {
    const prompt = 'אנא ספק סיכום קצר של המועמד בהתבסס על השאלות והתשובות הבאות. החזר JSON אם אפשר.';
    const questions = ['מה הניסיון שלך במכירות?', 'כיצד אתה מתמודד עם לחץ?'];
    const answers = ['יש לי 3 שנים ניסיון במכירות חוץ', 'אני מתרכז בנשימות ובגישה מסודרת'];

    const result = await sendPromptAndQa(prompt, questions, answers);
    console.log('sendPromptAndQa result:', result);
  } catch (err) {
    console.error('Error calling sendPromptAndQa:', err);
  }
})();
