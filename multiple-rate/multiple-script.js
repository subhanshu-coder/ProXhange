const API_URL = "https://v6.exchangerate-api.com/v6/844f9c48eb1e33e0e3a8ec4e/latest/USD";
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

    // Log conversion to Firebase if user is signed in
    const user = firebase.auth && firebase.auth().currentUser;
    if (user) {
        try {
            logConversion(user.uid, fromCurrency, toCurrency, amount, convertedAmount);
        } catch (error) {
            console.error("Error logging conversion:", error);
        }
    }
}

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

// page-third , page-3 //
// /page third page-3/
document.addEventListener('DOMContentLoaded', () => {
    const sourceCountrySelect = document.getElementById('sourceCountry');
    const targetCountrySelect = document.getElementById('targetCountry');
    const convertButton = document.getElementById('convertButton');
    const sourceToTargetContainer = document.getElementById('sourceToTargetContainer');
    const targetToSourceContainer = document.getElementById('targetToSourceContainer');
    const conversionDirectionSource = document.getElementById('conversionDirectionSource');
    const conversionDirectionTarget = document.getElementById('conversionDirectionTarget');

    // Comprehensive list of 190+ countries with their currency codes
    const countryCurrencies = [
        { code: 'USD', name: 'United States Dollar' },
        { code: 'EUR', name: 'Euro' },
        { code: 'JPY', name: 'Japanese Yen' },
        { code: 'GBP', name: 'British Pound Sterling' },
        { code: 'AUD', name: 'Australian Dollar' },
        { code: 'CAD', name: 'Canadian Dollar' },
        { code: 'CHF', name: 'Swiss Franc' },
        { code: 'CNY', name: 'Chinese Yuan' },
        { code: 'INR', name: 'Indian Rupee' },
        { code: 'BRL', name: 'Brazilian Real' },
        { code: 'RUB', name: 'Russian Ruble' },
        { code: 'KRW', name: 'South Korean Won' },
        { code: 'SGD', name: 'Singapore Dollar' },
        { code: 'MXN', name: 'Mexican Peso' },
        { code: 'HKD', name: 'Hong Kong Dollar' },
        { code: 'ZAR', name: 'South African Rand' },
        { code: 'TRY', name: 'Turkish Lira' },
        { code: 'SAR', name: 'Saudi Riyal' },
        { code: 'AED', name: 'United Arab Emirates Dirham' },
        { code: 'NOK', name: 'Norwegian Krone' },
        { code: 'SEK', name: 'Swedish Krona' },
        { code: 'DKK', name: 'Danish Krone' },
        { code: 'PLN', name: 'Polish Zloty' },
        { code: 'THB', name: 'Thai Baht' },
        { code: 'IDR', name: 'Indonesian Rupiah' },
        { code: 'MYR', name: 'Malaysian Ringgit' },
        { code: 'PHP', name: 'Philippine Peso' },
        { code: 'VND', name: 'Vietnamese Dong' },
        { code: 'EGP', name: 'Egyptian Pound' },
        { code: 'ILS', name: 'Israeli Shekel' },
        { code: 'QAR', name: 'Qatari Riyal' },
        { code: 'KWD', name: 'Kuwaiti Dinar' },
        { code: 'BHD', name: 'Bahraini Dinar' },
        { code: 'CLP', name: 'Chilean Peso' },
        { code: 'COP', name: 'Colombian Peso' },
        { code: 'PEN', name: 'Peruvian Sol' },
        { code: 'ARS', name: 'Argentine Peso' },
        { code: 'CRC', name: 'Costa Rican Colón' },
        { code: 'HUF', name: 'Hungarian Forint' },
        { code: 'CZK', name: 'Czech Koruna' },
        { code: 'RON', name: 'Romanian Leu' },
        { code: 'UAH', name: 'Ukrainian Hryvnia' },
        { code: 'MAD', name: 'Moroccan Dirham' },
        { code: 'NGN', name: 'Nigerian Naira' },
        { code: 'KES', name: 'Kenyan Shilling' },
        { code: 'GHS', name: 'Ghanaian Cedi' },
        { code: 'UGX', name: 'Ugandan Shilling' },
        { code: 'RWF', name: 'Rwandan Franc' },
        { code: 'BWP', name: 'Botswana Pula' },
        { code: 'MUR', name: 'Mauritian Rupee' },
        { code: 'NAD', name: 'Namibian Dollar' },
        { code: 'ZMW', name: 'Zambian Kwacha' },
        { code: 'AOA', name: 'Angolan Kwanza' },
        { code: 'GNF', name: 'Guinean Franc' },
        { code: 'TND', name: 'Tunisian Dinar' },
        { code: 'LYD', name: 'Libyan Dinar' },
        { code: 'DZD', name: 'Algerian Dinar' },
        { code: 'SYP', name: 'Syrian Pound' },
        { code: 'JOD', name: 'Jordanian Dinar' },
        { code: 'LBP', name: 'Lebanese Pound' },
        { code: 'IRR', name: 'Iranian Rial' },
        { code: 'IQD', name: 'Iraqi Dinar' },
        { code: 'KZT', name: 'Kazakhstani Tenge' },
        { code: 'UZS', name: 'Uzbekistan Som' },
        { code: 'KGS', name: 'Kyrgyzstan Som' },
        { code: 'TJS', name: 'Tajikistani Somoni' },
        { code: 'TMT', name: 'Turkmenistan Manat' },
        { code: 'AZN', name: 'Azerbaijani Manat' },
        { code: 'GEL', name: 'Georgian Lari' },
        { code: 'AMD', name: 'Armenian Dram' },
        { code: 'MDL', name: 'Moldovan Leu' },
        { code: 'RON', name: 'Romanian Leu' },
        { code: 'BGN', name: 'Bulgarian Lev' },
        { code: 'RSD', name: 'Serbian Dinar' },
        { code: 'HRK', name: 'Croatian Kuna' },
        { code: 'BAM', name: 'Bosnia-Herzegovina Convertible Mark' },
        { code: 'MKD', name: 'Macedonian Denar' },
        { code: 'ALL', name: 'Albanian Lek' },
        { code: 'MNT', name: 'Mongolian Tugrik' },
        { code: 'NPR', name: 'Nepalese Rupee' },
        { code: 'LKR', name: 'Sri Lankan Rupee' },
        { code: 'MVR', name: 'Maldivian Rufiyaa' },
        { code: 'BTN', name: 'Bhutanese Ngultrum' },
        { code: 'BDT', name: 'Bangladeshi Taka' },
        { code: 'PKR', name: 'Pakistani Rupee' },
        { code: 'AFN', name: 'Afghan Afghani' },
        { code: 'TJS', name: 'Tajikistani Somoni' },
        { code: 'MMK', name: 'Myanmar Kyat' },
        { code: 'KHR', name: 'Cambodian Riel' },
        { code: 'LAK', name: 'Laotian Kip' },
        { code: 'CLP', name: 'Chilean Peso' },
        { code: 'PYG', name: 'Paraguayan Guarani' },
        { code: 'UYU', name: 'Uruguayan Peso' },
        { code: 'BOB', name: 'Bolivian Boliviano' },
        { code: 'GTQ', name: 'Guatemalan Quetzal' },
        { code: 'HNL', name: 'Honduran Lempira' },
        { code: 'NIO', name: 'Nicaraguan Córdoba' },
        { code: 'PAB', name: 'Panamanian Balboa' },
        { code: 'DOP', name: 'Dominican Peso' },
        { code: 'TTD', name: 'Trinidad and Tobago Dollar' },
        { code: 'JMD', name: 'Jamaican Dollar' },
        { code: 'BBD', name: 'Barbadian Dollar' },
        { code: 'XCD', name: 'East Caribbean Dollar' },
        { code: 'FJD', name: 'Fijian Dollar' },
        { code: 'SBD', name: 'Solomon Islands Dollar' },
        { code: 'TOP', name: 'Tongan Paanga' },
        { code: 'WST', name: 'Samoan Tala' },
        { code: 'KPW', name: 'North Korean Won' },
        { code: 'CUP', name: 'Cuban Peso' },
        { code: 'SRD', name: 'Surinamese Dollar' },
        { code: 'GYD', name: 'Guyanese Dollar' }
        // You can continue adding more countries if needed
    ];
    
        // Sorting countries alphabetically by name
        countryCurrencies.sort((a, b) => a.name.localeCompare(b.name));
    
        // Populate country dropdowns
        function populateCountryDropdowns() {
            countryCurrencies.forEach(country => {
                const sourceOption = new Option(
                    `${country.name} (${country.code})`,
                    country.code
                );
                const targetOption = sourceOption.cloneNode(true);
    
                sourceCountrySelect.add(sourceOption);
                targetCountrySelect.add(targetOption);
            });
    
            // Set default selections
            sourceCountrySelect.value = 'USD';
            targetCountrySelect.value = 'INR';
        }
    
        // Conversion function
        async function convertCurrency() {
            const sourceCountry = sourceCountrySelect.value;
            const targetCountry = targetCountrySelect.value;
            
            // Predefined conversion amounts
            const amounts = [1, 5, 10, 25, 50, 100, 500, 1000, 5000, 10000];
            
            // API URL
            const apiUrl = "https://v6.exchangerate-api.com/v6/844f9c48eb1e33e0e3a8ec4e/latest/USD";
            
            try {
                // Fetch latest exchange rates
                const response = await fetch(apiUrl);
                const data = await response.json();
                const rates = data.conversion_rates;
            
                // Clear previous results
                sourceToTargetContainer.innerHTML = '';
                targetToSourceContainer.innerHTML = '';
            
                // Set conversion direction labels
                conversionDirectionSource.textContent = sourceCountry + " to " + targetCountry + " Conversion";
                conversionDirectionTarget.textContent = targetCountry + " to " + sourceCountry + " Conversion";
            
                // Source to Target Conversion
                amounts.forEach((amount, index) => {
                    // Convert source to USD, then USD to target
                    const sourceToUsdRate = 1 / rates[sourceCountry];
                    const usdToTargetRate = rates[targetCountry];
                    const convertedAmount = amount * sourceToUsdRate * usdToTargetRate;
                    
                    const sourceToTargetItem = document.createElement('div');
                    sourceToTargetItem.classList.add('conversion-item');
                    sourceToTargetItem.style.animationDelay = `${index * 0.1}s`;
                    sourceToTargetItem.innerHTML = `
                        <strong>${amount} ${sourceCountry}</strong>
                        <br>
                        = ${convertedAmount.toFixed(2)} ${targetCountry}
                    `;
                    
                    sourceToTargetContainer.appendChild(sourceToTargetItem);
                });
            
                // Target to Source Conversion
                amounts.forEach((amount, index) => {
                    // Convert target to USD, then USD to source
                    const targetToUsdRate = 1 / rates[targetCountry];
                    const usdToSourceRate = rates[sourceCountry];
                    const convertedAmount = amount * targetToUsdRate * usdToSourceRate;
                    
                    const targetToSourceItem = document.createElement('div');
                    targetToSourceItem.classList.add('conversion-item');
                    targetToSourceItem.style.animationDelay = `${index * 0.1}s`;
                    targetToSourceItem.innerHTML = `
                        <strong>${amount} ${targetCountry}</strong>
                        <br>
                        = ${convertedAmount.toFixed(2)} ${sourceCountry}
                    `;
                    
                    targetToSourceContainer.appendChild(targetToSourceItem);
                });
            
            } catch (error) {
                console.error('Conversion failed:', error);
                alert('Failed to fetch exchange rates. Please try again.');
            }
        }
        // Event Listeners
        convertButton.addEventListener('click', convertCurrency);
    
        // Initialize
        populateCountryDropdowns();
    });