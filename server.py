# server.py: handles JavaScript user data and sends to sql database

from flask import Flask, request, jsonify, send_from_directory
from pathlib import Path
from db import insert_spreadsheet_id

WEB_DIR = Path(__file__).resolve().parent / "web"

app = Flask(__name__,static_folder=str(WEB_DIR),static_url_path="")

@app.route("/")
def index():
    return send_from_directory(WEB_DIR, "index.html")

@app.route('/submit', methods=['POST'])
def get_name():
    name = request.form.get("name")
    insert_spreadsheet_id(name)
    return name

if __name__ == '__main__':
    app.run(debug=True)
