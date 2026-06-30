# API Endpoint untuk Todo List
from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import models, schemas, crud
from database import SessionLocal, engine

# Membuat Tabel Database otomatis (kalau di db belum ada)
models.Base.metadata.create_all(bind=engine)

# Membuat instance FastAPI
app = FastAPI()

# Middleware untuk CORS (Cross-Origin Resource Sharing)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3. Dependency: Ambil koneksi database, pakai, lalu tutup.
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Route get/todos/ buat ambil daftar todo. Bisa filter berdasarkan status completed, dan bisa limit data yang diambil.
@app.get("/todos/", response_model=List[schemas.Todo])
def read_todos(completed: bool = None, skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.get_todos(db, completed, skip, limit)

# Bikin Todo BARU
@app.post("/todos/", response_model=schemas.Todo)
def create_todo(todo: schemas.TodoCreate, db: Session = Depends(get_db)):
    return crud.create_todo(db, todo)

# Reorder Todo
@app.put("/todos/reorder/")
def reorder_todos(updates: List[schemas.TodoReorder], db: Session = Depends(get_db)):
    crud.reorder_todos(db, updates)
    return {"message": "Todos reordered successfully"}

# Update Todo
@app.put("/todos/{todo_id}", response_model=schemas.Todo)
def update_todo(todo_id: int, todo_update: schemas.TodoUpdate, db: Session = Depends(get_db)):
    db_todo = crud.update_todo(db, todo_id, todo_update)
    if db_todo is None:
        raise HTTPException(status_code = 404, detail = "Todo not found")
    return db_todo

# Delete Todo
@app.delete("/todos/{todo_id}")
def delete_todo(todo_id: int, db: Session = Depends(get_db)):
    success = crud.delete_todo(db, todo_id)
    if not success:
        raise HTTPException(status_code=404, detail="Todo not found")
    return {"message": "Todo deleted successfully"}
