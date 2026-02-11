
// SA-MP Bridge Integration (Pure Global Scope)
console.log("app.js: Loading...");

// Heartbeat to Android immediately
if (window.Android) {
    window.Android.sendToGame("app.js: Script started loading");
}

function receiveData(dataStr) {
    if (window.Android) window.Android.sendToGame("app.js: RCVD -> " + dataStr.substring(0, 30));

    try {
        const data = JSON.parse(dataStr);
        if (data.action === "update") {
            updateHUD(data);
        }
    } catch (e) {
        if (window.Android) window.Android.sendToGame("app.js: Parse Err -> " + e.message);
    }
}

// Make it explicitly global just in case
window.receiveData = receiveData;

function updateHUD(data) {
    // Player ID
    const elId = document.getElementById('playerid');
    if (elId) elId.innerText = (data.PlayerId !== undefined) ? data.PlayerId : "0";

    // Health
    const hp = (data.health !== undefined) ? data.health : 0;
    const elHpText = document.getElementById('healtlevel');
    if (elHpText) elHpText.innerText = Math.floor(hp) + "%";

    const elHpBar = document.querySelector(".interface-status-health-bar");
    if (elHpBar) {
        elHpBar.style.width = hp + "%";
        if (hp < 30) elHpBar.classList.add('alert');
        else elHpBar.classList.remove('alert');
    }

    // Armor
    const elArBar = document.querySelector(".interface-status-armor-bar");
    if (elArBar) elArBar.style.width = (data.armor || 0) + "%";

    // Survival (Circles)
    const elFood = document.getElementById('food');
    if (elFood) {
        const val = (data.hunger !== undefined) ? data.hunger : 100;
        elFood.style.strokeDashoffset = 8.29 - (8.29 * val) / 100 + 'vh';
    }

    const elStress = document.getElementById('stress');
    if (elStress) {
        const val = (data.stress !== undefined) ? data.stress : 0;
        elStress.style.strokeDashoffset = 8.29 - (8.29 * val) / 100 + 'vh';
    }
}

// Time heartbeats (Diagnostic - if clock moves, JS is alive)
function startTime() {
    var today = new Date();
    var h = today.getHours();
    var m = today.getMinutes();
    m = (m < 10) ? "0" + m : m;
    const timeEl = document.getElementById('time');
    if (timeEl) timeEl.textContent = h + ":" + m;
    setTimeout(startTime, 1000);
}

startTime();

if (window.Android) {
    window.Android.sendToGame("app.js: Fully Loaded");
}