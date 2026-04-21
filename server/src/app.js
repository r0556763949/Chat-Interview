const express = require('express');
const conversationRoutes = require('./features/conversation/conversation.routes');
const candidateRoutes = require('./features/candidate/candidate.routes');

const app = express();
app.use(express.json());

app.use('/conversation', conversationRoutes);
app.use('/candidates', candidateRoutes);

app.get('/', (_req, res) => res.send('API running'));

module.exports = app;
