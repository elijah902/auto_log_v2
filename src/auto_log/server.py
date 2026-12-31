# server.py: handles JavaScript user data and sends to sql database

import json 
import os
from flask import Flask, request, jsonify, send_from_directory, Response
from pathlib import Path
from dotenv import load_dotenv
from auto_log.db import insert_spreadsheet_id

load_dotenv()

WEB_DIR = Path(__file__).resolve().parent / "web"

app = Flask(__name__,static_folder=str(WEB_DIR),static_url_path="")

@app.route("/")
def index():
    return send_from_directory(WEB_DIR, "index.html")


@app.route('/submit', methods=['POST'])
def get_name():
    name = request.form.get("name")
    spreadsheet_id = request.form.get("spreadsheet_id")
    print(name)
    print(spreadsheet_id) 
    # insert_spreadsheet_id(name)
    return name

# Environment variable handling
@app.route("/config.js")
def config():
    values = {k: os.getenv(k, "") for k in ("CLIENT_ID", "APP_ID", "API_KEY")}
    return Response(
        f"window.CONFIG = {json.dumps(values)};",
        mimetype="application/javascript",
    )

if __name__ == '__main__':
    app.run()
