from pydantic import BaseModel
import os
from dotenv import load_dotenv
from pathlib import Path

# Load .env from project root
# Path structure: apps/api/app/core/settings.py -> ../../../../.env
base_dir = Path(__file__).resolve().parent.parent.parent.parent.parent
env_path = base_dir / ".env"

# Try multiple locations
if env_path.exists():
    load_dotenv(dotenv_path=env_path)
    print(f"[OK] Loading .env from: {env_path}")
else:
    # Fallback: try current directory and parent
    load_dotenv()
    print(f"[WARN] .env not found at {env_path}, trying default locations")

class Settings(BaseModel):
    allowed_origins: str = os.getenv("ORION_ALLOWED_ORIGINS", "http://localhost:3000")
    openai_api_key: str = os.getenv("OPENAI_API_KEY", "")

settings = Settings()

# Debug: Print if API key is loaded
if settings.openai_api_key:
    print(f"[OK] OpenAI API key loaded successfully (length: {len(settings.openai_api_key)})")
else:
    print("[WARN] OpenAI API key not found. Please check your .env file.")
    print(f"       Looking for .env at: {env_path}")



