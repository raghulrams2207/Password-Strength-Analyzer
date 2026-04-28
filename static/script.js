function togglePassword() {
    let input = document.getElementById("password");
    input.type = input.type === "password" ? "text" : "password";
}

async function checkPassword() {
    let password = document.getElementById("password").value;

    let response = await fetch("/check", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ password: password })
    });

    let data = await response.json();

    // Strength text
    document.getElementById("result").innerText = "Strength: " + data.strength;

    // Feedback
    let feedbackList = document.getElementById("feedback");
    feedbackList.innerHTML = "";
    data.feedback.forEach(f => {
        let li = document.createElement("li");
        li.innerText = f;
        feedbackList.appendChild(li);
    });

    // Suggestion
    document.getElementById("suggestion").innerText =
        "💡 Suggested: " + data.suggestion;

    // Strength bar
    let bar = document.getElementById("strength-bar");

    if (data.strength === "Weak") {
        bar.style.width = "33%";
        bar.style.background = "red";
    } 
    else if (data.strength === "Moderate") {
        bar.style.width = "66%";
        bar.style.background = "orange";
    } 
    else if (data.strength === "Strong") {function togglePassword() {
    let input = document.getElementById("password");
    input.type = input.type === "password" ? "text" : "password";
}

async function checkPassword() {
    let password = document.getElementById("password").value;

    if (password.length === 0) return;

    let response = await fetch("/check", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ password: password })
    });

    let data = await response.json();

    document.getElementById("result").innerText = "Strength: " + data.strength;

    // Feedback
    let feedbackList = document.getElementById("feedback");
    feedbackList.innerHTML = "";
    data.feedback.forEach(f => {
        let li = document.createElement("li");
        li.innerText = f;
        feedbackList.appendChild(li);
    });

    // Suggestion
    document.getElementById("suggestion").innerText =
        "💡 Suggested: " + data.suggestion;

    // Strength bar animation
    let bar = document.getElementById("strength-bar");

    if (data.strength === "Weak") {
        bar.style.width = "33%";
        bar.style.background = "#ff4b5c";
    } 
    else if (data.strength === "Moderate") {
        bar.style.width = "66%";
        bar.style.background = "#ffa500";
    } 
    else if (data.strength === "Strong") {
        bar.style.width = "100%";
        bar.style.background = "#00ffcc";
    }

    // Crack time estimation
    let crackText = "";
    if (data.strength === "Weak") crackText = "Cracked instantly ⚠️";
    else if (data.strength === "Moderate") crackText = "Crack time: Hours ⏳";
    else crackText = "Crack time: Years 🔐";

    document.getElementById("crack-time").innerText = crackText;
}
        bar.style.width = "100%";
        bar.style.background = "green";
    } 
    else {
        bar.style.width = "100%";
        bar.style.background = "purple";
    }
}