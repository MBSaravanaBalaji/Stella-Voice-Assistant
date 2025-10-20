import twilio from 'twilio';

const VoiceResponse = twilio.twiml.VoiceResponse;

class TwilioService {
  generateWelcomeResponse() {
    const twiml = new VoiceResponse();
    const gather = twiml.gather({
      input: 'speech',
      action: '/api/voice/process',
      method: 'POST',
      speechTimeout: 'auto',
      language: 'en-US'
    });

    gather.say(
      `Welcome to ${process.env.RESTAURANT_NAME || 'our restaurant'}! ` +
      'How can I help you today? You can place an order, make a reservation, or modify an existing order.'
    );

    // If no input, repeat
    twiml.redirect('/api/voice/welcome');

    return twiml.toString();
  }

  generateGatherResponse(message) {
    const twiml = new VoiceResponse();
    const gather = twiml.gather({
      input: 'speech',
      action: '/api/voice/process',
      method: 'POST',
      speechTimeout: 'auto',
      language: 'en-US'
    });

    gather.say(message);

    return twiml.toString();
  }

  generateFinalResponse(message) {
    const twiml = new VoiceResponse();
    twiml.say(message);
    twiml.say('Thank you for calling. Goodbye!');
    twiml.hangup();

    return twiml.toString();
  }

  generateErrorResponse() {
    const twiml = new VoiceResponse();
    twiml.say("I'm sorry, I'm having trouble processing your request. Please try again or call back later.");
    twiml.hangup();

    return twiml.toString();
  }
}

export default new TwilioService();
