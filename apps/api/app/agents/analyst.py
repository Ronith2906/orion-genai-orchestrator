from openai import OpenAI
from ..core.settings import settings
import json

client = OpenAI(api_key=settings.openai_api_key) if settings.openai_api_key else None

def analyze(data: str, context: str = "") -> dict:
    """Analyst agent - performs deep analysis using AI"""
    if not client:
        return {"analysis": f"Analysis of: {data}", "insights": ["No API key configured"]}
    
    try:
        prompt = f"Perform a comprehensive analysis of the following information:\n\n{data}\n\n"
        if context:
            prompt += f"Context: {context}\n\n"
        prompt += "Provide: 1) Key insights, 2) Important patterns, 3) Recommendations, 4) Potential risks or opportunities. Format as JSON with 'insights', 'patterns', 'recommendations', and 'risks' fields."
        
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You are an expert analyst. Provide structured, insightful analysis in JSON format. Be concise."},
                {"role": "user", "content": prompt}
            ],
            response_format={"type": "json_object"},
            temperature=0.7,
            max_tokens=500
        )
        
        result = json.loads(response.choices[0].message.content)
        return result
    except Exception as e:
        print(f"Analysis error: {e}")
        return {"analysis": f"Analysis of: {data}", "insights": [f"Error: {str(e)}"]}



