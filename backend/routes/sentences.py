from fastapi import APIRouter, HTTPException
from database import get_sentences_collection
from models import SentenceResponse
import random

router = APIRouter(prefix="/sentence", tags=["sentences"])


@router.get("/random", response_model=SentenceResponse)
async def get_random_sentence():
    """
    Get a random practice sentence from the database
    
    Returns:
        SentenceResponse with id, text, and difficulty
    """
    sentences_collection = get_sentences_collection()
    
    # Get all sentences
    all_sentences = list(sentences_collection.find())
    
    if not all_sentences:
        raise HTTPException(status_code=404, detail="No sentences found in database")
    
    # Select random sentence
    sentence = random.choice(all_sentences)
    
    return SentenceResponse(
        id=str(sentence["_id"]),
        text=sentence["text"],
        difficulty=sentence.get("difficulty", "medium")
    )
