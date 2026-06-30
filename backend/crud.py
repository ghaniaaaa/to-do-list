# operasi CRUD
from sqlalchemy.orm import Session
from datetime import datetime
import models, schemas

# Ngambil daftar todo
def get_todos(db: Session, completed: bool = None, skip: int = 0, limit: int = 100):
    query = db.query(models.Todo) #Buka tabel todos
    if completed is not None:
        query = query.filter(models.Todo.is_completed == completed) #Filter berdasarkan status completed
        # Kalau selesai, urutkan berdasarkan completed_at. Kalau belum, urutkan berdasar posisinya.
        if completed:
            query = query.order_by(models.Todo.completed_at.desc())
        else: 
            query = query.order_by(models.Todo.position)
    else:
        query = query.order_by(models.Todo.position)
    return query.offset(skip).limit(limit).all() #Balikin datanya dengan limit (maksimal 100 data)

# Create todo baru
def create_todo(db: Session, todo: schemas.TodoCreate):
    # Bikin instance model Todo baru dari data yang dikirim user
    db_todo = models.Todo(
        title = todo.title,
        category = todo.category,
        due_date = todo.due_date,
        estimated_time = todo.estimated_time
    )
    # Tambahin ke session database, commit, dan refresh biar dapet id yang di-generate database
    db.add(db_todo)
    # Commit perubahan ke database
    db.commit()
    # Refresh instance db_todo biar dapet data terbaru dari database (misal id yang di-generate)
    db.refresh(db_todo)
    return db_todo

# Update todo
def update_todo(db: Session, todo_id: int, todo_update: schemas.TodoUpdate):
    # Cari todo berdasarkan id, kalo nggak ada balikin None
    db_todo = db.query(models.Todo).filter(models.Todo.id == todo_id).first()
    if not db_todo:
        return None
    # Ambil data yang diupdate dari schema, exclude field yang nggak di-set (exclude_unset=True)
    update_data = todo_update.model_dump(exclude_unset=True)
    # Cek apakah ada perubahan status is_completed. Kalau iya, update completed_at sesuai statusnya
    if "is_completed" in update_data:
        new_status = update_data["is_completed"]
        if new_status and not db_todo.is_completed:
            db_todo.completed_at = datetime.now()
        elif not new_status:
            db_todo.completed_at = None #Kalau diubah ke belum selesai, reset completed_at ke None
    
    # Update field lain yang diubah user
    for key, value in update_data.items():
        setattr(db_todo, key, value)
    # Commit perubahan ke database
    db.commit()
    db.refresh(db_todo)
    return db_todo

# Delete todo
def delete_todo(db:Session, todo_id: int):
    # Cari todo berdasarkan id, kalo nggak ada balikin False
    db_todo = db.query(models.Todo).filter(models.Todo.id == todo_id).first()
    if db_todo:
        db.delete(db_todo)
        db.commit()
        return True
    return False

def reorder_todos(db: Session, updates: list[schemas.TodoReorder]):
    for item in updates:
        db.query(models.Todo).filter(models.Todo.id == item.id).update({"position": item.position})
    db.commit()
    return True 