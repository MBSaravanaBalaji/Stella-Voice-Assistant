# Restaurant Voice Assistant

An AI-powered voice assistant for restaurants that handles incoming calls to take orders, manage reservations, and correct order items. Built with React, Node.js, Twilio, and Claude AI.

## Features

- 📞 **Voice Call Handling**: Automatically answers and processes incoming calls
- 🍕 **Order Taking**: AI assistant takes food orders with special requests
- 📅 **Reservations**: Manages table reservations with date, time, and party size
- ✏️ **Order Corrections**: Allows customers to modify existing orders
- 📊 **Real-time Dashboard**: Live updates for orders, reservations, and calls
- 🍽️ **Menu Management**: Easy-to-use interface to manage menu items and availability
- 💬 **Call Transcripts**: View conversation history between customers and AI

## Tech Stack

### Backend

- Node.js + Express
- Twilio Voice API
- Claude AI (Anthropic)
- Socket.io for real-time updates
- JSON file storage (easily upgradeable to database)

### Frontend

- React
- Tailwind CSS
- Vite
- Socket.io Client
- Lucide React Icons

## Project Structure

```
Stella-Voice-Assistant/
├── backend/
│   ├── src/
│   │   ├── controllers/    # Request handlers
│   │   ├── models/         # Data models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic (Claude, Twilio)
│   │   └── server.js       # Main server file
│   ├── data/               # JSON storage
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API and Socket services
│   │   └── App.jsx
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- Twilio account
- Anthropic API key (for Claude)
- ngrok (for Twilio webhook testing)

### Backend Setup

1. **Navigate to backend directory**:

   ```bash
   cd backend
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Configure environment variables**:

   ```bash
   cp .env.example .env
   ```

4. **Edit `.env` file** with your credentials:

   ```
   PORT=3001
   TWILIO_ACCOUNT_SID=your_twilio_account_sid
   TWILIO_AUTH_TOKEN=your_twilio_auth_token
   TWILIO_PHONE_NUMBER=your_twilio_phone_number
   ANTHROPIC_API_KEY=your_anthropic_api_key
   RESTAURANT_NAME=Stella's Restaurant
   FRONTEND_URL=http://localhost:5173
   ```

5. **Start the backend server**:

   ```bash
   npm run dev
   ```

   The server will start on `http://localhost:3001`

### Frontend Setup

1. **Navigate to frontend directory**:

   ```bash
   cd frontend
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Configure environment variables**:

   ```bash
   cp .env.example .env
   ```

4. **Edit `.env` file**:

   ```
   VITE_API_URL=http://localhost:3001
   ```

5. **Start the development server**:

   ```bash
   npm run dev
   ```

   The app will start on `http://localhost:5173`

### Twilio Setup

1. **Create a Twilio account** at [twilio.com](https://www.twilio.com)

2. **Get a phone number** with voice capabilities

3. **Install ngrok** for local development:

   ```bash
   # Install ngrok
   brew install ngrok  # macOS
   # or download from ngrok.com
   ```

4. **Start ngrok**:

   ```bash
   ngrok http 3001
   ```

5. **Configure Twilio webhook**:
   - Go to your Twilio phone number settings
   - Under "Voice & Fax", set:
     - **A CALL COMES IN**: Webhook
     - URL: `https://your-ngrok-url.ngrok.io/api/voice/welcome`
     - Method: POST
   - Under "Status Callback URL":
     - URL: `https://your-ngrok-url.ngrok.io/api/voice/status`
     - Method: POST

### Get API Keys

1. **Twilio**:

   - Sign up at [twilio.com](https://www.twilio.com)
   - Find Account SID and Auth Token in Console Dashboard
   - Purchase a phone number with voice capabilities

2. **Anthropic (Claude)**:
   - Sign up at [anthropic.com](https://www.anthropic.com)
   - Generate an API key from the dashboard

## Usage

### Dashboard

The main dashboard shows:

- **Active Orders**: Real-time order tracking with status updates
- **Reservations**: Upcoming reservations with party details
- **Call Log**: Recent call transcripts between customers and AI

### Menu Management

- Toggle item availability on/off
- View all menu categories (appetizers, mains, drinks, desserts)
- Changes immediately affect what the AI can offer to customers

### Making Test Calls

1. Ensure backend is running and ngrok is connected
2. Call your Twilio phone number
3. The AI will greet you and ask how it can help
4. Try:
   - "I'd like to order a pizza"
   - "I want to make a reservation for 4 people tomorrow at 7pm"
   - "I need to add a drink to my order"

## API Endpoints

### Voice Endpoints

- `POST /api/voice/welcome` - Initial call greeting
- `POST /api/voice/process` - Process speech input
- `POST /api/voice/status` - Call status updates

### Menu Endpoints

- `GET /api/menu` - Get full menu
- `PUT /api/menu` - Update entire menu
- `PATCH /api/menu/:itemId/availability` - Toggle item availability

### Order Endpoints

- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get specific order
- `PUT /api/orders/:id` - Update order
- `DELETE /api/orders/:id` - Delete order

### Reservation Endpoints

- `GET /api/reservations` - Get all reservations
- `GET /api/reservations/:id` - Get specific reservation
- `GET /api/reservations/check-availability` - Check table availability
- `PUT /api/reservations/:id` - Update reservation
- `DELETE /api/reservations/:id` - Delete reservation

## WebSocket Events

### Server → Client

- `new-order` - New order created
- `new-reservation` - New reservation created
- `call-update` - Call conversation update
- `order-updated` - Order status changed
- `reservation-updated` - Reservation status changed
- `order-deleted` - Order deleted
- `reservation-deleted` - Reservation deleted

## Production Deployment

### Backend

1. Deploy to a cloud provider (AWS, Heroku, Railway, etc.)
2. Set environment variables in production
3. Update Twilio webhooks to production URL
4. Consider upgrading from JSON storage to a proper database (PostgreSQL, MongoDB)

### Frontend

1. Build the production bundle:
   ```bash
   npm run build
   ```
2. Deploy the `dist` folder to hosting service (Vercel, Netlify, etc.)
3. Update `VITE_API_URL` to production backend URL

## Future Enhancements

- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] User authentication for dashboard
- [ ] SMS notifications for order/reservation confirmations
- [ ] Multi-language support
- [ ] Analytics and reporting
- [ ] Payment processing integration
- [ ] Customer order history
- [ ] Advanced reservation management (floor plans, table assignments)

## Troubleshooting

### Backend won't start

- Check if port 3001 is already in use
- Verify all environment variables are set correctly
- Ensure Node.js version is 18+

### Frontend won't connect to backend

- Verify backend is running on port 3001
- Check VITE_API_URL in frontend .env
- Ensure CORS is properly configured

### Twilio calls not working

- Verify ngrok is running and URL is updated in Twilio
- Check Twilio credentials in backend .env
- Review Twilio debugger logs in console

### AI not responding correctly

- Verify Anthropic API key is valid
- Check backend logs for Claude API errors
- Ensure menu data is loaded correctly

## License

MIT

## Support

For issues or questions, please open an issue on the GitHub repository.

📝 Next Steps

1. Install dependencies:
   cd backend && npm install
   cd ../frontend && npm install
2. Set up environment variables:


    - Copy .env.example to .env in both directories
    - Add your Twilio and Anthropic API keys

3. Start development:

# Terminal 1 - Backend

cd backend && npm run dev

# Terminal 2 - Frontend

cd frontend && npm run dev

# Terminal 3 - Ngrok (for Twilio)

ngrok http 3001 4. Configure Twilio webhook with your ngrok URL

The complete setup instructions are in the README.md file. The system is production-ready and can be easily upgraded with a database when needed!
