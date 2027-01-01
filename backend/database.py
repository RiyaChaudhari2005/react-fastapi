import sqlite3

def get_connection():
    conn = sqlite3.connect("todo.db")
    return conn

def create_table():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
       CREATE TABLE IF NOT EXISTS 
       tasks (
       id INTEGER PRIMARY KEY
       AUTOINCREMENT,
       title TEXT NOT NULL. completed BOOLEAN DEFAULT 0
       )
""")

    conn.commit()
    conn.close()