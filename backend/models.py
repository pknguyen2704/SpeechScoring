from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime


class Sentence(BaseModel):
    """Model for practice sentences stored in database"""
    id: Optional[str] = Field(None, alias="_id")
    text: str
    difficulty: str = "medium"  # easy, medium, hard
    phonetic_tags: List[str] = []  # e.g., ["th", "r", "v"]
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True


class PronunciationError(BaseModel):
    """Model for individual pronunciation errors"""
    word: str
    expected: str
    actual: str
    type: str  # e.g., "th_sound", "missing_word", "extra_word"
    explanation: str
    position: int  # word position in sentence


class RecommendedSentence(BaseModel):
    """Model for recommended next practice sentence"""
    id: str
    text: str


class Deduction(BaseModel):
    """Model for individual score deduction"""
    reason: str
    points: int


class ScoringBreakdown(BaseModel):
    """Model for detailed scoring breakdown"""
    total_words: int
    correct_words: int
    error_count: int
    deductions: List[Deduction]
    explanation: str


class EvaluationResponse(BaseModel):
    """Response model for pronunciation evaluation"""
    score: int  # 0-100
    transcribed_text: str
    errors: List[PronunciationError]
    recommend_sentence: Optional[RecommendedSentence] = None
    scoring_breakdown: Optional['ScoringBreakdown'] = None


class SentenceResponse(BaseModel):
    """Response model for random sentence endpoint"""
    id: str
    text: str
    difficulty: str
