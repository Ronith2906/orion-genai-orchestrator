async def retrieve(query: str, top_k: int = 5) -> list[dict]:
    """RAG retriever tool - stub for vector DB integration"""
    return [
        {"content": f"Relevant doc for {query}", "score": 0.9}
    ]



