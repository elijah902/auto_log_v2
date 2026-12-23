# SQL logic for user data
import sqlite3

DB_FILE = "users.db"


# TODO: Store user spreadsheet, garmin email, password. User's can remove auto-logging by providing spreadsheet id again
# Inserts data retrieved from user input to local database
def insert_spreadsheet_id(name):
    if not name:
        return
   
    con = sqlite3.connect(DB_FILE)
    cur = con.cursor()
    cur.execute("CREATE TABLE IF NOT EXISTS users(name TEXT)")
    cur.execute("INSERT INTO users(name) VALUES (?)", (name,))
    con.commit()
    con.close()

def test_con():

    con = sqlite3.connect(DB_FILE)
    cur = con.cursor()
    cur.execute("SELECT * FROM users")
    rows = cur.fetchall()
    print(rows)
    con.close()

if __name__ == '__main__':
    test_con()

