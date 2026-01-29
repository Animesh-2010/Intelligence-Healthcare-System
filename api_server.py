from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import List, Optional
import os
import pickle
import pandas as pd
import numpy as np
from thefuzz import process
import ast
import joblib
import asyncio
import nest_asyncio
from dotenv import load_dotenv

# LangChain & Groq imports for RAG chatbot
from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_community.vectorstores import FAISS
from langchain_huggingface import HuggingFaceEmbeddings

DB_FAISS_PATH = "vectorstore/db_faiss"

# Global state for chatbot / RAG
vectorstore = None
retriever = None
qa_chain = None
llm = None

nest_asyncio.apply()

app = FastAPI(title="Healthcare AI API", version="1.0.0")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load environment variables before attempting to read them
load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), ".env"))

# GROQ API key from environment (required for Medibot)
GROQ_API_KEY = os.environ.get("GROQ_API_KEY")

# ============= LOAD MODELS AND DATA =============
print("Loading models and data...")

# Disease Prediction Models
sym_des = pd.read_csv("data/Disease-Prediction-and-Medical dataset/symptoms_df.csv")
precautions = pd.read_csv("data/Disease-Prediction-and-Medical dataset/precautions_df.csv")
workout = pd.read_csv("data/Disease-Prediction-and-Medical dataset/workout_df.csv")
description = pd.read_csv("data/Disease-Prediction-and-Medical dataset/description.csv")
medications = pd.read_csv("data/Disease-Prediction-and-Medical dataset/medications.csv")
diets = pd.read_csv("data/Disease-Prediction-and-Medical dataset/diets.csv")
disease_model = pickle.load(open('models/first_feature_models/RandomForest.pkl', 'rb'))

# Drug Recommendation Models
with open('models/second_feature_models/medicine_dict.pkl', 'rb') as file:
    medicine_dict = pickle.load(file)
similarity = joblib.load('models/second_feature_models/similarity.joblib')
medicines_df = pd.DataFrame(medicine_dict)
medicine_description_data = pd.read_csv('data/Drug reccomendation/medicine.csv')

# Heart Disease Model
heart_model = pickle.load(open('models/third_feature_models/best_model.pkl', 'rb'))
heart_encoder = pickle.load(open('models/third_feature_models/cbe_encoder.pkl', 'rb'))

# Medibot (LLM) - Load lazily when needed
DB_FAISS_PATH = "vectorstore/db_faiss"
#GROQ_API_KEY = os.environ.get("GROQ_API_KEY")
vectorstore = None
qa_chain = None
llm=None
# def load_medibot():
#     global vectorstore, retriever, qa_chain

#     # Prevent re-loading
#     if qa_chain is not None:
#         return

#     if not GROQ_API_KEY:
#         raise RuntimeError("GROQ_API_KEY not set")

#     if not os.path.exists(DB_FAISS_PATH):
#         raise RuntimeError(f"FAISS vectorstore not found at {DB_FAISS_PATH}")

#     # Embeddings
#     embedding_model = HuggingFaceEmbeddings(
#         model_name="sentence-transformers/all-MiniLM-L6-v2"
#     )

#     vectorstore = FAISS.load_local(
#         DB_FAISS_PATH,
#         embedding_model,
#         allow_dangerous_deserialization=True
#     )

#     retriever = vectorstore.as_retriever(search_kwargs={"k": 5})

#     # LLM
#     llm = ChatGroq(
#         api_key=GROQ_API_KEY,
#         model_name="llama-3.1-8b-instant",
#         temperature=0.4
#     )

#     # ✅ MEDICAL-SAFE PROMPT
#     prompt = ChatPromptTemplate.from_template("""
# You are a medical assistant chatbot.

# RULES:
# - Use ONLY the provided context.
# - If the answer is not in the context, say "I don't know".
# - Do NOT diagnose diseases or prescribe medicines.
# - This is for educational purposes only. Advise consulting a healthcare professional.

# Context:
# {context}

# Question:
# {question}
# """)

#     qa_chain = (
#         {
#             "context": retriever,
#             "question": RunnablePassthrough()
#         }
#         | prompt
#         | llm
#     )

#     print("✅ Medibot loaded successfully")

def load_medibot():
    """
    Load the RAG pipeline for Medibot:
    - HuggingFace embeddings
    - FAISS vectorstore from `vectorstore/db_faiss`
    - Groq LLM (ChatGroq)
    - RAG chain (retriever + prompt + LLM)
    """
    global vectorstore, retriever, qa_chain, llm

    # Prevent re-loading
    if qa_chain is not None:
        return

    if not GROQ_API_KEY:
        raise RuntimeError("GROQ_API_KEY not set")

    if not os.path.exists(DB_FAISS_PATH):
        raise RuntimeError(f"FAISS vectorstore not found at {DB_FAISS_PATH}")

    # Embeddings
    embedding_model = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-MiniLM-L6-v2"
    )

    # Vectorstore (RAG retriever)
    vectorstore = FAISS.load_local(
        DB_FAISS_PATH,
        embedding_model,
        allow_dangerous_deserialization=True
    )
    retriever = vectorstore.as_retriever(search_kwargs={"k": 5})

    # LLM – ChatGroq will read GROQ_API_KEY from env
    llm = ChatGroq(
        model_name="llama-3.3-70b-versatile",
        temperature=0.3,
        api_key=GROQ_API_KEY,
    )

    # Medical-safe prompt for RAG
    prompt = ChatPromptTemplate.from_template(
        """You are a cautious medical information assistant.

RULES:
- Use ONLY the provided context to answer.
- If the answer is not in the context, say "I don't know".
- Do NOT diagnose diseases or prescribe specific treatments or medicines.
- Always remind the user to consult a qualified healthcare professional.

Context:
{context}

Question:
{question}
"""
    )

    # Build RAG chain: question -> retrieve context -> prompt -> LLM
    qa_chain = (
        {
            "context": retriever,
            "question": RunnablePassthrough()
        }
        | prompt
        | llm
    )

    print("✅ Medibot RAG pipeline loaded")





# Symptoms and diseases lists
symptoms_list = {'itching': 0, 'skin_rash': 1, 'nodal_skin_eruptions': 2, 'continuous_sneezing': 3, 'shivering': 4, 'chills': 5, 'joint_pain': 6, 'stomach_pain': 7, 'acidity': 8, 'ulcers_on_tongue': 9, 'muscle_wasting': 10, 'vomiting': 11, 'burning_micturition': 12, 'spotting_ urination': 13, 'fatigue': 14, 'weight_gain': 15, 'anxiety': 16, 'cold_hands_and_feets': 17, 'mood_swings': 18, 'weight_loss': 19, 'restlessness': 20, 'lethargy': 21, 'patches_in_throat': 22, 'irregular_sugar_level': 23, 'cough': 24, 'high_fever': 25, 'sunken_eyes': 26, 'breathlessness': 27, 'sweating': 28, 'dehydration': 29, 'indigestion': 30, 'headache': 31, 'yellowish_skin': 32, 'dark_urine': 33, 'nausea': 34, 'loss_of_appetite': 35, 'pain_behind_the_eyes': 36, 'back_pain': 37, 'constipation': 38, 'abdominal_pain': 39, 'diarrhoea': 40, 'mild_fever': 41, 'yellow_urine': 42, 'yellowing_of_eyes': 43, 'acute_liver_failure': 44, 'fluid_overload': 45, 'swelling_of_stomach': 46, 'swelled_lymph_nodes': 47, 'malaise': 48, 'blurred_and_distorted_vision': 49, 'phlegm': 50, 'throat_irritation': 51, 'redness_of_eyes': 52, 'sinus_pressure': 53, 'runny_nose': 54, 'congestion': 55, 'chest_pain': 56, 'weakness_in_limbs': 57, 'fast_heart_rate': 58, 'pain_during_bowel_movements': 59, 'pain_in_anal_region': 60, 'bloody_stool': 61, 'irritation_in_anus': 62, 'neck_pain': 63, 'dizziness': 64, 'cramps': 65, 'bruising': 66, 'obesity': 67, 'swollen_legs': 68, 'swollen_blood_vessels': 69, 'puffy_face_and_eyes': 70, 'enlarged_thyroid': 71, 'brittle_nails': 72, 'swollen_extremeties': 73, 'excessive_hunger': 74, 'extra_marital_contacts': 75, 'drying_and_tingling_lips': 76, 'slurred_speech': 77, 'knee_pain': 78, 'hip_joint_pain': 79, 'muscle_weakness': 80, 'stiff_neck': 81, 'swelling_joints': 82, 'movement_stiffness': 83, 'spinning_movements': 84, 'loss_of_balance': 85, 'unsteadiness': 86, 'weakness_of_one_body_side': 87, 'loss_of_smell': 88, 'bladder_discomfort': 89, 'foul_smell_of urine': 90, 'continuous_feel_of_urine': 91, 'passage_of_gases': 92, 'internal_itching': 93, 'toxic_look_(typhos)': 94, 'depression': 95, 'irritability': 96, 'muscle_pain': 97, 'altered_sensorium': 98, 'red_spots_over_body': 99, 'belly_pain': 100, 'abnormal_menstruation': 101, 'dischromic _patches': 102, 'watering_from_eyes': 103, 'increased_appetite': 104, 'polyuria': 105, 'family_history': 106, 'mucoid_sputum': 107, 'rusty_sputum': 108, 'lack_of_concentration': 109, 'visual_disturbances': 110, 'receiving_blood_transfusion': 111, 'receiving_unsterile_injections': 112, 'coma': 113, 'stomach_bleeding': 114, 'distention_of_abdomen': 115, 'history_of_alcohol_consumption': 116, 'fluid_overload.1': 117, 'blood_in_sputum': 118, 'prominent_veins_on_calf': 119, 'palpitations': 120, 'painful_walking': 121, 'pus_filled_pimples': 122, 'blackheads': 123, 'scurring': 124, 'skin_peeling': 125, 'silver_like_dusting': 126, 'small_dents_in_nails': 127, 'inflammatory_nails': 128, 'blister': 129, 'red_sore_around_nose': 130, 'yellow_crust_ooze': 131}

diseases_list = {15: 'Fungal infection', 4: 'Allergy', 16: 'GERD', 9: 'Chronic cholestasis', 14: 'Drug Reaction', 33: 'Peptic ulcer diseae', 1: 'AIDS', 12: 'Diabetes ', 17: 'Gastroenteritis', 6: 'Bronchial Asthma', 23: 'Hypertension ', 30: 'Migraine', 7: 'Cervical spondylosis', 32: 'Paralysis (brain hemorrhage)', 28: 'Jaundice', 29: 'Malaria', 8: 'Chicken pox', 11: 'Dengue', 37: 'Typhoid', 40: 'hepatitis A', 19: 'Hepatitis B', 20: 'Hepatitis C', 21: 'Hepatitis D', 22: 'Hepatitis E', 3: 'Alcoholic hepatitis', 36: 'Tuberculosis', 10: 'Common Cold', 34: 'Pneumonia', 13: 'Dimorphic hemmorhoids(piles)', 18: 'Heart attack', 39: 'Varicose veins', 26: 'Hypothyroidism', 24: 'Hyperthyroidism', 25: 'Hypoglycemia', 31: 'Osteoarthristis', 5: 'Arthritis', 0: '(vertigo) Paroymsal  Positional Vertigo', 2: 'Acne', 38: 'Urinary tract infection', 35: 'Psoriasis', 27: 'Impetigo'}

symptoms_list_processed = {symptom.replace('_', ' ').lower(): value for symptom, value in symptoms_list.items()}

disease_names = list(description['Disease'].unique()) if description is not None else []

print("Models loaded successfully!")

# ============= REQUEST/RESPONSE MODELS =============

class SymptomRequest(BaseModel):
    symptoms: List[str]

class DiseaseInfoResponse(BaseModel):
    disease: str
    confidence: float
    description: str
    precautions: List[str]
    medications: List[str]
    diet: List[str]
    workout: str

class DrugRecommendationResponse(BaseModel):
    recommendations: List[str]

class HeartDiseaseRequest(BaseModel):
    gender: str
    race: str
    age_category: str
    general_health: str
    heart_attack: str
    kidney_disease: str
    asthma: str
    could_not_afford_to_see_doctor: str
    health_care_provider: str
    stroke: str
    diabetes: str
    bmi: str
    length_of_time_since_last_routine_checkup: str
    depressive_disorder: str
    physical_health: str
    mental_health: str
    walking: str
    smoking_status: str
    sleep_category: str
    drinks_category: str
    binge_drinking_status: str
    exercise_status: str

class HeartDiseaseResponse(BaseModel):
    risk_percentage: float
    risk_level: str

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    reply: str
    sources: Optional[List[str]] = None

# ============= HELPER FUNCTIONS =============

def get_disease_info(disease_name):
    """Helper function to get disease information"""
    try:
        disease_desc = description.loc[description['Disease'] == disease_name, 'Description'].values[0]
        
        # Extract precautions and filter out NaN values
        prec_df = precautions.loc[precautions['Disease'] == disease_name, 
                                  ['Precaution_1', 'Precaution_2', 'Precaution_3', 'Precaution_4']]
        disease_prec = []
        if not prec_df.empty:
            prec_values = prec_df.values.flatten()
            disease_prec = [str(p).strip() for p in prec_values if pd.notna(p) and str(p).strip() != 'nan' and str(p).strip() != '']
        
        # Extract medications
        meds_str = medications.loc[medications['Disease'] == disease_name, 'Medication'].values
        disease_meds = []
        if len(meds_str) > 0:
            try:
                meds_list = ast.literal_eval(meds_str[0])
                disease_meds = [str(m).strip() for m in meds_list if pd.notna(m) and str(m).strip() != 'nan' and str(m).strip() != '']
            except:
                disease_meds = []
        
        # Extract diet
        diet_str = diets.loc[diets['Disease'] == disease_name, 'Diet'].values
        disease_diet = []
        if len(diet_str) > 0:
            try:
                diet_list = ast.literal_eval(diet_str[0])
                disease_diet = [str(d).strip() for d in diet_list if pd.notna(d) and str(d).strip() != 'nan' and str(d).strip() != '']
            except:
                disease_diet = []
        
        # Extract workout
        workout_df = workout.loc[workout['disease'] == disease_name, 'workout']
        disease_workout = []
        if not workout_df.empty:
            workout_values = workout_df.values.tolist()
            disease_workout = [str(w).strip() for w in workout_values if pd.notna(w) and str(w).strip() != 'nan' and str(w).strip() != '']
        
        return disease_desc, disease_prec, disease_meds, disease_diet, disease_workout
    except Exception as e:
        print(f"Error getting disease info for {disease_name}: {e}")
        return "Description not available", [], [], [], []

def correct_spelling(symptom):
    closest_match, score = process.extractOne(symptom, symptoms_list_processed.keys())
    return closest_match if score >= 80 else None

def predict_disease_value(patient_symptoms):
    """
    Predict disease and return (disease_name, confidence_score in [0,1]).
    """
    try:
        i_vector = np.zeros(len(symptoms_list_processed))
        for symptom in patient_symptoms:
            i_vector[symptoms_list_processed[symptom]] = 1

        # Predicted label (matches keys in diseases_list)
        pred_label = disease_model.predict([i_vector])[0]

        # Probability for each class
        proba = disease_model.predict_proba([i_vector])[0]
        classes = list(disease_model.classes_)

        if pred_label in classes:
            class_index = classes.index(pred_label)
            confidence = float(proba[class_index])
        else:
            confidence = float(np.max(proba))

        disease_name = diseases_list.get(pred_label, "Unknown Disease")
        return disease_name, confidence
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

def recommend_drugs(medicine):
    try:
        medicine_index = medicines_df[medicines_df['Drug_Name'] == medicine].index[0]
    except IndexError:
        return []
    distances = similarity[medicine_index]
    medicines_list = sorted(enumerate(distances), reverse=True, key=lambda x: x[1])[1:6]
    return [medicines_df.iloc[i[0]].Drug_Name for i in medicines_list]

def predict_heart_disease_risk(input_data, model, encoder):
    input_df = pd.DataFrame([input_data])
    input_encoded = pd.DataFrame(encoder.transform(input_df), columns=encoder.get_feature_names_out())
    expected_features = encoder.get_feature_names_out()
    input_encoded = input_encoded.reindex(columns=expected_features, fill_value=0)
    prediction = model.predict_proba(input_encoded)[:, 1][0] * 100
    return prediction

# ============= API ENDPOINTS =============

@app.get("/")
async def root():
    """API info"""
    return {
        "name": "Healthcare AI API",
        "version": "1.0.0",
        "status": "running",
        "endpoints": {
            "disease_prediction": "/predict-disease (POST)",
            "disease_info": "/disease-info/{disease} (GET)",
            "drug_recommendation": "/recommend-drugs/{medicine} (GET)",
            "medicines": "/medicines (GET)",
            "medicine_description": "/medicine-description/{medicine} (GET)",
            "heart_disease": "/heart-disease-risk (POST)",
            "chatbot": "/chat (POST)",
            "health": "/health (GET)",
            "documentation": "/docs"
        }
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "Healthcare AI API"}

@app.get("/chat/health")
async def chatbot_health():
    """Health check for chatbot / RAG pipeline"""
    return {
        "groq_key_loaded": bool(GROQ_API_KEY),
        "rag_loaded": qa_chain is not None,
    }



# ============= DISEASE PREDICTION ENDPOINTS =============

@app.post("/predict-disease", response_model=DiseaseInfoResponse)
async def predict_disease(request: SymptomRequest):
    """Predict disease from symptoms"""
    try:
        patient_symptoms = [s.strip() for s in request.symptoms]
        patient_symptoms = [correct_spelling(symptom) for symptom in patient_symptoms if correct_spelling(symptom)]
        
        if not patient_symptoms:
            raise HTTPException(status_code=400, detail="Invalid symptoms detected. Please check and try again.")
        
        predicted_disease, confidence = predict_disease_value(patient_symptoms)
        dis_des, precautions_list, medications_list, rec_diet, workout_list = get_disease_info(predicted_disease)
        
        return DiseaseInfoResponse(
            disease=predicted_disease,
            confidence=confidence,
            description=dis_des if dis_des and str(dis_des) != 'nan' else "Description not available",
            precautions=[str(p) for p in precautions_list if p and str(p) != 'nan' and str(p).strip() != ''],
            medications=[str(m) for m in medications_list if m and str(m) != 'nan' and str(m).strip() != ''],
            diet=[str(d) for d in rec_diet if d and str(d) != 'nan' and str(d).strip() != ''],
            workout=str(workout_list[0]) if workout_list and len(workout_list) > 0 and str(workout_list[0]) != 'nan' else "Regular exercise"
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error: {str(e)}")

@app.get("/disease-info/{disease}", response_model=DiseaseInfoResponse)
async def get_disease_details(disease: str):
    """Get information about a specific disease"""
    try:
        dis_des, precautions_list, medications_list, rec_diet, workout_list = get_disease_info(disease)
        return DiseaseInfoResponse(
            disease=disease,
            confidence=1.0,
            description=dis_des if dis_des and str(dis_des) != 'nan' else "Description not available",
            precautions=[str(p) for p in precautions_list if p and str(p) != 'nan' and str(p).strip() != ''],
            medications=[str(m) for m in medications_list if m and str(m) != 'nan' and str(m).strip() != ''],
            diet=[str(d) for d in rec_diet if d and str(d) != 'nan' and str(d).strip() != ''],
            workout=str(workout_list[0]) if workout_list and len(workout_list) > 0 and str(workout_list[0]) != 'nan' else "Regular exercise"
        )
    except Exception as e:
        raise HTTPException(status_code=404, detail=f"Disease not found: {disease}")

# ============= DRUG RECOMMENDATION ENDPOINTS =============

@app.get("/medicines")
async def get_medicines():
    """Get list of all medicines"""
    try:
        return sorted(medicines_df['Drug_Name'].unique().tolist())
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/recommend-drugs/{medicine}", response_model=DrugRecommendationResponse)
async def recommend_drugs_endpoint(medicine: str):
    """Get drug recommendations for a medicine"""
    try:
        recommendations = recommend_drugs(medicine)
        if not recommendations:
            raise HTTPException(status_code=404, detail="Medicine not found")
        return DrugRecommendationResponse(recommendations=recommendations)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/medicine-description/{medicine}")
async def get_medicine_description(medicine: str):
    """Get description for a medicine"""
    try:
        desc = medicine_description_data.loc[medicine_description_data['Drug_Name'] == medicine, 'Description']
        if desc.empty:
            raise HTTPException(status_code=404, detail="Medicine not found")
        return {"description": desc.values[0]}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ============= HEART DISEASE ENDPOINTS =============

@app.post("/heart-disease-risk", response_model=HeartDiseaseResponse)
async def assess_heart_disease_risk(request: HeartDiseaseRequest):
    """Assess heart disease risk"""
    try:
        input_data = {
            'gender': request.gender,
            'race': request.race,
            'general_health': request.general_health,
            'health_care_provider': request.health_care_provider,
            'could_not_afford_to_see_doctor': request.could_not_afford_to_see_doctor,
            'length_of_time_since_last_routine_checkup': request.length_of_time_since_last_routine_checkup,
            'ever_diagnosed_with_heart_attack': request.heart_attack,
            'ever_diagnosed_with_a_stroke': request.stroke,
            'ever_told_you_had_a_depressive_disorder': request.depressive_disorder,
            'ever_told_you_have_kidney_disease': request.kidney_disease,
            'ever_told_you_had_diabetes': request.diabetes,
            'BMI': request.bmi,
            'difficulty_walking_or_climbing_stairs': request.walking,
            'physical_health_status': request.physical_health,
            'mental_health_status': request.mental_health,
            'asthma_Status': request.asthma,
            'smoking_status': request.smoking_status,
            'binge_drinking_status': request.binge_drinking_status,
            'exercise_status_in_past_30_Days': request.exercise_status,
            'age_category': request.age_category,
            'sleep_category': request.sleep_category,
            'drinks_category': request.drinks_category
        }
        
        risk = predict_heart_disease_risk(input_data, heart_model, heart_encoder)
        
        if risk > 70:
            risk_level = "very_high"
        elif risk > 40:
            risk_level = "high"
        elif risk > 25:
            risk_level = "moderate"
        else:
            risk_level = "low"
        
        return HeartDiseaseResponse(
            risk_percentage=round(risk, 2),
            risk_level=risk_level
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error: {str(e)}")

# ============= CHATBOT ENDPOINTS =============

# @app.post("/chat", response_model=ChatResponse)
# async def chat(request: ChatRequest):
#     try:
#         load_medibot()

#         # Run LLM safely in a thread (non-blocking)
#         response = await asyncio.to_thread(
#             qa_chain.invoke, request.message
#         )

#         answer = response.content

#         # Use SAME vectorstore for sources
#         docs = vectorstore.similarity_search(request.message, k=5)
#         sources = list(set(
#             doc.metadata.get("source", "Unknown Source")
#             for doc in docs
#         ))

#         return ChatResponse(
#             reply=answer,
#             sources=sources if sources else None
#         )

#     except RuntimeError:
#         return ChatResponse(
#             reply="Medical chatbot is temporarily unavailable.",
#             sources=None
#         )

#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))
@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """
    Medibot RAG chatbot endpoint.

    - Uses FAISS + HuggingFace embeddings to retrieve medical context
    - Uses Groq LLM (ChatGroq) with a safety prompt
    - Returns answer + list of source documents
    """
    try:
        # Check if GROQ_API_KEY is set
        if not GROQ_API_KEY:
            raise HTTPException(
                status_code=503,
                detail="Medibot is unavailable: GROQ_API_KEY not set. Please set the GROQ_API_KEY environment variable to use the chatbot feature."
            )
        
        try:
            load_medibot()
        except RuntimeError as e:
            # Typical cases: missing GROQ_API_KEY or missing FAISS index
            raise HTTPException(
                status_code=503,
                detail=f"Medibot is unavailable: {str(e)}"
            )

        # Run RAG chain in a background thread to avoid blocking event loop
        rag_response = await asyncio.to_thread(qa_chain.invoke, request.message)

        # Extract text answer
        answer = getattr(rag_response, "content", None) or str(rag_response)

        # Retrieve sources from the same vectorstore
        docs = await asyncio.to_thread(vectorstore.similarity_search, request.message, 5)
        sources = sorted(list({
            doc.metadata.get("source", "Unknown Source")
            for doc in docs
        })) if docs else None

        return ChatResponse(
            reply=answer,
            sources=sources
        )

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))



if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
