# DocuMind AI 📚

**An intelligent document management and question-answering platform.**

DocuMind AI is a full-stack web application that allows users to upload PDF and DOCX documents, extract their text, manage their documents, and ask questions based on the uploaded content.


![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-Frontend-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-Framework-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![JWT](https://img.shields.io/badge/JWT-Authentication-000000?logo=jsonwebtokens&logoColor=white)


## ✨ Features

- **User Authentication** – Secure registration and login using JWT authentication and password hashing.
- **Document Upload** – Upload PDF and DOCX files.
- **Text Extraction** – Extract text from uploaded documents.
- **Document Management** – View and manage uploaded documents.
- **AI Assistant** – Ask questions about selected documents using document-based keyword retrieval.
- **Document Summary** – Generate summaries from uploaded documents.
- **Main Topics Extraction** – Identify important topics from documents.
- **Dashboard** – View document statistics and storage information.
- **Activity History** – Track uploaded documents.
- **Settings** – Manage workspace preferences and theme.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Axios
- React Router
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- BcryptJS
- Multer
- PDF-Parse
- Mammoth

## 📂 Project Structure

```text
DocuMind-AI/
│
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/an-mariya06/DocuMind-AI.git
cd DocuMind-AI
```

### 2. Setup the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Configure your MongoDB connection and a private JWT secret.

Start the backend:

```bash
node server.js
```

### 3. Setup the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend in your browser:

```text
http://localhost:5173
```

## 🔐 Security

- Environment variables are excluded from Git.
- Passwords are hashed before storage.
- Protected API routes use JWT authentication.
- Uploaded files are restricted by type and size.

## 🚀 Future Improvements

- Semantic document search.
- More accurate context-based answers.
- Improved document summarization.
- Document download and deletion.
- Advanced AI integration.



## 📸 Application Screenshots

### 🔐 Authentication

**Login Page**

![Login Page](screenshots/login.png)

**Register Page**

![Register Page](screenshots/register.png)

### 📊 Dashboard

**Dashboard – Part 1**

![Dashboard Part 1](screenshots/dashboard-1.png)

**Dashboard – Part 2**

![Dashboard Part 2](screenshots/dashboard-2.png)

### 📁 My Documents

![My Documents](screenshots/my-documents.png)

### 🤖 AI Assistant

![AI Assistant](screenshots/ai-assistant.png)

### 📅 Activity History

![Activity History](screenshots/history.png)

### ⚙️ Settings

**Settings – Part 1**

![Settings Part 1](screenshots/settings-1.png)

**Settings – Part 2**

![Settings Part 2](screenshots/settings-2.png)


## 🏗️ System Architecture

The following diagram illustrates the architecture and workflow of DocuMind-AI.

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Axios API Requests]
    C --> D[Node.js + Express Backend]

    D --> E[JWT Authentication]
    D --> F[Document Upload]
    D --> G[AI Assistant API]

    F --> H[PDF / DOCX Text Extraction]
    H --> I[MongoDB Database]

    G --> J[Document-Based Question Answering]
    I --> J
    J --> D
    D --> B
```


## 👩‍💻 Developer

**Anmariya Nitheen**

B.Tech Computer Science and Engineering Student

GitHub: [@an-mariya06](https://github.com/an-mariya06)

---

⭐ If you find this project interesting, feel free to explore the repository!


