from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from .core.settings import settings
from .agents.planner import plan
from .agents.analyst import analyze
from .agents.writer import write
import asyncio

app = FastAPI(title="Orion API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins.split(",") if "," in settings.allowed_origins else [settings.allowed_origins],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TaskRequest(BaseModel):
    goal: str

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/run")
async def run_task(request: TaskRequest):
    """Orchestrate AI agents to complete the task - optimized for speed"""
    goal = request.goal
    
    if not goal:
        return {"error": "No goal provided", "status": "error"}
    
    try:
        import concurrent.futures
        
        # Step 1 & 2: Run planner and analyst in parallel (they don't depend on each other)
        print(f"[FAST] Planning and analyzing in parallel...")
        
        with concurrent.futures.ThreadPoolExecutor(max_workers=2) as executor:
            plan_future = executor.submit(plan, goal)
            analysis_future = executor.submit(analyze, goal, "")
            
            tasks = plan_future.result(timeout=15)
            analysis = analysis_future.result(timeout=15)
        
        # Step 3: Generate content (depends on plan and analysis)
        print(f"[FAST] Writing content...")
        content = write(goal, analysis, context=f"Planned tasks: {', '.join(tasks)}")
        
        # Step 4: Compile results
        result = {
            "status": "completed",
            "goal": goal,
            "plan": {
                "tasks": tasks,
                "task_count": len(tasks)
            },
            "analysis": analysis,
            "content": content,
            "summary": f"Successfully completed {len(tasks)} tasks to achieve: {goal}"
        }
        
        print(f"[FAST] ✅ Task completed successfully")
        return result
        
    except concurrent.futures.TimeoutError:
        print(f"❌ Task timed out")
        return {
            "status": "error",
            "error": "Request timed out. Please try a simpler goal or try again.",
            "goal": goal
        }
    except Exception as e:
        print(f"❌ Error processing task: {e}")
        return {
            "status": "error",
            "error": str(e),
            "goal": goal
        }

@app.websocket("/ws")
async def ws_endpoint(ws: WebSocket):
    await ws.accept()
    await ws.send_text("Connected to Orion")
    # TODO: stream run logs
    await ws.close()



