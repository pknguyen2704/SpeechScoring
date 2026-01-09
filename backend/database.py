from pymongo import MongoClient
from pymongo.database import Database
from pymongo.collection import Collection
import os
from dotenv import load_dotenv

load_dotenv()

# MongoDB connection
MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
DATABASE_NAME = os.getenv("DATABASE_NAME", "speech_scoring")

client: MongoClient = None
db: Database = None


def connect_to_mongo():
    """Initialize MongoDB connection"""
    global client, db
    client = MongoClient(MONGODB_URL)
    db = client[DATABASE_NAME]
    print(f"Connected to MongoDB: {DATABASE_NAME}")


def close_mongo_connection():
    """Close MongoDB connection"""
    global client
    if client:
        client.close()
        print("MongoDB connection closed")


def get_database() -> Database:
    """Get database instance"""
    return db


def get_sentences_collection() -> Collection:
    """Get sentences collection"""
    return db["sentences"]
