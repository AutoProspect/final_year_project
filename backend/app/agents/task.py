from crewai import Task

class SDRTasks:

    def prospect_task(self, agent):
        return Task(
                    description="""
Find at most 10 real dental clinics in {city}  .

Rules:
- First use local database.
- If you find fewer than 5 leads in the database, use the web search tool once to find the remaining leads to reach a total of 5.
- Do NOT invent or call any other tools.
- You yourself must extract company names from both sources.
- Return final output as JSON only.

JSON format:
[
  {"company": "", "source": "db|web"}
]
""",

            expected_output="""
            JSON list with:
            - company_name
            - contact_email
            - source (database/web)
            """,
            agent=agent
        )
