require('dotenv').config();
const path = require('path');
const fs = require('fs/promises');
const { sendPromptAndQaFromEnv } = require('../src/shared/openai.service');

(async () => {
  try {
    const questionsPath = path.join(__dirname, '..', 'src', 'data', 'questions.json');
    const answersPath = path.join(__dirname, '..', 'src', 'data', 'answers.json');

    const [questionsRaw, answersRaw] = await Promise.all([
      fs.readFile(questionsPath, 'utf8'),
      fs.readFile(answersPath, 'utf8'),
    ]);

    const questions = JSON.parse(questionsRaw);
    const answers = JSON.parse(answersRaw);

    console.log('מפעיל sendPromptAndQaFromEnv עם התוכן של questions.json ו-answers.json...');
    const result = await sendPromptAndQaFromEnv(questions, answers);
    console.log('--- תוצאה מהמודל ---');
    console.log(result);
    console.log('---------------------');
  } catch (err) {
    console.error('שגיאה בהרצת הבדיקה:', err);
    process.exitCode = 1;
  }
})();
