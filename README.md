# VectorFlow

AI-Powered Document & Multimedia Q&A Platform

## Overview

VectorFlow is a full-stack AI-powered application that allows users to upload and interact with multiple file formats including:

- PDF documents
- Images
- Audio files
- Video files

The system extracts content from uploaded files using OCR, transcription, and parsing pipelines, then enables users to:

- Ask AI-powered questions from uploaded content
- Generate summaries
- Retrieve contextual answers
- Interact with extracted multimedia knowledge

The project follows a MERN-based architecture integrated with modern AI services.

---

# Features

## Authentication

- JWT-based authentication
- Protected routes
- User registration & login
- Secure password hashing using bcrypt

---

## File Upload System

Supports:

- PDF
- PNG
- JPG
- GIF
- MP3
- WAV
- MP4
- MOV

Features:

- Multer-based upload handling
- File size limiting
- MIME type validation
- Secure file storage

---

## PDF Processing

- Text extraction using pdf-parse
- Automatic parsing during upload
- Extracted content stored in MongoDB

---

## Image OCR

- OCR using Tesseract.js
- Extracts readable text from screenshots/images
- Enables AI conversations from image content

---

## Audio & Video Transcription

- AI transcription using Groq Whisper API
- Transcript generation with timestamps
- Extracted transcript converted into searchable text

---

## AI Chat System

Users can ask questions related to uploaded content.

### Flow

1. Upload file
2. Extract content
3. Store extracted text
4. User asks question
5. AI generates contextual answer from uploaded content only

Implemented using:

- Groq SDK
- Llama 3.1 models

---

## AI Summarization

Automatically generates summaries from uploaded files.

Supports:

- PDFs
- OCR text
- Audio transcripts
- Video transcripts

---

# Tech Stack

## Frontend

- React.js
- Tailwind CSS
- Axios

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

## Authentication

- JWT
- bcrypt

## AI & Processing

- Groq SDK
- Whisper API
- Tesseract.js
- pdf-parse

## File Handling

- Multer

## Security

- Helmet
- Express Rate Limit
- CORS

---

# Project Architecture

```txt
User Uploads File
        ↓
File Type Detection
        ↓
---------------------------------
PDF → Text Extraction
Image → OCR
Audio/Video → Transcription
---------------------------------
        ↓
Extracted Text
        ↓
AI Summary Generation
        ↓
MongoDB Storage
        ↓
User Asks Question
        ↓
AI Contextual Response
```

---

# API Endpoints

## Auth Routes

### Register User

```http
POST /api/user/register
```

### Login User

```http
POST /api/user/login
```

### Get Profile

```http
GET /api/user/profile
```

---

## File Routes

### Upload File

```http
POST /api/file/upload
```

Supports:

- PDF
- Images
- Audio
- Video

---

## Chat Routes

### Ask Question From Uploaded File

```http
POST /api/chat/ask
```

Example:

```json
{
  "fileId": "FILE_ID",
  "question": "What skills are mentioned?"
}
```

---

# Environment Variables

Create a `.env` file inside the server directory.

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_URI
JWT_SECRET=YOUR_SECRET_KEY
GROQ_API_KEY=YOUR_GROQ_API_KEY
NODE_ENV=development
```

---

# Installation & Setup

## Clone Repository

```bash
git clone YOUR_REPOSITORY_URL
```

---

## Install Backend Dependencies

```bash
cd Server
npm install
```

---

## Start Development Server

```bash
npm run dev
```

---

# Important Notes

## File Size Recommendation

Although the backend supports large uploads, for smoother AI processing and free-tier API limits:

Recommended upload size:

```txt
Under 25MB
```

Especially for:

- Large videos
- Long audio files

---

## AI Model Limitations

The project uses free-tier AI APIs.

Large files may:

- Take additional processing time
- Hit token/context limits
- Require compression in production-scale systems

---

## OCR Accuracy

OCR accuracy depends on:

- Image clarity
- Text visibility
- Screenshot quality

---

# Future Improvements

Planned improvements:

- Vector embeddings
- Semantic search
- Advanced RAG architecture
- Redis caching
- Streaming AI responses
- File compression pipeline
- Cloud storage integration
- Real-time chat UI
- Docker deployment
- CI/CD pipeline

---

# Security Features

- JWT authentication
- Password hashing
- Rate limiting
- Helmet security middleware
- File type validation
- Upload restrictions

---

# Learning Outcomes

This project demonstrates:

- AI API integration
- Multimedia processing
- OCR implementation
- Audio/video transcription
- MERN backend architecture
- Authentication systems
- REST API development
- AI-powered SaaS workflows
- Context-aware AI systems

---

# Author

Himanshu Verma

Full Stack Developer (MERN)

Skills:

- React.js
- Node.js
- Express.js
- MongoDB
- AI Integrations
- REST APIs
- Authentication Systems
- Real-time Applications

---

# Final Note

VectorFlow is designed as a scalable AI-powered multimedia understanding platform that combines modern backend engineering with AI-driven workflows.

The project focuses on building practical real-world AI application architecture using the MERN stack integrated with multimodal AI services.
