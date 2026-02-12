from crewai import LLM
import os

class LLMProvider:
    @staticmethod
    def get_llm():
        return LLM(
            model="groq/llama-3.3-70b-versatile",
            temperature=0.2,
            api_key=os.getenv("GROQ_API_KEY"),
            max_tokens = 300
        )

    @staticmethod
    def test_llm():
        llm = LLMProvider.get_llm()
        print(llm.call("Reply with shayari "))
