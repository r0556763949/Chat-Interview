const { sendPromptAndQaFromEnv } = require('../../shared/openai.service');
const { calculateFinalScore } = require('../../shared/score.service');
const { parseJsonResponse, buildRawAnswersMap, buildScoreArrays } = require('../../shared/utils');
const fs = require('fs/promises');
const path = require('path');

async function createConversationEntity(candidateId, answers, providedQuestions = null) {
  if (!candidateId) throw new Error('candidateId is required.');

  let questions = Array.isArray(providedQuestions) ? providedQuestions : [];
  if (questions.length === 0) {
    const qaFilePath = process.env.QA_FILE_PATH || path.join(__dirname, '..', '..', 'data', 'questions.json');
    const resolvedPath = path.isAbsolute(qaFilePath) ? qaFilePath : qaFilePath;
    const qaContent = await fs.readFile(resolvedPath, 'utf8');
    const qaData = JSON.parse(qaContent);
    if (Array.isArray(qaData)) questions = qaData.map(item => item.question || item);
    else if (qaData.questions) questions = qaData.questions;
  }

  let aiResult;
  try {
    aiResult = await sendPromptAndQaFromEnv(questions, answers);
  } catch (err) {
    console.error('[conversation.service] AI call failed:', err?.message || err);
    throw err;
  }

  const analysis = parseJsonResponse(aiResult);

  const technical = analysis.technical || {};
  let finalScore = 0;
  if (technical.location === 0 || technical.availability === 0) {
    finalScore = 0;
  } else {
    const { scoreValues, weightValues } = buildScoreArrays(analysis);
    finalScore = calculateFinalScore(scoreValues, weightValues);
  }

  return {
    candidateId,
    Id: `${candidateId}-${Date.now()}`,
    timestamp: new Date().toISOString(),
    answers: answers.map(a => a),
    technical: analysis.technical || {},
    scores: analysis.scores || {},
    experienceLevel: Number(analysis.experienceLevel ?? 0),
    finalScore,
    recommendedRole: analysis.recommendedRole ?? 0,
    summary: analysis.summary ?? '',
    insights: Array.isArray(analysis.insights) ? analysis.insights : [],
    recommendedQuestions: Array.isArray(analysis.recommendedQuestions) ? analysis.recommendedQuestions : [],
    rawAnswers: buildRawAnswersMap(answers),
  };
}

module.exports = { createConversationEntity };
