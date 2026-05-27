import sqlite3
from werkzeug.security import generate_password_hash

conn = sqlite3.connect('app.db')
c = conn.cursor()

# Tabel users
c.execute('''
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
)
''')

# Tabel entries
c.execute('''
CREATE TABLE IF NOT EXISTS entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    protein_change TEXT,
    gene_symbol TEXT,
    gene_prior TEXT,
    gene_count TEXT,
    gene_rare TEXT,
    aa_pos TEXT,
    hydro_diff TEXT,
    vol_diff TEXT,
    charge_diff TEXT,
    pos_missing TEXT,
    aa_from TEXT,
    aa_to TEXT,
    processed_result TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
)
''')

conn.commit()
conn.close()

DB = 'app.db'  # fișierul SQLite

import sqlite3

DB = "app.db"

def create_user(username: str, password: str):
    conn = sqlite3.connect(DB)
    c = conn.cursor()
    try:
        c.execute("INSERT INTO users (username, password) VALUES (?, ?)", (username, password))
        conn.commit()
        return True
    except sqlite3.IntegrityError:
        return False
    finally:
        conn.close()
  

def list_users():
    conn = sqlite3.connect(DB)
    c = conn.cursor()
    c.execute("SELECT id, username FROM users")
    rows = c.fetchall()
    conn.close()

    return [{"id": row[0], "username": row[1]} for row in rows]
    
def get_user_entries(user_id):
    conn = sqlite3.connect('app.db')
    c = conn.cursor()
    c.execute("SELECT * FROM entries WHERE user_id = ? ORDER BY created_at DESC", (user_id,))
    entries = c.fetchall()
    conn.close()
    return entries


from werkzeug.security import check_password_hash

def verify_user(username: str, password: str):
    print("DEBUG login attempt:", repr(username), repr(password))
    conn = sqlite3.connect(DB)
    c = conn.cursor()
    
    # Selectăm doar username + hash
    c.execute("SELECT id, password FROM users WHERE username=?", (username.strip(),))
    row = c.fetchone()
    conn.close()
    
    print("DEBUG query result:", row)
    
    if row:
        user_id, hashed_pw = row
        # verificăm parola introdusă cu hash-ul din DB
        if check_password_hash(hashed_pw, password.strip()):
            return {"id": user_id, "username": username}
    
    return None

import sqlite3

def add_entry(user_id, data, processed_result=None):
    conn = sqlite3.connect('app.db')
    c = conn.cursor()

    c.execute('''
        INSERT INTO entries (
            user_id, protein_change, gene_symbol, gene_prior, gene_count, gene_rare,
            aa_pos, hydro_diff, vol_diff, charge_diff, pos_missing, aa_from, aa_to, processed_result
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', (
        user_id,
        data.get('protein_change'),
        data.get('gene_symbol'),
        data.get('gene_prior'),
        data.get('gene_count'),
        data.get('gene_rare'),
        data.get('aa_pos'),
        data.get('hydro_diff'),
        data.get('vol_diff'),
        data.get('charge_diff'),
        data.get('pos_missing'),
        data.get('aa_from'),
        data.get('aa_to'),
        processed_result
    ))

    conn.commit()
    entry_id = c.lastrowid
    conn.close()

    return entry_id

def get_entries_by_user(user_id):
    conn = sqlite3.connect('app.db')
    conn.row_factory = sqlite3.Row
    c = conn.cursor()

    c.execute("SELECT * FROM entries WHERE user_id = ?", (user_id,))
    rows = c.fetchall()

    conn.close()

    entries = [dict(row) for row in rows]
    return entries
