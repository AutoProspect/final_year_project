# test_prospect_sql_tool.py

import json
from app.tools.prospect_tools import ProspectSQLTool


def test_tool():
    print("\n========== Testing ProspectSQLTool ==========\n")

    tool = ProspectSQLTool()

    # Change this to a city that definitely exists in your DB
    city_name = "bangalore"

    print(f"Searching for city: {city_name}\n")

    try:
        result = tool._run(city=city_name)

        print("Raw Output:")
        print(result)

        print("\nFormatted Output:")
        print(json.dumps(result, indent=4))

        if result.get("count", 0) == 0:
            print("\n⚠️ No leads found for this city.")
        else:
            print(f"\n✅ Found {result['count']} leads.")

    except Exception as e:
        print("\n❌ Test Failed with Error:")
        print(str(e))


if __name__ == "__main__":
    test_tool()
