<p align="center">
  <a href="https://github.com/AbhaySingh71/AI-Powered-Healthcare-Intelligence-System">
    <img src="https://img.shields.io/github/stars/AbhaySingh71/AI-Powered-Healthcare-Intelligence-System?style=social" alt="GitHub Stars">
  </a>
</p>

<h1 align="center">🩺 AI-Powered Healthcare Intelligence Network</h1>

<p align="center">
  <strong>Revolutionizing Healthcare with AI-Driven Predictions, Recommendations, and Insights, Medibot(RAG)</strong>
  <br>
  
  ![DALL·E 2025-03-06 19 27 45 - A high-tech AI-driven healthcare system banner](https://github.com/user-attachments/assets/48ac86e6-51bd-40c4-8d96-638fafe9d4c6)
</p>

---

## ⚡ Quick Start Guide

### Prerequisites
- **Node.js**: v16+ 
- **npm**: v7+
- **Python**: 3.9+
- **pip**: Latest

### 1️⃣ Backend Setup (Terminal 1)
```bash
# Activate Python environment
source venv/bin/activate    # macOS/Linux
# or
venv\Scripts\activate       # Windows

# Install dependencies
pip install -r requirements.txt

# Run backend server
python3 api_server.py
```
✅ Backend runs on: **http://localhost:8000**

### 2️⃣ Frontend Setup (Terminal 2)
```bash
# Navigate to frontend
cd frontend

# Install dependencies (first time only)
npm install

# Run development server
npm run dev
```
✅ Frontend runs on: **http://localhost:5173**

### 🎉 Open in Browser
Visit: **http://localhost:5173**

---

<h2>📌 About This Project</h2>
<p>
  The <strong>AI-Powered Healthcare Intelligence Network</strong> is a cutting-edge platform that leverages Machine Learning (ML) and Natural Language Processing (NLP) to provide 
  accurate disease predictions, personalized medical recommendations, and AI-assisted drug suggestions. The system aims to enhance early diagnosis, reduce medical errors, and 
  offer intelligent healthcare solutions.
</p>



https://github.com/user-attachments/assets/360876dc-551a-498b-ab75-472137fed751



<h2>🚀 Features</h2>

<h3>💡 Disease Prediction & Medical Recommendation</h3>
<p>
  This module uses <strong>Machine Learning</strong> to predict diseases based on symptoms and suggest the best medical recommendations.
</p>
<ul>
  <li>✅ Predicts diseases based on symptoms provided by the user.</li>
  <li>✅ Uses <strong>RandomForest Classifier</strong> for predictions.</li>
  <li>✅ Provides recommended treatments and precautions.</li>
  <li>✅ Provides medical descriptions, precautions, medication suggestions, and diet recommendations**.</li>
</ul>

| ![Screenshot 1](utils/img1.png) | ![Screenshot 2](utils/img2.png) |
|---------------------------------|---------------------------------|

<h3>💊 AI-Powered Drug Recommendation</h3>
<p>
  Our AI system uses <strong>NLP & Cosine Similarity</strong> to recommend alternative medicines based on drug properties.
</p>
<ul>
  <li>✅ AI-powered alternative medicine finder.</li>
   <li>✅Utilizes **NLP & cosine similarity** for **accurate drug matching**</li>
  <li>✅ Matches medicines with similar ingredients.</li>
  <li>✅ Ensures safer and more effective drug prescriptions.</li>
</ul>

| ![Screenshot 1](utils/img3.png) | ![Screenshot 2](utils/img4.png) |
|---------------------------------|---------------------------------|


<h3>🪀 Heart Disease Risk Assessment</h3>
<p>
  This module uses <strong>LightGBM & AI classifiers</strong> to assess heart disease risks based on patient history.
</p>
<ul>
  <li>✅ Evaluates heart disease risk based on lifestyle and medical history.</li>
  <li>✅ Uses machine learning models (LightGBM, EasyEnsemble) for predicting heart disease risk.  </li>
  <li>✅ Takes inputs like age, BMI, smoking habits, medical history, etc.</li>
  <li>✅ Provides a **personalized heart risk score with AI-driven recommendations**</li>
</ul>

| ![Screenshot 1](utils/img5.png) | ![Screenshot 2](utils/img6.png) |
|---------------------------------|---------------------------------|

<h3>🤖 Medibot - AI Health Assistant</h3>
<p>
  Our <strong>LLM-powered chatbot</strong> answers medical queries and provides instant healthcare insights using <strong>Hugging Face LLM (Mistral-7B-Instruct)</strong>.
</p>
<ul>
  <li>✅ AI-powered medical chatbot based on Mistral-7B-Instruct.</li>
  <li>✅ Retrieves medical information from a FAISS vector database.</li>
  <li>✅ Retrieves reliable medical information using RAG (Retrieval Augmented Generation.</li>
  <li>✅ Provides fast, relevant, and fact-based healthcare responses.</li>
  <li>✅ Provides <strong>reliable AI-driven</strong> answers to health-related questions.</li>
</ul>

| ![Screenshot 1](utils/img7.png) | ![Screenshot 2](utils/img8.png) |
|---------------------------------|---------------------------------|


---

<h2>📂 Folder Structure</h2>
<pre>
📦 Intelligence-Healthcare-System
│── 📂 frontend/                       # React + TypeScript Frontend
│   ├── src/
│   │   ├── components/               # UI Components
│   │   ├── pages/                    # Page Components
│   │   └── services/                 # API Services
│   └── package.json
│
│── 📂 models/                         # Trained ML models
│── 📂 data/                           # Medical datasets
│── 📂 vectorstore/                    # FAISS vector database
│── 📂 medibot/                        # Chatbot module
│── 📜 api_server.py                   # FastAPI Backend Server
│── 📜 requirements.txt                 # Python Dependencies
│── 📜 README.md                        # Documentation
│── 📜 .gitignore                      # Ignored files
</pre>

---

<h2>⚙️ Installation & Setup</h2>

<h3>1️⃣ Clone the Repository</h3>
<pre>
git clone https://github.com/Animesh-2010/Intelligence-Healthcare-System.git
cd Intelligence-Healthcare-System
</pre>

<h3>2️⃣ Set Up the Backend</h3>
<pre>
python3 -m venv venv
source venv/bin/activate  # On macOS/Linux
# OR
venv\Scripts\activate  # On Windows
</pre>

<h3>3️⃣ Install Dependencies</h3>
<pre>
pip install -r requirements.txt
</pre>

<h3>4️⃣ Set Up Environment Variables</h3>
<p>Create a <code>.env</code> file and add:</p>
<pre>
HF_TOKEN=your_huggingface_api_token
</pre>
<p>Ensure it is added to GitHub Secrets when deploying.</p>

<h3>5️⃣ Run the Application</h3>
<pre>
python3 api_server.py
</pre>

---

<h2>⚙️ Technologies Used</h2>
<ul>
  <li><strong>Machine Learning:</strong> RandomForest, LightGBM, NLP, Cosine Similarity</li>
  <li><strong>AI & NLP:</strong> Hugging Face Transformers, LangChain, FAISS</li>
  <li><strong>Data Handling:</strong> Pandas, NumPy, Pickle</li>
  <li><strong>Visualization:</strong> Plotly, SHAP for feature importance</li>
  <li><strong>Cloud Deployment:</strong> AWS, GCP</li>
</ul>

---

<h2>🔍 Why Use This App?</h2>
<ul>
  <li>🏥 <strong>AI-Powered Healthcare Insights:</strong> Get data-driven medical predictions.</li>
  <li>⚕️ <strong>Enhances Patient Care:</strong> Supports doctors and patients in making informed decisions.</li>
  <li>💡 <strong>Real-Time Recommendations:</strong> Provides immediate AI-assisted insights.</li>
  <li>⏳ <strong>Saves Time:</strong> Automates diagnosis and medical recommendations.</li>
  <li>🔬 <strong>Empowers Medical Research:</strong> Helps in early disease detection and prevention.</li>
</ul>

---

## 📖 Detailed Running Instructions

### **Method 1: Local Development (Recommended for Development)**

#### Step 1: Clone Repository
```bash
git clone https://github.com/Animesh-2010/Intelligence-Healthcare-System.git
cd Intelligence-Healthcare-System
```

#### Step 2: Backend Setup
```bash
# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate          # macOS/Linux
# OR
venv\Scripts\activate             # Windows

# Install Python packages
pip install -r requirements.txt
```

#### Step 3: Frontend Setup
```bash
cd frontend
npm install
cd ..
```

#### Step 4: Run Both Servers

**Terminal 1 - Backend:**
```bash
source venv/bin/activate          # or venv\Scripts\activate on Windows
python3 api_server.py
```
📍 Backend API: http://localhost:8000
📍 API Docs: http://localhost:8000/docs

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
📍 Frontend: http://localhost:5173

---

## 🔧 API Endpoints

### Health Check
```bash
GET http://localhost:8000/
```

### Disease Prediction
```bash
POST http://localhost:8000/predict-disease
Body: { "symptoms": ["headache", "fever", "cough"] }
```

### Drug Recommendations
```bash
GET http://localhost:8000/recommend-drugs/{medicine_name}
```

### Heart Disease Risk
```bash
POST http://localhost:8000/heart-disease-risk
Body: { "age": 45, "gender": "male", "bmi": 25 }
```

### Chatbot
```bash
POST http://localhost:8000/chat
Body: { "message": "What is diabetes?" }
```

---

## 🛠️ Commands Reference

### Frontend Commands
```bash
cd frontend

npm install              # Install dependencies
npm run dev             # Start dev server (port 5173)
npm run build           # Production build
npm run preview         # Preview production build
npm run lint            # Check code quality
```

### Backend Commands
```bash
python3 api_server.py           # Run backend
python3 -m pytest               # Run tests
pip freeze > requirements.txt   # Update requirements
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# macOS/Linux
lsof -i :8000           # Find process on port 8000
kill -9 <PID>          # Kill process

# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

### Dependencies Not Installing
```bash
# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install

# Backend
pip install --upgrade pip
pip install -r requirements.txt --force-reinstall
```

### Module Not Found
```bash
# Ensure virtual environment is activated
source venv/bin/activate

# Reinstall packages
pip install -r requirements.txt
```

### Build Errors
```bash
# Frontend build
cd frontend
npm run build

# Check for errors
npm run lint
```

---

## 📁 Project Structure

```
Intelligence-Healthcare-System/
├── frontend/                    # React + TypeScript frontend
│   ├── src/
│   │   ├── components/         # UI Components
│   │   ├── pages/              # Page Components
│   │   └── services/           # API Services
│   ├── package.json
│   └── vite.config.ts
│
├── api_server.py               # FastAPI Backend
├── requirements.txt            # Python Dependencies
├── docker-compose.yml          # Docker Compose Config
└── README.md                   # This file
```

---

## 💻 Tech Stack

### Frontend
- React 18.3.1
- TypeScript 5.2.2
- Vite 5.0.8
- Tailwind CSS 3.4.1
- Axios 1.6.5

### Backend
- Python 3.9+
- FastAPI
- Scikit-learn
- Pandas
- FAISS (Vector Database)

---

<h2>📜 License</h2>
<p>
  This project is licensed under the <strong>MIT License</strong>. Feel free to use, modify, and contribute!
</p>

---

<h2>📬 Contact Us</h2>
<p>Have questions or need support? Reach out to us at:</p>
<ul>
  <li>📧 <a href="mailto:abhaysingh71711@gmail.com">abhaysingh71711@gmail.com</a></li>
</ul>

---

<h2>🌐 Connect With Me</h2>
<p align="center">
  <a href="https://github.com/abhaysingh71711" target="_blank">🐙 GitHub</a> |
  <a href="https://www.linkedin.com/in/abhay-singh-050a5b293/" target="_blank">🔗 LinkedIn</a> |
  <a href="https://x.com/AbhaySingh71711" target="_blank"> 🐦 Twitter</a>
</p>
