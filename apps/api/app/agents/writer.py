from openai import OpenAI
from ..core.settings import settings

client = OpenAI(api_key=settings.openai_api_key) if settings.openai_api_key else None

def write(goal: str, analysis: dict = None, context: str = "") -> str:
    """Writer agent - generates high-quality content using AI"""
    if not client:
        return f"Generated content based on: {goal}\n\nNote: OpenAI API key not configured."
    
    try:
        prompt = f"Goal: {goal}\n\n"
        if analysis:
            prompt += f"Analysis Results:\n{analysis}\n\n"
        if context:
            prompt += f"Additional Context: {context}\n\n"
        prompt += "Generate comprehensive, well-structured content that addresses the goal. Use clear sections, proper formatting, and actionable insights."
        
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You are an expert content writer. Create professional, well-structured content that is informative, engaging, and actionable. Use markdown formatting with ## for main headers and ### for subheaders."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.8,
            max_tokens=1500
        )
        
        return response.choices[0].message.content
    except Exception as e:
        print(f"Writing error: {e}")
        return f"Generated content based on: {goal}\n\nError: {str(e)}"



