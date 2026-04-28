from flask import Flask, render_template, request, jsonify
import re, sqlite3, hashlib, random, string

app = Flask(__name__)

# ---------------- DATABASE ----------------
def init_db():
    conn = sqlite3.connect("passwords.db")
    cur = conn.cursor()
    cur.execute("CREATE TABLE IF NOT EXISTS passwords (hash TEXT)")
    conn.commit()
    conn.close()

def hash_password(password):
    return hashlib.sha256(password.encode()).hexdigest()

def is_reused(password):
    conn = sqlite3.connect("passwords.db")
    cur = conn.cursor()
    hashed = hash_password(password)
    cur.execute("SELECT * FROM passwords WHERE hash=?", (hashed,))
    result = cur.fetchone()
    conn.close()
    return result is not None

def store_password(password):
    conn = sqlite3.connect("passwords.db")
    cur = conn.cursor()
    hashed = hash_password(password)
    cur.execute("INSERT INTO passwords VALUES (?)", (hashed,))
    conn.commit()
    conn.close()

# ---------------- LOGIC ----------------
def evaluate_password(password):
    score = 0
    feedback = []

    if len(password) >= 8:
        score += 1
    else:
        feedback.append("Use at least 8 characters")

    if re.search(r"[a-z]", password):
        score += 1
    else:
        feedback.append("Add lowercase letters")

    if re.search(r"[A-Z]", password):
        score += 1
    else:
        feedback.append("Add uppercase letters")

    if re.search(r"[0-9]", password):
        score += 1
    else:
        feedback.append("Include numbers")

    if re.search(r"[!@#$%^&*]", password):
        score += 1
    else:
        feedback.append("Add special characters")

    if score <= 2:
        strength = "Weak"
    elif score <= 4:
        strength = "Moderate"
    else:
        strength = "Strong"

    return strength, feedback

def suggest_password(password):
    chars = string.ascii_letters + string.digits + "!@#$%"
    new_pass = ''.join(random.choice(chars) for _ in range(12))
    return new_pass

# ---------------- ROUTES ----------------
@app.route("/")
def home():
    return render_template("index.html")

@app.route("/check", methods=["POST"])
def check():
    data = request.json
    password = data["password"]

    if is_reused(password):
        return jsonify({"strength": "Reused ❌", "feedback": ["Password already used"], "suggestion": ""})

    strength, feedback = evaluate_password(password)
    suggestion = suggest_password(password)

    if strength == "Strong":
        store_password(password)

    return jsonify({
        "strength": strength,
        "feedback": feedback,
        "suggestion": suggestion
    })

# ---------------- RUN ----------------
if __name__ == "__main__":
    init_db()
    app.run(debug=True)