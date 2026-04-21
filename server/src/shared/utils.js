function parseJsonResponse(response) {
  if (typeof response !== 'string') return response;

  let trimmed = response.trim();
  if (trimmed.startsWith('{\n  {')) {
    trimmed = trimmed.replace(/^\{\s*\{/, '{');
  }
  const lastBrace = trimmed.lastIndexOf('}');
  if (lastBrace !== -1) trimmed = trimmed.slice(0, lastBrace + 1);
  const firstBrace = trimmed.indexOf('{');
  if (firstBrace > 0) trimmed = trimmed.slice(firstBrace);

  try {
    return JSON.parse(trimmed);
  } catch (error) {
    // Try extract first JSON object
    const match = trimmed.match(/\{[\s\S]*\}/);
    if (match) {
      try { return JSON.parse(match[0]); } catch (e) { /* fallthrough */ }
    }
    throw new Error('Unable to parse AI response as JSON. ' + error.message);
  }
}

function buildRawAnswersMap(answers) {
  if (!Array.isArray(answers)) return {};
  return answers.reduce((acc, answer, index) => {
    acc[`q${index + 1}`] = answer;
    return acc;
  }, {});
}

function buildScoreArrays(analysis) {
  const scores = analysis.scores || {};
  const scoreValues = [
    scores.motivation ?? 0,
    scores.verbalAbility ?? 0,
    scores.peopleSkills ?? 0,
    scores.salesOrientation ?? 0,
    scores.targetOrientation ?? 0
  ];
  const weightValues = [30, 20, 20, 15, 15];
  return { scoreValues, weightValues };
}

module.exports = {
  parseJsonResponse,
  buildRawAnswersMap,
  buildScoreArrays,
};
