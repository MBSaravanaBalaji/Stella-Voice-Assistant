import twilioService from '../services/twilioService.js';
import claudeService from '../services/claudeService.js';
import menuModel from '../models/menuModel.js';
import orderModel from '../models/orderModel.js';
import reservationModel from '../models/reservationModel.js';

class VoiceController {
  async handleWelcome(req, res) {
    try {
      const twiml = twilioService.generateWelcomeResponse();
      res.type('text/xml');
      res.send(twiml);
    } catch (error) {
      console.error('Welcome error:', error);
      res.type('text/xml');
      res.send(twilioService.generateErrorResponse());
    }
  }

  async handleProcess(req, res) {
    try {
      const { SpeechResult, CallSid } = req.body;
      const userMessage = SpeechResult || '';

      if (!userMessage) {
        const twiml = twilioService.generateGatherResponse(
          "I didn't catch that. Could you please repeat?"
        );
        res.type('text/xml');
        return res.send(twiml);
      }

      // Get current menu
      const menu = await menuModel.getAvailableItems();

      // Process with Claude
      const result = await claudeService.processConversation(CallSid, userMessage, menu);

      // Emit to frontend via Socket.IO
      if (req.app.get('io')) {
        req.app.get('io').emit('call-update', {
          callSid: CallSid,
          userMessage,
          assistantMessage: result.message,
          timestamp: new Date().toISOString()
        });
      }

      // If we have structured data, process it
      if (result.structuredData) {
        await this.handleStructuredData(result.structuredData, req.app.get('io'));
        claudeService.clearConversation(CallSid);

        const twiml = twilioService.generateFinalResponse(result.message);
        res.type('text/xml');
        return res.send(twiml);
      }

      // Continue conversation
      const twiml = twilioService.generateGatherResponse(result.message);
      res.type('text/xml');
      res.send(twiml);
    } catch (error) {
      console.error('Process error:', error);
      res.type('text/xml');
      res.send(twilioService.generateErrorResponse());
    }
  }

  async handleStructuredData(data, io) {
    try {
      if (data.type === 'order') {
        const order = await orderModel.createOrder({
          items: data.items,
          customerName: data.customerName,
          phone: data.phone,
          total: data.total,
          specialRequests: data.specialRequests
        });

        if (io) {
          io.emit('new-order', order);
        }
      } else if (data.type === 'reservation') {
        const reservation = await reservationModel.createReservation({
          name: data.name,
          date: data.date,
          time: data.time,
          partySize: data.partySize,
          phone: data.phone,
          specialRequests: data.specialRequests
        });

        if (io) {
          io.emit('new-reservation', reservation);
        }
      } else if (data.type === 'correction') {
        // Handle order correction
        if (io) {
          io.emit('order-correction', data);
        }
      }
    } catch (error) {
      console.error('Structured data handling error:', error);
    }
  }

  async handleStatus(req, res) {
    try {
      const { CallSid, CallStatus } = req.body;

      if (CallStatus === 'completed') {
        claudeService.clearConversation(CallSid);
      }

      if (req.app.get('io')) {
        req.app.get('io').emit('call-status', {
          callSid: CallSid,
          status: CallStatus,
          timestamp: new Date().toISOString()
        });
      }

      res.sendStatus(200);
    } catch (error) {
      console.error('Status error:', error);
      res.sendStatus(500);
    }
  }
}

export default new VoiceController();
