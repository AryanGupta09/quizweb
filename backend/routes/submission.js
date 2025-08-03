const express = require('express');
const router = express.Router();
const submissionController = require('../controllers/submissionController');
const { verifyToken } = require('../utils/auth');

router.post('/submit', verifyToken, submissionController.submitAnswers);
router.get('/me', verifyToken, submissionController.getMySubmissions);

module.exports = router; 