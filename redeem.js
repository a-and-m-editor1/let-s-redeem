const nicknames = [
    "MZW2016CMA",
    "BBI2027",
    "ASR2008ZU9p",
    "MKlO1qw7zWmAmAm1Wyz",
    "ZoBe2I",
    "ASRMZW20262008XcAmNoST",
    "MO0y6zT1w"
];

// Helper function to create a unique random code each time
function makeRandomCode() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let randomPart = "";
    for (let i = 0; i < 6; i++) {
        randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return "REDEEMED: REWARD-" + randomPart;
}

// Generates a random nickname code from your list
function generateNickname() {
    let random = Math.floor(Math.random() * nicknames.length);
    document.getElementById("codes").innerText = nicknames[random];
}

// Handles typing a code from the top list to get a NEW random reward code
function generateServer() {
    const inputField = document.getElementById("serverInput");
    const outputElement = document.getElementById("server");

    if (!inputField || !outputElement) return;

    const userValue = inputField.value.trim();

    if (!userValue) {
        outputElement.innerText = "Please enter a code!";
        outputElement.style.color = "orange";
        return;
    }

    // Check if what they typed exists in our nicknames array (case-insensitive)
    const isValidCode = nicknames.some(
        code => code.toLowerCase() === userValue.toLowerCase()
    );

    if (isValidCode) {
        // Generates a fresh random code after 'REDEEMED:'!
        outputElement.innerText = makeRandomCode();
        outputElement.style.color = "#4CAF50"; // Green for success
    } else {
        outputElement.innerText = "404, This Redeem Code IS Not Found";
        outputElement.style.color = "#f44336"; // Red for error
    }
}