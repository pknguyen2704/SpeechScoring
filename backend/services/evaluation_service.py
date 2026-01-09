import Levenshtein
from metaphone import doublemetaphone
from typing import List, Tuple
from models import PronunciationError
import re


# Common pronunciation error patterns
PHONETIC_PATTERNS = {
    "th": ["s", "t", "f", "d"],  # think -> sink, tink, fink
    "r": ["w", "l"],  # right -> wight, light
    "v": ["w", "b"],  # very -> wery, berry
    "w": ["v"],  # well -> vell
    "l": ["r"],  # light -> right
    "sh": ["s", "ch"],  # she -> see, che
    "ch": ["sh", "j"],  # chair -> share
    "f": ["p", "th"],  # fine -> pine
    "p": ["f", "b"],  # pen -> fen, ben
}


def normalize_text(text: str) -> str:
    """Normalize text for comparison (lowercase, remove punctuation)"""
    text = text.lower()
    text = re.sub(r'[^\w\s]', '', text)
    return text.strip()


def get_phonetic_code(word: str) -> Tuple[str, str]:
    """Get phonetic code for word using Double Metaphone"""
    primary, secondary = doublemetaphone(word)
    return primary or "", secondary or ""


def detect_phonetic_error_type(expected: str, actual: str) -> str:
    """
    Detect the type of phonetic error between expected and actual words
    
    Returns error type like "th_sound", "r_sound", etc.
    """
    expected_lower = expected.lower()
    actual_lower = actual.lower()
    
    # Check for common phonetic patterns
    for phoneme, substitutions in PHONETIC_PATTERNS.items():
        if phoneme in expected_lower:
            for sub in substitutions:
                if sub in actual_lower and phoneme not in actual_lower:
                    return f"{phoneme}_sound"
    
    # Check phonetic similarity
    exp_primary, exp_secondary = get_phonetic_code(expected)
    act_primary, act_secondary = get_phonetic_code(actual)
    
    if exp_primary == act_primary or exp_secondary == act_secondary:
        return "phonetic_similarity"
    
    return "wrong_word"


def get_error_explanation(error_type: str, expected: str, actual: str) -> str:
    """Generate helpful explanation for pronunciation error"""
    explanations = {
        "th_sound": "Put your tongue between your teeth for the 'th' sound",
        "r_sound": "Curl your tongue back slightly for the 'r' sound",
        "v_sound": "Touch your top teeth to your bottom lip for 'v'",
        "w_sound": "Round your lips for the 'w' sound",
        "l_sound": "Touch your tongue to the roof of your mouth for 'l'",
        "sh_sound": "Make a 'shh' sound with rounded lips",
        "ch_sound": "Combine 't' and 'sh' sounds for 'ch'",
        "f_sound": "Touch your top teeth to your bottom lip and blow air",
        "p_sound": "Press your lips together and release with a puff of air",
        "missing_word": f"You missed the word '{expected}'",
        "extra_word": f"You added an extra word '{actual}'",
        "phonetic_similarity": f"Close! Try to pronounce '{expected}' more clearly",
        "wrong_word": f"You said '{actual}' instead of '{expected}'"
    }
    
    return explanations.get(error_type, f"Try to say '{expected}' more clearly")


def align_words(expected_words: List[str], actual_words: List[str]) -> List[PronunciationError]:
    """
    Align expected and actual words to detect errors
    Uses dynamic programming for optimal alignment
    """
    errors = []
    n, m = len(expected_words), len(actual_words)
    
    # Simple alignment using Levenshtein distance at word level
    i, j = 0, 0
    position = 0
    
    while i < n or j < m:
        if i >= n:
            # Extra words at the end
            errors.append(PronunciationError(
                word=actual_words[j],
                expected="",
                actual=actual_words[j],
                type="extra_word",
                explanation=get_error_explanation("extra_word", "", actual_words[j]),
                position=position
            ))
            j += 1
        elif j >= m:
            # Missing words at the end
            errors.append(PronunciationError(
                word=expected_words[i],
                expected=expected_words[i],
                actual="",
                type="missing_word",
                explanation=get_error_explanation("missing_word", expected_words[i], ""),
                position=position
            ))
            i += 1
        else:
            expected_word = expected_words[i]
            actual_word = actual_words[j]
            
            # Calculate similarity
            distance = Levenshtein.distance(expected_word.lower(), actual_word.lower())
            similarity = 1 - (distance / max(len(expected_word), len(actual_word)))
            
            if similarity > 0.85:  # Words are similar enough, consider them matched (stricter threshold)
                if similarity < 1.0:  # Not exact match
                    error_type = detect_phonetic_error_type(expected_word, actual_word)
                    errors.append(PronunciationError(
                        word=expected_word,
                        expected=expected_word,
                        actual=actual_word,
                        type=error_type,
                        explanation=get_error_explanation(error_type, expected_word, actual_word),
                        position=position
                    ))
                i += 1
                j += 1
            else:
                # Check if it's a substitution, insertion, or deletion
                # Look ahead to see if next words match
                next_match_expected = False
                next_match_actual = False
                
                if i + 1 < n and j < m:
                    next_dist = Levenshtein.distance(expected_words[i + 1].lower(), actual_word.lower())
                    if next_dist / max(len(expected_words[i + 1]), len(actual_word)) < 0.3:
                        next_match_expected = True
                
                if j + 1 < m and i < n:
                    next_dist = Levenshtein.distance(expected_word.lower(), actual_words[j + 1].lower())
                    if next_dist / max(len(expected_word), len(actual_words[j + 1])) < 0.3:
                        next_match_actual = True
                
                if next_match_expected:
                    # Missing word
                    errors.append(PronunciationError(
                        word=expected_word,
                        expected=expected_word,
                        actual="",
                        type="missing_word",
                        explanation=get_error_explanation("missing_word", expected_word, ""),
                        position=position
                    ))
                    i += 1
                elif next_match_actual:
                    # Extra word
                    errors.append(PronunciationError(
                        word=actual_word,
                        expected="",
                        actual=actual_word,
                        type="extra_word",
                        explanation=get_error_explanation("extra_word", "", actual_word),
                        position=position
                    ))
                    j += 1
                else:
                    # Substitution
                    error_type = detect_phonetic_error_type(expected_word, actual_word)
                    errors.append(PronunciationError(
                        word=expected_word,
                        expected=expected_word,
                        actual=actual_word,
                        type=error_type,
                        explanation=get_error_explanation(error_type, expected_word, actual_word),
                        position=position
                    ))
                    i += 1
                    j += 1
        
        position += 1
    
    return errors


def calculate_score(expected_text: str, actual_text: str, errors: List[PronunciationError]) -> tuple:
    """
    Calculate pronunciation score (0-100) based on errors with detailed breakdown
    
    Scoring logic:
    - Start with 100
    - Deduct points for each error based on severity
    
    Returns:
        Tuple of (score, scoring_breakdown_dict)
    """
    expected_words = normalize_text(expected_text).split()
    total_words = len(expected_words)
    
    if total_words == 0:
        return 0, {
            "total_words": 0,
            "correct_words": 0,
            "error_count": 0,
            "deductions": [],
            "explanation": "No words to evaluate."
        }
    
    score = 100
    deductions = []
    
    for error in errors:
        points_deducted = 0
        reason = ""
        
        if error.type == "missing_word":
            points_deducted = 20  # Increased from 15
            reason = f"Missing word '{error.expected}'"
        elif error.type == "extra_word":
            points_deducted = 15  # Increased from 10
            reason = f"Extra word '{error.actual}' was added"
        elif error.type in ["th_sound", "r_sound", "v_sound", "w_sound", "l_sound", "sh_sound", "ch_sound", "f_sound", "p_sound"]:
            points_deducted = 12  # Increased from 8
            sound_name = error.type.replace("_sound", "")
            reason = f"Wrong pronunciation of '{error.expected}' ({sound_name} sound error)"
        elif error.type == "phonetic_similarity":
            points_deducted = 8  # Increased from 5
            reason = f"Unclear pronunciation of '{error.expected}' (said '{error.actual}')"
        else:  # wrong_word
            points_deducted = 18  # Increased from 12
            reason = f"Said '{error.actual}' instead of '{error.expected}'"
        
        score -= points_deducted
        deductions.append({
            "reason": reason,
            "points": -points_deducted
        })
    
    # Ensure score is between 0 and 100
    score = max(0, min(100, score))
    
    # Calculate correct words
    error_count = len(errors)
    correct_words = total_words - sum(1 for e in errors if e.type in ["missing_word", "wrong_word"] or (e.type not in ["extra_word"]))
    correct_words = max(0, correct_words)
    
    # Build explanation
    if error_count == 0:
        explanation = "Perfect! All words pronounced correctly. Score: 100/100"
    else:
        total_deducted = 100 - score
        explanation = f"Started with 100 points. Deducted {total_deducted} points for {error_count} error{'s' if error_count > 1 else ''}. Final score: {score}/100"
    
    breakdown = {
        "total_words": total_words,
        "correct_words": correct_words,
        "error_count": error_count,
        "deductions": deductions,
        "explanation": explanation
    }
    
    return score, breakdown


def evaluate_pronunciation(expected_text: str, transcribed_text: str) -> Tuple[int, List[PronunciationError], dict]:
    """
    Main evaluation function
    
    Args:
        expected_text: The original sentence to be read
        transcribed_text: The transcribed text from user's audio
        
    Returns:
        Tuple of (score, list of errors, scoring_breakdown)
    """
    expected_words = normalize_text(expected_text).split()
    actual_words = normalize_text(transcribed_text).split()
    
    # Detect errors
    errors = align_words(expected_words, actual_words)
    
    # Calculate score with breakdown
    score, breakdown = calculate_score(expected_text, transcribed_text, errors)
    
    return score, errors, breakdown
