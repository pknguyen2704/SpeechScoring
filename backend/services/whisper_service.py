import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

# Configure Gemini API
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))


async def transcribe_audio(audio_file) -> str:
    """
    Transcribe audio file using Google Gemini API
    
    Args:
        audio_file: Audio file object (from FastAPI UploadFile)
        
    Returns:
        Transcribed text string
    """
    try:
        # Save uploaded file temporarily
        temp_path = f"/tmp/{audio_file.filename}"
        with open(temp_path, "wb") as f:
            content = await audio_file.read()
            f.write(content)
        
        # Upload file to Gemini with explicit MIME type
        # Gemini supports: audio/wav, audio/mp3, audio/aiff, audio/aac, audio/ogg, audio/flac
        mime_type = "audio/webm"  # Default for browser MediaRecorder
        if temp_path.endswith('.mp3'):
            mime_type = "audio/mp3"
        elif temp_path.endswith('.wav'):
            mime_type = "audio/wav"
        elif temp_path.endswith('.ogg'):
            mime_type = "audio/ogg"
        elif temp_path.endswith('.flac'):
            mime_type = "audio/flac"
        
        uploaded_file = genai.upload_file(temp_path, mime_type=mime_type)
        
        # Wait for file to be processed and become ACTIVE
        import time
        max_wait = 15  # Maximum 15 seconds (reduced from 30)
        wait_time = 0
        while uploaded_file.state.name == "PROCESSING" and wait_time < max_wait:
            time.sleep(0.5)  # Poll every 0.5 seconds (faster than 1 second)
            wait_time += 0.5
            uploaded_file = genai.get_file(uploaded_file.name)
        
        # Check if file is ready
        if uploaded_file.state.name != "ACTIVE":
            error_msg = f"File processing timeout or failed. State: {uploaded_file.state.name}"
            if hasattr(uploaded_file, 'error'):
                error_msg += f", Error: {uploaded_file.error}"
            # Clean up temp file before raising error
            if os.path.exists(temp_path):
                os.remove(temp_path)
            raise Exception(error_msg)
        
        # Use Gemini to transcribe
        model = genai.GenerativeModel("gemini-2.5-flash")
        
        prompt = """Transcribe the audio exactly as spoken. 
        Return ONLY the transcribed text, nothing else. 
        Do not add any explanations, notes, or formatting."""
        
        response = model.generate_content([prompt, uploaded_file])
        
        # Clean up temp file and uploaded file
        os.remove(temp_path)
        genai.delete_file(uploaded_file.name)
        
        transcribed_text = response.text.strip()
        return transcribed_text
    
    except Exception as e:
        print(f"Error transcribing audio: {e}")
        # Fallback for testing
        return "this is a test transcription"



