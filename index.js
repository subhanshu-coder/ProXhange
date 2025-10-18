// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAblQIcqTbYBuqHhWcIpLzTLAQ22EYT1fo",
    authDomain: "currency-converter-cascade.firebaseapp.com",
    projectId: "currency-converter-cascade",
    storageBucket: "currency-converter-cascade.appspot.com",
    messagingSenderId: "378823151951",
    appId: "1:378823151951:web:a97c27c7eca487e40b3aa2",
    measurementId: "G-DVNZPM77CS"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// Check user authentication state
auth.onAuthStateChanged((user) => {
    if (user) {
        document.getElementById("loginLink").style.display = "none";
        document.getElementById("userProfileContainer").style.display = "block";
        document.getElementById("userDisplayName").textContent = user.email;
    } else {
        document.getElementById("loginLink").style.display = "block";
        document.getElementById("userProfileContainer").style.display = "none";
    }
});

// Logout function
function logoutUser() {
    auth.signOut()
        .then(() => {
            alert("Logged out successfully!");
            window.location.href = "login.html";
        })
        .catch((error) => {
            console.error("Logout error:", error.message);
        });
}

// Populate currency dropdowns
function populateCurrencyDropdowns() {
    const currencies = [
        { code: "USD", name: "United States Dollar" },
        { code: "EUR", name: "Euro" },
        { code: "INR", name: "Indian Rupee" },
        { code: "GBP", name: "British Pound" },
        { code: "JPY", name: "Japanese Yen" },
        { code: "AUD", name: "Australian Dollar" },
        { code: "CAD", name: "Canadian Dollar" },
        { code: "CHF", name: "Swiss Franc" },
        { code: "CNY", name: "Chinese Yuan" },
        { code: "NZD", name: "New Zealand Dollar" },
    ];

    const fromDropdown = document.getElementById("fromCountry");
    const toDropdown = document.getElementById("toCountry");

    currencies.forEach((currency) => {
        const optionFrom = document.createElement("option");
        optionFrom.value = currency.code;
        optionFrom.textContent = `${currency.name} (${currency.code})`;
        fromDropdown.appendChild(optionFrom);

        const optionTo = document.createElement("option");
        optionTo.value = currency.code;
        optionTo.textContent = `${currency.name} (${currency.code})`;
        toDropdown.appendChild(optionTo);
    });
}

// Call the function to populate dropdowns on page load
document.addEventListener("DOMContentLoaded", populateCurrencyDropdowns);

// Currency conversion logic
async function convertCurrency() {
    const fromCurrency = document.getElementById("fromCountry").value;
    const toCurrency = document.getElementById("toCountry").value;
    const amount = parseFloat(document.getElementById("amount").value);

    if (!fromCurrency || !toCurrency || isNaN(amount)) {
        alert("Please fill in all fields.");
        return;
    }

    try {
        // Use your provided API URL
        const apiUrl = `https://v6.exchangerate-api.com/v6/844f9c48eb1e33e0e3a8ec4e/latest/${fromCurrency}`;
        const response = await fetch(apiUrl);
        const data = await response.json();

        if (data && data.conversion_rates[toCurrency]) {
            const rate = data.conversion_rates[toCurrency];
            const convertedAmount = (amount * rate).toFixed(2);

            // Display the result
            document.getElementById("result").textContent = 
                `${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;
            document.getElementById("exchange-rate").textContent = `Exchange Rate: ${rate.toFixed(4)}`;
            document.getElementById("last-updated").textContent = `Last Updated: ${data.time_last_update_utc}`;

            // Log the conversion to Firestore
            const user = firebase.auth().currentUser;
            if (user) {
                await db.collection("currencyConversions").add({
                    userId: user.uid,
                    fromCurrency,
                    toCurrency,
                    amount,
                    convertedAmount,
                    rate,
                    timestamp: firebase.firestore.FieldValue.serverTimestamp(),
                });
                console.log("Conversion logged successfully.");
            }
        } else {
            alert("Conversion rate not available.");
        }
    } catch (error) {
        console.error("Error during conversion:", error);
        alert("Failed to convert currency. Please try again.");
    }
}

// Add event listener for the Convert button
document.getElementById("convertButton").addEventListener("click", convertCurrency);