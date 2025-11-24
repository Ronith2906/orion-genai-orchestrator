from openai import OpenAI
from ..core.settings import settings
import json

client = OpenAI(api_key=settings.openai_api_key) if settings.openai_api_key else None

def plan(goal: str) -> list[str]:
    """Plan agent - breaks down goal into subtasks using AI"""
    if not client:
        return ["research", "analyze", "write", "evaluate"]
    
    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You are a strategic planning AI. Break down complex goals into clear, actionable subtasks. Return a JSON object with a 'tasks' array containing 3-5 specific task strings."},
                {"role": "user", "content": f"Break down this goal into 3-5 specific subtasks: {goal}"}
            ],
            response_format={"type": "json_object"},
            temperature=0.7,
            max_tokens=300
        )
        
        result = json.loads(response.choices[0].message.content)
        tasks = result.get("tasks", ["research", "analyze", "write", "evaluate"])
        return tasks if isinstance(tasks, list) else [tasks]
    except Exception as e:
        print(f"Planning error: {e}")
        return ["research", "analyze", "write", "evaluate"]



