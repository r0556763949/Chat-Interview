const express = require('express');
const router = express.Router();
const { createConversationEntity } = require('./conversation.service');

router.post('/', async (req, res) => {
  const { candidateId, answers } = req.body;
  if (!candidateId || !Array.isArray(answers)) {
    return res.status(400).json({ error: 'candidateId and answers are required' });
  }
  try {
    const entity = await createConversationEntity(candidateId, answers);
    return res.status(200).json(entity);
  } catch (err) {
    return res.status(500).json({ error: err.message || 'AI/service error' });
  }
});

module.exports = router;
