require('dotenv').config();
const path = require('path');
const fs = require('fs/promises');
const { createConversationEntity } = require('../src/features/conversation/conversation.service');

(async () => {
  try {
    const answersPath = path.join(__dirname, '..', 'src', 'data', 'answers.json');
    const answersRaw = await fs.readFile(answersPath, 'utf8');
    const answers = JSON.parse(answersRaw);

    const candidateId = 'test-candidate-1';
    console.log('מפעיל createConversationEntity...');
    const entity = await createConversationEntity(candidateId, answers);
    console.log('--- תוצאת createConversationEntity ---');
    console.log(JSON.stringify(entity, null, 2));
    console.log('---------------------------------------');
  } catch (err) {
    console.error('שגיאה בהרצת createConversationEntity:', err);
    process.exitCode = 1;
  }
})();
