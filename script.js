const API_URL = "https://v6.exchangerate-api.com/v6/1611918b58080e457aaeb194/latest/USD";
let exchangeRates = {};

const countryToCurrency = {
    "Afghanistan": "AFN", "Albania": "ALL", "Algeria": "DZD", "Andorra": "EUR", "Angola": "AOA",
    "Argentina": "ARS", "Armenia": "AMD", "Australia": "AUD", "Austria": "EUR", "Azerbaijan": "AZN",
    "Bahamas": "BSD", "Bahrain": "BHD", "Bangladesh": "BDT", "Barbados": "BBD", "Belarus": "BYN",
    "Belgium": "EUR", "Belize": "BZD", "Bhutan": "BTN", "Bolivia": "BOB",
    "Bosnia and Herzegovina": "BAM", "Botswana": "BWP", "Brazil": "BRL", "Brunei": "BND", "Bulgaria": "BGN",
     "Burundi": "BIF", "Cabo Verde": "CVE", "Cambodia": "KHR",
    "Canada": "CAD", "Central African Republic": "CFA", "Chad": "CDF", "Chile": "CLP", "China": "CNY",
    "Colombia": "COP", "Comoros": "KMF", "Congo (Congo-Brazzaville)": "CDF", "Congo (Democratic Republic)": "CDF", "Costa Rica": "CRC",
    "Croatia": "HRK", "Cuba": "CUP", "Cyprus": "CYP", "Czech Republic": "CZK", "Denmark": "DKK",
    "Djibouti": "DJF", "Dominica": "DOP", "Dominican Republic": "DOP", "Ecuador": "USD", "Egypt": "EGP",
    "Equatorial Guinea": "GNF", "Eritrea": "ERN", "Estonia": "EEK", "Eswatini": "SZL",  "Ethiopia": "ETB", "Fiji": "FJD", "Finland": "EUR", "France": "EUR", "Gabon": "CDF",
    "Gambia": "GMD", "Georgia": "GEL", "Germany": "EUR", "Ghana": "GHS", "Greece": "EUR",
    "Grenada": "GRD", "Guatemala": "GTQ", "Guinea-Bissau": "GNF", "Guyana": "GYD",
    "Haiti": "HTG", "Honduras": "HNL", "Hungary": "HUF", "Iceland": "ISK", "India": "INR",
    "Indonesia": "IDR", "Iran": "IRR", "Iraq": "IQD", "Ireland": "EUR", "Israel": "ILS",
    "Italy": "EUR", "Jamaica": "JMD", "Japan": "JPY", "Jordan": "JOD", "Kazakhstan": "KZT",
    "Kenya": "KES", "Kiribati": "AUD", "Korea (North)": "KPW", "Korea (South)": "KRW", "Kuwait": "KWD",
    "Kyrgyzstan": "KGS", "Laos": "LAK", "Lebanon": "LBP", "Lesotho": "LSL",
    "Liberia": "LRD", "Libya": "LYD", "Liechtenstein": "CHF", "Luxembourg": "EUR",
    "Madagascar": "MGA", "Malawi": "MWK", "Malaysia": "MYR", "Maldives": "MVR", "Mali": "CFA",
    "Marshall Islands": "USD", "Mauritania": "MRU", "Mauritius": "MUR", "Mexico": "MXN",
    "Micronesia": "USD", "Moldova": "MDL", "Monaco": "EUR", "Mongolia": "MNT", "Montenegro": "EUR",
    "Morocco": "MAD", "Mozambique": "MZN", "Myanmar": "MMK", "Namibia": "NAD", "Nauru": "AUD",
    "Nepal": "NPR", "Netherlands": "EUR", "New Zealand": "NZD", "Nicaragua": "NIO", "Niger": "CDF",
    "Nigeria": "NGN", "North Macedonia": "MKD", "Norway": "NOK", "Oman": "OMR", "Pakistan": "PKR",
    "Palau": "USD", "Panama": "PAB", "Papua New Guinea": "PGK", "Paraguay": "PYG", "Peru": "PEN",
    "Philippines": "PHP", "Poland": "PLN",  "Qatar": "QAR", "Romania": "RON",
    "Russia": "RUB", "Rwanda": "RWF", "Saint Kitts and Nevis": "SKN", "Saint Lucia": "SLE", "Saint Vincent and the Grenadines": "SVC",
    "Samoa": "WST", "San Marino": "SMD", "Sao Tome and Principe": "STN", "Saudi Arabia": "SAR", 
    "Serbia": "RSD", "Seychelles": "SCR", "Sierra Leone": "SLL", "Singapore": "SGD", 
     "Solomon Islands": "SBD", "Somalia": "SOS", "South Africa": "ZAR", "South Sudan": "SSP",
    "Spain": "EUR", "Sri Lanka": "LKR", "Sudan": "SDG", "Suriname": "SRD", "Sweden": "SEK",
    "Switzerland": "CHF", "Syria": "SYP", "Taiwan": "TWD", "Tajikistan": "TJS", "Tanzania": "TZS",
    "Thailand": "THB", "Timor-Leste": "USD", "Togo": "GNF", "Tonga": "TOP", "Trinidad and Tobago": "TTD",
    "Tunisia": "TND", "Turkey": "TRY", "Turkmenistan": "TMT", "Tuvalu": "AUD", "Uganda": "UGX",
    "Ukraine": "UAH", "United Arab Emirates": "AED", "United Kingdom": "GBP", "United States": "USD", "Uruguay": "UYU",
    "Uzbekistan": "UZS", "Vanuatu": "VUV", "Vatican City": "EUR", "Venezuela": "VES", "Vietnam": "VND",
    "Yemen": "YER", "Zambia": "ZMW", "Zimbabwe": "ZWL"
};
const countryFlags = {};
Object.keys(countryToCurrency).forEach(country => {
    countryFlags[country] = `flags/${country.toLowerCase().replace(/\s+/g, '-')}.png`;
});
function searchCurrency() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const currencyCode = countryToCurrency[input];

    if (currencyCode) {
        fetchExchangeRateFor(currencyCode);
    }
}

async function fetchExchangeRateFor(currency) {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
        const data = await response.json();

        if (data.result !== "success") throw new Error("API response failed");

        displayExchangeRate(currency, data.conversion_rates);
    } catch (error) {
        console.error("Error fetching exchange rates:", error.message);
    }
}

function displayExchangeRate(currency, rates) {
    const rate = rates[currency];
    if (!rate) {
        alert("Exchange rate not found!");
        return;
    }
    // Add any additional code for displaying the exchange rate here
}

  

document.addEventListener("DOMContentLoaded", () => {
    fetchExchangeRates();
    initializeThemeToggle();
    populateCountryDropdowns();
    setupCountrySelection();
    setupReverseButton();
});

// Fetch exchange rates from the API
async function fetchExchangeRates() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

        const data = await response.json();
        if (data.result !== "success") throw new Error("API response failed");

        exchangeRates = data.conversion_rates;
        console.log("Exchange Rates Loaded:", exchangeRates);
    } catch (error) {
        console.error("Error fetching exchange rates:", error.message);
        alert("Unable to fetch exchange rates. Check your internet connection or try again later.");
    }
}


// Initialize Theme Toggle
function initializeThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.body.classList.add(savedTheme);
        themeToggle.checked = savedTheme === 'dark-theme';
    }

    themeToggle.addEventListener('change', () => {
        const theme = themeToggle.checked ? 'dark-theme' : 'light-theme';
        document.body.classList.toggle('dark-theme', themeToggle.checked);
        document.body.classList.toggle('light-theme', !themeToggle.checked);
        localStorage.setItem('theme', theme);
    });
}

// JavaScript for toggling the navigation menu
document.addEventListener("DOMContentLoaded", function () {
    let menu = document.getElementById("hamburgerMenu");
    let navLinks = document.getElementById("navLinks");

    menu.addEventListener("click", function () {
        if (navLinks.style.display === "none" || navLinks.style.display === "") {
            navLinks.style.display = "flex";
        } else {
            navLinks.style.display = "none";
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const subtitle = document.querySelector(".subtitle");

    subtitle.addEventListener("click", function () {
        // ✅ Change full-screen background
        document.body.classList.toggle("clicked-bg");

        // ✅ Create a new subtitle (if not already added)
        if (!document.querySelector(".new-subtitle")) {
            const newSubtitle = document.createElement("p");
            newSubtitle.classList.add("new-subtitle");
            newSubtitle.innerText = "Experience seamless, real-time currency conversion with ease!";
            
            // Insert it below the existing subtitle
            subtitle.parentNode.insertBefore(newSubtitle, subtitle.nextSibling);

            // Make it visible with a slight delay
            setTimeout(() => {
                newSubtitle.style.display = "block";
                newSubtitle.style.opacity = "1";
            }, 100);
        }
    });
});



// Populate country dropdowns dynamically
function populateCountryDropdowns() {
    const fromCountry = document.getElementById("fromCountry");
    const toCountry = document.getElementById("toCountry");

    document.getElementById("fromCountry").dispatchEvent(new Event("change"));
document.getElementById("toCountry").dispatchEvent(new Event("change"));

    Object.keys(countryToCurrency).forEach(country => {
        const option = document.createElement("option");
        option.value = country;
        option.textContent = country;
        option.setAttribute("data-flag", countryFlags[country]);

        fromCountry.appendChild(option.cloneNode(true));
        toCountry.appendChild(option);
    });

    fromCountry.value = "United States";
    toCountry.value = "India";
}

// Update flag when country selection changes
function setupCountrySelection() {
    document.querySelectorAll(".country-selector select").forEach(select => {
        select.addEventListener("change", function () {
            const selectedCountry = this.value;
            const flagImg = this.closest(".country-selector").querySelector("img");

            console.log("Selected Country:", selectedCountry);
            console.log("Flag Path:", countryFlags[selectedCountry]);

            if (countryFlags[selectedCountry]) {
                flagImg.src = countryFlags[selectedCountry];
            } else {
                console.error("Flag not found for:", selectedCountry);
                flagImg.src = "flags/default.png";  // Fallback flag
            }
        });
    });
}

// Reverse button functionality
function setupReverseButton() {
    const reverseButton = document.getElementById('reverseButton');
    reverseButton.addEventListener('click', () => {
        const fromSelect = document.getElementById('fromCountry');
        const toSelect = document.getElementById('toCountry');
    
        // Swap selected values
        [fromSelect.value, toSelect.value] = [toSelect.value, fromSelect.value];
    
        // Trigger flag update
        fromSelect.dispatchEvent(new Event("change"));
        toSelect.dispatchEvent(new Event("change"));
    
        // Recalculate conversion
        convertCurrency();
    });
}    

// Currency Conversion Function
function convertCurrency() {
    const fromCountry = document.getElementById("fromCountry").value;
    const toCountry = document.getElementById("toCountry").value;
    const amount = parseFloat(document.getElementById("amount").value);

    if (!amount || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    const fromCurrency = countryToCurrency[fromCountry];
    const toCurrency = countryToCurrency[toCountry];

    if (!exchangeRates[fromCurrency] || !exchangeRates[toCurrency]) {
        alert("Exchange rate unavailable for selected countries.");
        return;
    }

    const exchangeRate = (exchangeRates[toCurrency] / exchangeRates[fromCurrency]).toFixed(4);
    const convertedAmount = (amount * exchangeRate).toFixed(2);

    document.getElementById("result").textContent = 
        `${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;
    document.getElementById("exchange-rate").textContent = 
        `1 ${fromCurrency} = ${exchangeRate} ${toCurrency}`;
    document.getElementById("last-updated").textContent = 
        `Last Updated: ${new Date().toLocaleString()}`;
}