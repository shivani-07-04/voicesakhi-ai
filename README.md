🌾 VoiceSakhi – AI-Powered Voice Assistant for Indian Farmers

**Making agricultural knowledge accessible to every farmer through AI and voice technology.**

 📌 Overview

VoiceSakhi is an AI-powered agricultural voice assistant designed to help Indian farmers access farming information in a simple, accessible, and user-friendly way.

Many farmers face challenges accessing reliable agricultural guidance due to language barriers, limited digital literacy, and difficulty finding relevant farming information.

VoiceSakhi aims to bridge this gap by providing an interactive platform where farmers can ask agricultural questions and receive AI-generated guidance through a simple conversational interface.

 🎯 Problem Statement

Indian farmers frequently face challenges such as:

- Difficulty accessing reliable agricultural information.
- Language barriers when using digital platforms.
- Limited awareness of crop diseases and their prevention.
- Difficulty understanding farming practices and crop management.
- Limited access to convenient agricultural support.

 💡 Our Solution

VoiceSakhi provides an AI-powered platform that makes agricultural information easier to access.

The application aims to:

- Allow farmers to ask farming-related questions.
- Provide AI-generated agricultural guidance.
- Support voice-based interaction where implemented.
- Make agricultural information easier to understand.
- Improve access to farming knowledge through a user-friendly interface.

✨ Key Features

- **AI-Powered Assistance:** Uses Google Gemini AI to generate responses to agricultural questions.
- **Farmer-Friendly Interface:** Simple and accessible application design.
- **Agricultural Guidance:** Helps users explore crop management, farming practices, and agricultural information.
- **Voice Interaction:** Supports voice-based communication where enabled in the application.
- **Conversational Experience:** Allows users to interact with the assistant naturally.
- **Accessible Information:** Designed to make farming knowledge easier to understand.

 🛠️ Technology Stack

- **AI Model:** Google Gemini API
- **AI Development:** Google AI Studio
- **Frontend:** React.js
- **Programming Language:** TypeScript / JavaScript
- **Styling:** CSS
- **Build Tool:** Vite
- **Version Control:** Git and GitHub
- **Containerization:** Docker and Docker Compose

*Adjust this list to match the actual dependencies and implementation in the repository.*

 🏗️ Application Workflow

1. The farmer opens the VoiceSakhi application.
2. The farmer enters a farming-related question or uses the available voice interaction.
3. The application processes the input.
4. The question is sent to the AI service.
5. Google Gemini generates a relevant response.
6. The application displays the response to the farmer.
🚀 Getting Started

 Prerequisites

- Node.js
- npm
- Git
- Docker and Docker Compose (for containerized execution)

 Clone the Repository

```bash
git clone https://github.com/shivani-07-04/voicesakhi-ai.git
cd voicesakhi-ai
```

 Install Dependencies

```bash
npm install
```
 Configure Environment Variables

Create a `.env` file in the project root.

```env
GEMINI_API_KEY=your_api_key_here
```

Security: Never commit your `.env` file or expose API keys in frontend JavaScript. Keep the Gemini API key on a secure backend.

Run the Application

```bash
npm run dev
```

Open the local URL displayed in your terminal.

 🐳 Docker Setup

Build and start the application using Docker Compose:

```bash
docker compose up --build
```

To stop the application:

```bash
docker compose down
```

Ensure that the Docker configuration exposes the application on the port required by the project evaluation platform.

🔐 Security

VoiceSakhi follows basic application security practices:

- API keys should be stored in environment variables or deployment secrets.
- Sensitive credentials must not be committed to GitHub.
- `.env` files should be excluded through `.gitignore`.
- Public repositories should contain only placeholder environment configuration.
- API requests should be validated before processing.

 🌍 Expected Impact

VoiceSakhi aims to make agricultural information more accessible to farmers, particularly those who face language and technology barriers.

By providing a conversational AI interface, the platform can help farmers access farming guidance more conveniently and make informed decisions.

Potential impact areas include:

- Better access to agricultural knowledge.
- Improved awareness of crop management.
- Reduced difficulty in finding farming information.
- More accessible digital agricultural support.

🔮 Future Enhancements

- Support for more Indian regional languages.
- Improved speech recognition and text-to-speech capabilities.
- Crop disease identification through image uploads.
- Weather-based farming recommendations.
- Integration with trusted agricultural information sources.
- Personalized recommendations based on crop and location.
- Offline access to selected farming information.

👩‍💻 Developer

**Shivani Jangam**

GitHub: [shivani-07-04](https://github.com/shivani-07-04)

Project: [VoiceSakhi](https://github.com/shivani-07-04/voicesakhi-ai)

📄 License

This project is developed for educational and innovation purposes.

---

**VoiceSakhi – Empowering Farmers Through AI and Technology.** 🌱
