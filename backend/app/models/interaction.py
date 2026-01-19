from sqlalchemy import Column, Integer, String, Boolean, Date, Text
from app.db.database import Base

# -------------------------------------------------
# Interaction Model
# -------------------------------------------------
# Represents a logged HCP interaction
# Stored after AI extraction + user confirmation
# -------------------------------------------------

class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)

    doctor_name = Column(String(255), nullable=False)
    specialization = Column(String(255), nullable=True)

    interaction_type = Column(String(100), nullable=False)

    products = Column(Text, nullable=True)  # stored as comma-separated string

    follow_up_required = Column(Boolean, default=False)
    follow_up_date = Column(Date, nullable=True)

    notes = Column(Text, nullable=True)
