from fastapi import FastAPI
from database import create_table, get_connection
from pydantic import BaseModel


app = FastAPI()

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
   CORSMiddleware,

   allow_origins=["http://localhost:5173"],
   allow_credentials=True,
   allow_methods=["*"],
   allow_headers=["*"],
)

class TaskCreate(BaseModel):
   title: str

create_table()

@app.get("/")
def home():
   return{"message":"To-Do List API is running"}

@app.get("/tasks")
def get_tasks():
   conn = get_connection()
   cursor = conn.cursor()

   cursor.execute("SELECT*FROM tasks")
   tasks = cursor.fetchall()

   conn.close()

   return [
      {
         "id": task[0],
         "title": task[1],
         "completed": bool(task[2])
      }
      for task in tasks
   ]

@app.post("/tasks")
def add_task(task: TaskCreate):
   conn = get_connection()
   cursor = conn.cursor()

   cursor.execute(
      "INSERT INTO tasks (title) VALUES (?)",
      (task.title,)
   )

   conn.commit()
   task_id = cursor.lastrowid
   conn.close()

   return{
      "id": task_id,
      "title": task.title,
      "completed": False
   }

class TaskUpdate(BaseModel):
   title: str

@app.put("/tasks/{task_id}")
def update_task(task_id: int, task: TaskUpdate):
   conn = get_connection()
   cursor = conn.cursor()

   cursor.execute(
      "UPDATE tasks SET title =? WHERE id = ?",
      (task.title, task_id)
   )

   conn.commit()
   conn.close()

   return{"message":"Task updated successfully"}


@app.delete("/tasks/{task_id}")
def delete_task(task_id: int):
   conn = get_connection()
   cursor = conn.cursor()

   cursor.execute(
      "DELETE FROM tasks WHERE id = ?",
      (task_id,)
   )

   conn.commit()
   conn.close()

   return{"message": "Task deleted successfully"}

@app.get("/tasks/filter")
def filter_tasks(title:str):
   conn = get_connection()
   cursor = conn.cursor()

   cursor.execute(
         "SELECT * FROM tasks WHERE title LIKE ?",
         (f"%{title}%",)
      )

   tasks = cursor.fetchall()
   conn.close()

   return[
      {
         "id": task[0],
         "title": task[1],
         "completed": bool(task[2])
      }
      for task in tasks
   ]