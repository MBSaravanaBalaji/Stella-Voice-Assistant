import express from 'express';
import voiceController from '../controllers/voiceController.js';

const router = express.Router();

router.post('/welcome', voiceController.handleWelcome.bind(voiceController));
router.post('/process', voiceController.handleProcess.bind(voiceController));
router.post('/status', voiceController.handleStatus.bind(voiceController));

export default router;
