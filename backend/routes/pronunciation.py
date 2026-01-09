from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from models import EvaluationResponse
from services.whisper_service import transcribe_audio
from services.evaluation_service import evaluate_pronunciation
from services.recommendation_service import get_recommended_sentence
from database import get_sentences_collection
from bson import ObjectId

router = APIRouter(prefix="/pronunciation", tags=["pronunciation"])


@router.post("/evaluate", response_model=EvaluationResponse)
async def evaluate_pronunciation_endpoint(
    audio: UploadFile = File(...),
    sentence_id: str = Form(...)
):
    """
    Evaluate user's pronunciation
    
    Args:
        audio: Audio file of user reading the sentence
        sentence_id: ID of the sentence being read
        
    Returns:
        EvaluationResponse with score, errors, and recommendation
    """
    # Get original sentence from database
    sentences_collection = get_sentences_collection()
    
    try:
        sentence = sentences_collection.find_one({"_id": ObjectId(sentence_id)})
    except:
        # If ObjectId conversion fails, try as string
        sentence = sentences_collection.find_one({"_id": sentence_id})
    
    if not sentence:
        raise HTTPException(status_code=404, detail="Sentence not found")
    
    expected_text = sentence["text"]
    
    # Transcribe audio
    try:
        transcribed_text = await transcribe_audio(audio)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error transcribing audio: {str(e)}")
    
    # Evaluate pronunciation
    score, errors, breakdown = evaluate_pronunciation(expected_text, transcribed_text)
    
    # Get recommendation based on errors
    recommendation = get_recommended_sentence(errors, sentence_id)
    
    return EvaluationResponse(
        score=score,
        transcribed_text=transcribed_text,
        errors=errors,
        recommend_sentence=recommendation,
        scoring_breakdown=breakdown
    )
