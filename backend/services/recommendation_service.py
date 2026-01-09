from typing import List, Optional
from models import PronunciationError, RecommendedSentence
from database import get_sentences_collection
import random


def extract_phonetic_issues(errors: List[PronunciationError]) -> List[str]:
    """
    Extract phonetic issues from errors to use for recommendations
    
    Returns list of phonetic tags like ["th", "r", "v"]
    """
    phonetic_issues = set()
    
    for error in errors:
        # Extract phoneme from error type (e.g., "th_sound" -> "th")
        if "_sound" in error.type:
            phoneme = error.type.replace("_sound", "")
            phonetic_issues.add(phoneme)
    
    return list(phonetic_issues)


def get_recommended_sentence(
    errors: List[PronunciationError],
    current_sentence_id: str
) -> Optional[RecommendedSentence]:
    """
    Get recommended next practice sentence based on pronunciation errors
    
    Args:
        errors: List of pronunciation errors from evaluation
        current_sentence_id: ID of current sentence to avoid recommending same one
        
    Returns:
        RecommendedSentence or None if no errors (perfect score)
    """
    if not errors:
        # No errors, perfect score - no recommendation needed
        return None
    
    sentences_collection = get_sentences_collection()
    
    # Extract phonetic issues
    phonetic_issues = extract_phonetic_issues(errors)
    
    if phonetic_issues:
        # Try to find sentences that match the phonetic issues
        matching_sentences = list(sentences_collection.find({
            "phonetic_tags": {"$in": phonetic_issues},
            "_id": {"$ne": current_sentence_id}  # Exclude current sentence
        }))
        
        if matching_sentences:
            # Prioritize sentences with more matching phonetic tags
            matching_sentences.sort(
                key=lambda s: len(set(s["phonetic_tags"]) & set(phonetic_issues)),
                reverse=True
            )
            
            # Return the best matching sentence
            sentence = matching_sentences[0]
            return RecommendedSentence(
                id=str(sentence["_id"]),
                text=sentence["text"]
            )
    
    # If no phonetic-specific match found, return a random sentence for general practice
    # This ensures we ALWAYS provide a recommendation when there are errors
    all_sentences = list(sentences_collection.find({
        "_id": {"$ne": current_sentence_id}
    }))
    
    if all_sentences:
        sentence = random.choice(all_sentences)
        return RecommendedSentence(
            id=str(sentence["_id"]),
            text=sentence["text"]
        )
    
    # Fallback: if somehow no other sentences exist, return None
    # (This should rarely happen in production)
    return None

