from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware
from .core.settings import settings

app = FastAPI(title="Orion API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.allowed_origins],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/run")
async def run_task(payload: dict):
    # TODO: call planner -> agents -> memory -> evaluator
    goal = payload.get("goal", "No goal provided")
    return {"message": f"Planner received goal: {goal}", "status": "queued"}

@app.websocket("/ws")
async def ws_endpoint(ws: WebSocket):
    await ws.accept()
    await ws.send_text("Connected to Orion")
    # TODO: stream run logs
    await ws.close()

