from pydantic import BaseModel
import os

class Settings(BaseModel):
    allowed_origins: str = os.getenv("ORION_ALLOWED_ORIGINS", "http://localhost:3000")

settings = Settings()

