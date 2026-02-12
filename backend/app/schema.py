from pydantic import BaseModel

class CampaignRequest(BaseModel):
    service: str
    city: str
