from database import connect_to_mongo, get_sentences_collection
from datetime import datetime

# Practice sentences with phonetic tags for smart recommendations
SEED_SENTENCES = [
    # Classroom instructions
    {
        "text": "Give me your homework, please",
        "difficulty": "easy",
        "phonetic_tags": ["v", "r", "w"]
    },
    {
        "text": "Watch and listen",
        "difficulty": "easy",
        "phonetic_tags": ["w", "ch", "l"]
    },
    {
        "text": "Say it louder, please",
        "difficulty": "easy",
        "phonetic_tags": ["l", "r"]
    },
    {
        "text": "Draw a picture of an apple",
        "difficulty": "medium",
        "phonetic_tags": ["r", "p"]
    },
    {
        "text": "You can start now",
        "difficulty": "easy",
        "phonetic_tags": ["r"]
    },
    {
        "text": "Get into pairs",
        "difficulty": "easy",
        "phonetic_tags": ["r"]
    },
    {
        "text": "Go back to your seat, please",
        "difficulty": "easy",
        "phonetic_tags": ["r"]
    },
    {
        "text": "Turn to page 10, please",
        "difficulty": "easy",
        "phonetic_tags": ["r"]
    },
    {
        "text": "Look at the picture, please",
        "difficulty": "easy",
        "phonetic_tags": ["th", "p"]
    },
    {
        "text": "Put your books away, please",
        "difficulty": "easy",
        "phonetic_tags": ["r"]
    },
    {
        "text": "Good morning, everybody",
        "difficulty": "medium",
        "phonetic_tags": ["r", "v"]
    },
    {
        "text": "Come in and sit down",
        "difficulty": "easy",
        "phonetic_tags": []
    },
    {
        "text": "It's time to start",
        "difficulty": "easy",
        "phonetic_tags": ["r"]
    },
    {
        "text": "Please put your things away",
        "difficulty": "easy",
        "phonetic_tags": ["th", "r"]
    },
    {
        "text": "Work in groups",
        "difficulty": "easy",
        "phonetic_tags": ["r", "w"]
    },
    {
        "text": "You have five minutes",
        "difficulty": "easy",
        "phonetic_tags": ["v", "f"]
    },
    {
        "text": "Is everything clear",
        "difficulty": "easy",
        "phonetic_tags": ["r", "v", "th"]
    },
    {
        "text": "Right. You can start",
        "difficulty": "easy",
        "phonetic_tags": ["r"]
    },
    {
        "text": "Quiet, please",
        "difficulty": "medium",
        "phonetic_tags": []
    },
    {
        "text": "Put your hand up if you need help",
        "difficulty": "medium",
        "phonetic_tags": ["r", "f"]
    },
]


def seed_database():
    """Populate database with initial practice sentences"""
    connect_to_mongo()
    sentences_collection = get_sentences_collection()
    
    # Clear existing data
    sentences_collection.delete_many({})
    
    # Insert seed data
    for sentence_data in SEED_SENTENCES:
        sentence_data["created_at"] = datetime.utcnow()
        sentences_collection.insert_one(sentence_data)
    
    print(f"Seeded {len(SEED_SENTENCES)} sentences into database")


if __name__ == "__main__":
    seed_database()
