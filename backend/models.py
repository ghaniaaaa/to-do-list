#membuat model untuk tabel todo
from sqlalchemy import Column, DateTime, Integer, String, Boolean
from database import Base

# membuat tabel "todos" di database dengan kolom-kolom berikut
class Todo(Base):
    __tablename__ = "todos"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), index=True)
    category = Column(String(100), nullable=True)
    due_date = Column(DateTime, nullable=True)
    estimated_time = Column(String(50), nullable=True)
    is_completed = Column(Boolean, default=False)
    completed_at = Column(DateTime, nullable=True)
    position = Column(Integer, default=0)
