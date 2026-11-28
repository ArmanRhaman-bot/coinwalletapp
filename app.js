// ==========================================
// 1. TELEGRAM INITIALIZATION
// ==========================================
const tg = window.Telegram.WebApp;
tg.expand(); // Full screen mode

// Get User Data from Telegram
const tgUser = tg.initDataUnsafe?.user;
if (tgUser) {
    document.getElementById("user-name").innerText = tgUser.first_name || "User";
    document.getElementById("user-username").innerText = tgUser.username ? "@" + tgUser.username : "";
}

// ==========================================
// 2. API CONFIGURATION
// ==========================================
// Ekhane tomar Bots.Business er bot ID ar token bosabe
const API_BASE = "https://api.bots.business/v1/bots/2020424/new-webhook";
const PUBLIC_TOKEN = "a523440748e5ea77a3a0180a37b34cec";
const USER_ID = tgUser ? tgUser.id : "13101474"; // Fallback for testing

// ==========================================
// 3. TAB SWITCHING
// ==========================================
function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(el => el.classList.remove('active'));
    
    document.getElementById('tab-' + tabId).classList.add('active');
    event.target.classList.add('active');
}

// ==========================================
// 4. FETCH WALLET DATA FROM BOTS.BUSINESS
// ==========================================
async function loadWallet() {
    try {
        // API call to Bots.Business (Amar deya /get_webapp_wallet command)
        let response = await fetch(`${API_BASE}?command=/get_webapp_wallet&public_user_token=${PUBLIC_TOKEN}&user_id=${USER_ID}`);
        let data = await response.json();
        
        if (data.success) {
            // Update Total Balance
            document.getElementById("total-balance").innerText = `$${data.total_usd}`;
            
            // Render Coins
            const coinList = document.getElementById("coin-list");
            coinList.innerHTML = "";
            
            data.coins.forEach(coin => {
                coinList.innerHTML += `
                    <div class="coin-item">
                        <div class="coin-info">
                            <div class="coin-icon">${coin.symbol[0]}</div>
                            <span class="coin-name">${coin.symbol}</span>
                        </div>
                        <div class="coin-values">
                            <div class="coin-amount">${coin.balance}</div>
                            <div style="font-size:12px; color:#6b9e47;">≈ $${coin.value}</div>
                        </div>
                    </div>
                `;
            });
        }
    } catch (error) {
        console.error("Error loading wallet:", error);
    }
}

// ==========================================
// 5. OPEN BOT COMMANDS (From Web App)
// ==========================================
function openCommand(command) {
    // Ei function ta Web App theke bot ke command pathay
    tg.sendData(JSON.stringify({
        action: "open_command",
        command: command
    }));
    tg.close(); // Optional: Close webapp to show bot message
}

// ==========================================
// 6. CUSTOM ALERT
// ==========================================
function showAlert(message) {
    document.getElementById("alert-text").innerText = message;
    document.getElementById("custom-alert").style.display = "flex";
}

function closeAlert() {
    document.getElementById("custom-alert").style.display = "none";
}

// Init
document.addEventListener("DOMContentLoaded", () => {
    loadWallet();
});

async function loadWallet() {
    try {
        // API request pathano hocche
        let url = `${API_BASE}?command=/get_webapp_wallet&public_user_token=${PUBLIC_TOKEN}&user_id=${USER_ID}`;
        console.log("Fetching from URL:", url);

        let response = await fetch(url);
        let data = await response.json();
        
        console.log("API Response:", data); // <--- Eta console e dekho ki ashe

        if (data.success) {
            document.getElementById("total-balance").innerText = `$${data.total_usd}`;
            
            const coinList = document.getElementById("coin-list");
            coinList.innerHTML = "";
            
            if(data.coins.length === 0){
                 coinList.innerHTML = "<div class='loading'>No assets found.</div>";
                 return;
            }

            data.coins.forEach(coin => {
                // ... baki code same thakbe
            });
        } else {
            document.getElementById("coin-list").innerHTML = "<div class='loading'>API Error: " + (data.error || "Unknown") + "</div>";
        }
    } catch (error) {
        console.error("Fetch Error:", error);
        document.getElementById("coin-list").innerHTML = "<div class='loading'>Network Error. Check Console.</div>";
    }
}