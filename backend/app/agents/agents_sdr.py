import os
from app.tools.prospect_tools import web_search_tool, ProspectSQLTool
from crewai import LLM , Agent, Task, Crew
from dotenv import load_dotenv
from app.agents.llm_provider import LLMProvider

load_dotenv()



class SDRAgents:

    def __init__(self):
        self.llm = LLMProvider.get_llm()

    def prospector_agent(self):
        return Agent(
            role="Lead Prospector",
            goal="Find high quality dental clinics leads",
            backstory="Expert in finding leads from databases and web",
            tools=[ProspectSQLTool(), web_search_tool],
            llm=self.llm,
            verbose=True,
            max_iter = 2
        )

    


