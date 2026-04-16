#  Farmer AI – AI-Based Farmer Query & Support System

A full-stack AI-powered agriculture support platform that helps farmers get instant farming guidance through an intelligent chatbot powered by Google Gemini API.

---

##  Live Features

###  AI Chatbot Assistance

* Smart chatbot powered by Google Gemini API
* Real-time agriculture query responses
* Natural language interaction for farmers

###  Farmer Support Features

* Ask crop-related questions instantly
* Get fertilizer recommendations
* Pest and disease prevention guidance
* Irrigation and soil advice support

###  User Experience

* Simple and responsive chatbot interface
* Fast real-time message delivery
* Easy-to-use farmer-friendly design

---

##  Special Features

###  Gemini AI Integration

* Intelligent chatbot built using Google Gemini API
* Generates accurate farming recommendations
* Context-aware agricultural responses

###  Agriculture Knowledge Support

Supports queries like:

| Category | Examples |
|----------|----------|
| Crop Advice | Best crops for sandy soil |
| Fertilizers | Recommended fertilizer for wheat |
| Disease Control | Tomato leaf fungus treatment |
| Irrigation | Watering schedule for rice crops |

###  Security

* Secure API key protection using environment variables
* Safe backend request handling

---

##  Tech Stack

### Frontend

* React.js
* Vite
* React Router DOM
* React Markdown

### Backend

* Node.js
* Express.js
* CORS
* Dotenv

### AI Integration

* Google Gemini API

---

##  Project Structure

```bash
farmer-ai/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── index.js
│   ├── routes/
│   └── package.json
│
└── README.md
 *Installation*
Clone Repo
git clone https://github.com/HamdanNasir-1/AI-Based-Farmer-Query-and-SupportSystem.git
cd AI-Based-Farmer-Query-and-SupportSystem
Backend Setup
cd backend
npm install
node index.js
Frontend Setup
cd frontend
npm install
npm run dev
 Environment Variables

Create .env in backend:

GEMINI_API_KEY=*****
PORT=5000
 *How Gemini API Works*
Farmer enters a farming question.
Frontend sends query to backend.
Backend sends request to Gemini API.
Gemini generates smart agricultural response.
Chatbot displays answer instantly.

Example:

Farmer asks: “How can I prevent pests in rice crops?”
Gemini AI provides detailed prevention and treatment suggestions.

 *Future Improvements*
Multi-language farmer support
Voice-based chatbot interaction
Crop disease image detection
Weather forecast integration
Regional crop recommendation system

 **Author**

Md Hamdan Nasir
Md Shoaib
Md Arsalan Mirza

Built as an AI-powered agriculture innovation project for helping farmers with smart digital assistance.
