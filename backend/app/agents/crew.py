from app.agents.task import SDRTasks
from crewai import Crew, Process
from app.agents.agents_sdr import SDRAgents


class SDRCrew:

    def build(self):
        agents = SDRAgents()
        tasks = SDRTasks()

        prospector = agents.prospector_agent()

        return Crew(
            agents=[prospector],
            tasks=[tasks.prospect_task(prospector)],
            process=Process.sequential,
            verbose=True
        )
