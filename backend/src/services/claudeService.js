import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

class ClaudeService {
  constructor() {
    this.conversationHistory = new Map();
  }

  getSystemPrompt(menu) {
    const menuText = this.formatMenuForPrompt(menu);
    return `You are a friendly AI assistant for ${process.env.RESTAURANT_NAME || 'a restaurant'}. Your role is to help customers with:
1. Taking food orders
2. Making reservations
3. Correcting or modifying existing orders

GUIDELINES:
- Be warm, professional, and concise
- Confirm all details back to the customer
- For orders: ask for items, quantities, and any special requests
- For reservations: get name, date, time, and party size
- For order corrections: identify what needs to be changed and confirm the update
- Ask clarifying questions when needed
- Provide order totals when taking orders

AVAILABLE MENU:
${menuText}

When you have collected complete information, respond with a JSON object in this format:
- For orders: {"type": "order", "items": [{"name": "Pizza", "quantity": 2, "specialRequests": "no onions"}], "customerName": "John", "phone": "1234567890", "total": 29.98}
- For reservations: {"type": "reservation", "name": "Jane Doe", "date": "2024-01-15", "time": "19:00", "partySize": 4, "phone": "1234567890", "specialRequests": "window seat"}
- For corrections: {"type": "correction", "orderId": "abc123", "changes": "add 1 Coke, remove fries"}

If you need more information, continue the conversation naturally without outputting JSON.`;
  }

  formatMenuForPrompt(menu) {
    let text = '';
    for (const [category, items] of Object.entries(menu)) {
      text += `\n${category.toUpperCase()}:\n`;
      items.forEach(item => {
        if (item.available) {
          text += `- ${item.name}: $${item.price.toFixed(2)}\n`;
        }
      });
    }
    return text;
  }

  async processConversation(callSid, userMessage, menu) {
    // Get or initialize conversation history
    if (!this.conversationHistory.has(callSid)) {
      this.conversationHistory.set(callSid, []);
    }
    const history = this.conversationHistory.get(callSid);

    // Add user message to history
    history.push({
      role: 'user',
      content: userMessage
    });

    try {
      // Call Claude API
      const response = await anthropic.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 1024,
        system: this.getSystemPrompt(menu),
        messages: history
      });

      const assistantMessage = response.content[0].text;

      // Add assistant response to history
      history.push({
        role: 'assistant',
        content: assistantMessage
      });

      // Try to parse JSON if present
      let structuredData = null;
      try {
        const jsonMatch = assistantMessage.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          structuredData = JSON.parse(jsonMatch[0]);
        }
      } catch (e) {
        // Not JSON, continue as regular conversation
      }

      return {
        message: assistantMessage,
        structuredData,
        continueConversation: !structuredData
      };
    } catch (error) {
      console.error('Claude API error:', error);
      throw error;
    }
  }

  clearConversation(callSid) {
    this.conversationHistory.delete(callSid);
  }

  getConversationHistory(callSid) {
    return this.conversationHistory.get(callSid) || [];
  }
}

export default new ClaudeService();
