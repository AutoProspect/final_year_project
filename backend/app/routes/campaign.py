from app.models.lead import Lead

leads = db.query(Lead).all()
print(leads)
