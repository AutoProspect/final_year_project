from app.agents.crew import SDRCrew

def test_prospect_crew():
    crew = SDRCrew().build()
    result = crew.kickoff(inputs={"city": "Bangalore"})
    print("\nFINAL RESULT:\n", result)

if __name__ == "__main__":
    test_prospect_crew()

