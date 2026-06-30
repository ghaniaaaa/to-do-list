# validasi data 
from datetime import datetime
from typing import Optional
from pydantic import BaseModel

# Schema buat input data (saat user bikin todo baru). Title wajib, sisanya opsional
class TodoBase(BaseModel):
    title: str
    category: Optional[str] = None
    due_date: Optional[datetime] = None
    estimated_time: Optional[str] = None

# Schema buat input data (saat user bikin todo baru)
class TodoCreate(TodoBase):
    pass

# Schema buat input data (saat user update todo)
class TodoUpdate(BaseModel):
    title: Optional[str] = None
    category: Optional[str] = None
    due_date: Optional[datetime] = None
    estimated_time: Optional[str] = None
    is_completed: Optional[bool] = None
    position: Optional[int] = None

# Buat nyatet urutan baru pas user reorder todo
class TodoReorder(BaseModel):
    id: int
    position: int

# Schema buat output data (saat kita kirim data ke frontend)
# Kita tambahkan 'id' karena database yang generate id-nya
class Todo(TodoBase):
    id: int
    is_completed: bool
    position: int
    completed_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True #Biar Pydantic bisa baca data dari SQLAlchemy model (yang kita ambil dari database)


