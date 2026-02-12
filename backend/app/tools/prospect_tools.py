import os
import pymysql
from crewai.tools import BaseTool
from crewai_tools import SerperDevTool
from app.core.database import get_db_connection





class ProspectSQLTool(BaseTool):
    name: str = "search_local_database"
    description: str = "Search the internal MySQL database for dental leads in a specific city."

    def _run(self, city: str):
        conn = get_db_connection()
        try:
            with conn.cursor() as cursor:
                sql = """
                SELECT clinic_name
                FROM leads
                WHERE city = %s
                LIMIT 10
                """
                cursor.execute(sql, (city,))
                results = cursor.fetchall()

                # ✅ ALWAYS return structured data
                if not results:
                    return {
                        "count": 0,
                        "leads": []
                    }

                leads = [
                    {
                        "company": row[0],
                        "source": "db"
                    }
                    for row in results
                ]

                return {
                    "count": len(leads),
                    "leads": leads
                }

        except Exception as e:
            return {
                "count": 0,
                "leads": [],
                "error": str(e)
            }
        finally:
            conn.close()


web_search_tool = SerperDevTool(n_tokens = 2048)