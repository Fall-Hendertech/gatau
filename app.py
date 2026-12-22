
from flask import Flask, jsonify, send_file

app = Flask(__name__)

@app.route("/")
def home():
    return send_file("index.html")

@app.route("/api/status")
def status():
    return jsonify({
        "status": "success",
        "message": "Docker Flask berhasil berjalan! CI/CD v2",
        "version": "v2",
        "port": 5000
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
