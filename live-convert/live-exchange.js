const API_KEY = '844f9c48eb1e33e0e3a8ec4e';
const BASE_URL = 'https://v6.exchangerate-api.com/v6';

let liveExchangeRates = {};
let selectedCurrencies = ['EUR', 'GBP', 'JPY', 'CAD', 'AUD'];
let baseCurrency = 'USD';
let isInverse = false;
let isEditing = false;

const currenciesData = {
    USD: { code: "USD", name: "US Dollar", flag: "us" },
    EUR: { code: "EUR", name: "Euro", flag: "eu" },
    GBP: { code: "GBP", name: "British Pound", flag: "gb" },
    JPY: { code: "JPY", name: "Japanese Yen", flag: "jp" },
    AUD: { code: "AUD", name: "Australian Dollar", flag: "au" },
    CAD: { code: "CAD", name: "Canadian Dollar", flag: "ca" },
    CHF: { code: "CHF", name: "Swiss Franc", flag: "ch" },
    CNY: { code: "CNY", name: "Chinese Yuan", flag: "cn" },
    SEK: { code: "SEK", name: "Swedish Krona", flag: "se" },
    NZD: { code: "NZD", name: "New Zealand Dollar", flag: "nz" },
    MXN: { code: "MXN", name: "Mexican Peso", flag: "mx" },
    SGD: { code: "SGD", name: "Singapore Dollar", flag: "sg" },
    HKD: { code: "HKD", name: "Hong Kong Dollar", flag: "hk" },
    NOK: { code: "NOK", name: "Norwegian Krone", flag: "no" },
    KRW: { code: "KRW", name: "South Korean Won", flag: "kr" },
    TRY: { code: "TRY", name: "Turkish Lira", flag: "tr" },
    INR: { code: "INR", name: "Indian Rupee", flag: "in" },
    RUB: { code: "RUB", name: "Russian Ruble", flag: "ru" },
    BRL: { code: "BRL", name: "Brazilian Real", flag: "br" },
    ZAR: { code: "ZAR", name: "South African Rand", flag: "za" },
    AED: { code: "AED", name: "UAE Dirham", flag: "ae" },
    SAR: { code: "SAR", name: "Saudi Riyal", flag: "sa" },
    QAR: { code: "QAR", name: "Qatari Riyal", flag: "qa" },
    PKR: { code: "PKR", name: "Pakistani Rupee", flag: "pk" },
    PHP: { code: "PHP", name: "Philippine Peso", flag: "ph" },
    PLN: { code: "PLN", name: "Polish Zloty", flag: "pl" },
    MYR: { code: "MYR", name: "Malaysian Ringgit", flag: "my" },
    IDR: { code: "IDR", name: "Indonesian Rupiah", flag: "id" },
    ILS: { code: "ILS", name: "Israeli Shekel", flag: "il" },
    HUF: { code: "HUF", name: "Hungarian Forint", flag: "hu" },
    DKK: { code: "DKK", name: "Danish Krone", flag: "dk" },
    CZK: { code: "CZK", name: "Czech Koruna", flag: "cz" },
    CLP: { code: "CLP", name: "Chilean Peso", flag: "cl" },
    THB: { code: "THB", name: "Thai Baht", flag: "th" },
    TWD: { code: "TWD", name: "Taiwan Dollar", flag: "tw" },
    VND: { code: "VND", name: "Vietnamese Dong", flag: "vn" },
    EGP: { code: "EGP", name: "Egyptian Pound", flag: "eg" },
    KWD: { code: "KWD", name: "Kuwaiti Dinar", flag: "kw" },
    CRC: { code: "CRC", name: "Costa Rican Colón", flag: "cr" },
    ARS: { code: "ARS", name: "Argentine Peso", flag: "ar" },
    COP: { code: "COP", name: "Colombian Peso", flag: "co" },
    HRK: { code: "HRK", name: "Croatian Kuna", flag: "hr" },
    ISK: { code: "ISK", name: "Icelandic Króna", flag: "is" },
    LKR: { code: "LKR", name: "Sri Lankan Rupee", flag: "lk" },
    LBP: { code: "LBP", name: "Lebanese Pound", flag: "lb" },
    JOD: { code: "JOD", name: "Jordanian Dinar", flag: "jo" },
    KES: { code: "KES", name: "Kenyan Shilling", flag: "ke" },
    MAD: { code: "MAD", name: "Moroccan Dirham", flag: "ma" },
    NGN: { code: "NGN", name: "Nigerian Naira", flag: "ng" },
    OMR: { code: "OMR", name: "Omani Rial", flag: "om" },
    PEN: { code: "PEN", name: "Peruvian Sol", flag: "pe" },
    RON: { code: "RON", name: "Romanian Leu", flag: "ro" },
    UAH: { code: "UAH", name: "Ukrainian Hryvnia", flag: "ua" },
    UYU: { code: "UYU", name: "Uruguayan Peso", flag: "uy" },
    VES: { code: "VES", name: "Venezuelan Bolívar", flag: "ve" },
    XAF: { code: "XAF", name: "Central African CFA Franc", flag: "cf" },
    XOF: { code: "XOF", name: "West African CFA Franc", flag: "ci" },
    XCD: { code: "XCD", name: "East Caribbean Dollar", flag: "gd" },
    XPF: { code: "XPF", name: "CFP Franc", flag: "pf" },
    ALL: { code: "ALL", name: "Albanian Lek", flag: "al" },
    AMD: { code: "AMD", name: "Armenian Dram", flag: "am" },
    AZN: { code: "AZN", name: "Azerbaijani Manat", flag: "az" },
    BDT: { code: "BDT", name: "Bangladeshi Taka", flag: "bd" },
    BGN: { code: "BGN", name: "Bulgarian Lev", flag: "bg" },
    BHD: { code: "BHD", name: "Bahraini Dinar", flag: "bh" },
    BIF: { code: "BIF", name: "Burundian Franc", flag: "bi" },
    BND: { code: "BND", name: "Brunei Dollar", flag: "bn" },
    BOB: { code: "BOB", name: "Bolivian Boliviano", flag: "bo" },
    BSD: { code: "BSD", name: "Bahamian Dollar", flag: "bs" },
    BTN: { code: "BTN", name: "Bhutanese Ngultrum", flag: "bt" },
    BWP: { code: "BWP", name: "Botswana Pula", flag: "bw" },
    BYN: { code: "BYN", name: "Belarusian Ruble", flag: "by" },
    BZD: { code: "BZD", name: "Belize Dollar", flag: "bz" },
    CDF: { code: "CDF", name: "Congolese Franc", flag: "cd" },
    DJF: { code: "DJF", name: "Djiboutian Franc", flag: "dj" },
    DOP: { code: "DOP", name: "Dominican Peso", flag: "do" },
    DZD: { code: "DZD", name: "Algerian Dinar", flag: "dz" },
    EGP: { code: "EGP", name: "Egyptian Pound", flag: "eg" },
    ERN: { code: "ERN", name: "Eritrean Nakfa", flag: "er" },
    ETB: { code: "ETB", name: "Ethiopian Birr", flag: "et" },
    FJD: { code: "FJD", name: "Fijian Dollar", flag: "fj" },
    GEL: { code: "GEL", name: "Georgian Lari", flag: "ge" },
    GHS: { code: "GHS", name: "Ghanaian Cedi", flag: "gh" },
    GIP: { code: "GIP", name: "Gibraltar Pound", flag: "gi" },
    GMD: { code: "GMD", name: "Gambian Dalasi", flag: "gm" },
    GNF: { code: "GNF", name: "Guinean Franc", flag: "gn" },
    GTQ: { code: "GTQ", name: "Guatemalan Quetzal", flag: "gt" },
    GYD: { code: "GYD", name: "Guyanese Dollar", flag: "gy" },
    HNL: { code: "HNL", name: "Honduran Lempira", flag: "hn" },
    HTG: { code: "HTG", name: "Haitian Gourde", flag: "ht" },
    IQD: { code: "IQD", name: "Iraqi Dinar", flag: "iq" },
    IRR: { code: "IRR", name: "Iranian Rial", flag: "ir" },
    JMD: { code: "JMD", name: "Jamaican Dollar", flag: "jm" },
    KHR: { code: "KHR", name: "Cambodian Riel", flag: "kh" },
    KGS: { code: "KGS", name: "Kyrgyzstani Som", flag: "kg" },
    KHR: { code: "KHR", name: "Cambodian Riel", flag: "kh" },
    KRW: { code: "KRW", name: "South Korean Won", flag: "kr" },
    KWD: { code: "KWD", name: "Kuwaiti Dinar", flag: "kw" },
    KYD: { code: "KYD", name: "Cayman Islands Dollar", flag: "ky" },
    KZT: { code: "KZT", name: "Kazakhstani Tenge", flag: "kz" },
    LAK: { code: "LAK", name: "Laotian Kip", flag: "la" },
    LKR: { code: "LKR", name: "Sri Lankan Rupee", flag: "lk" },
    LRD: { code: "LRD", name: "Liberian Dollar", flag: "lr" },
    LSL: { code: "LSL", name: "Lesotho Loti", flag: "ls" },
    LYD: { code: "LYD", name: "Libyan Dinar", flag: "ly" },
    MDL: { code: "MDL", name: "Moldovan Leu", flag: "md" },
    MGA: { code: "MGA", name: "Malagasy Ariary", flag: "mg" },
    MKD: { code: "MKD", name: "Macedonian Denar", flag: "mk" },
    MMK: { code: "MMK", name: "Myanmar Kyat", flag: "mm" },
    MNT: { code: "MNT", name: "Mongolian Tugrik", flag: "mn" },
    MOP: { code: "MOP", name: "Macanese Pataca", flag: "mo" },
    MRO: { code: "MRO", name: "Mauritanian Ouguiya", flag: "mr" },
    MUR: { code: "MUR", name: "Mauritian Rupee", flag: "mu" },
    MVR: { code: "MVR", name: "Maldivian Rufiyaa", flag: "mv" },
    MWK: { code: "MWK", name: "Malawian Kwacha", flag: "mw" },
    MZN: { code: "MZN", name: "Mozambican Metical", flag: "mz" },
    NAD: { code: "NAD", name: "Namibian Dollar", flag: "na" },
    NIO: { code: "NIO", name: "Nicaraguan Córdoba", flag: "ni" },
    NPR: { code: "NPR", name: "Nepalese Rupee", flag: "np" },
    OMR: { code: "OMR", name: "Omani Rial", flag: "om" },
    PAB: { code: "PAB", name: "Panamanian Balboa", flag: "pa" },
    PGK: { code: "PGK", name: "Papua New Guinean Kina", flag: "pg" },
    PYG: { code: "PYG", name: "Paraguayan Guarani", flag: "py" },
    RSD: { code: "RSD", name: "Serbian Dinar", flag: "rs" },
    RWF: { code: "RWF", name: "Rwandan Franc", flag: "rw" },
    SBD: { code: "SBD", name: "Solomon Islands Dollar", flag: "sb" },
    SCR: { code: "SCR", name: "Seychellois Rupee", flag: "sc" },
    SDG: { code: "SDG", name: "Sudanese Pound", flag: "sd" },
    SLL: { code: "SLL", name: "Sierra Leonean Leone", flag: "sl" },
    SOS: { code: "SOS", name: "Somali Shilling", flag: "so" },
    SRD: { code: "SRD", name: "Surinamese Dollar", flag: "sr" },
    STD: { code: "STD", name: "São Tomé and Príncipe Dobra", flag: "st" },
    SZL: { code: "SZL", name: "Swazi Lilangeni", flag: "sz" },
    TJS: { code: "TJS", name: "Tajikistani Somoni", flag: "tj" },
    TMT: { code: "TMT", name: "Turkmenistani Manat", flag: "tm" },
    TND: { code: "TND", name: "Tunisian Dinar", flag: "tn" },
    TOP: { code: "TOP", name: "Tongan Paʻanga", flag: "to" },
    TZS: { code: "TZS", name: "Tanzanian Shilling", flag: "tz" },
    UGX: { code: "UGX", name: "Ugandan Shilling", flag: "ug" },
    UZS: { code: "UZS", name: "Uzbekistan Som", flag: "uz" },
    VUV: { code: "VUV", name: "Vanuatu Vatu", flag: "vu" },
    WST: { code: "WST", name: "Samoan Tala", flag: "ws" },
    XAF: { code: "XAF", name: "Central African CFA Franc", flag: "cf" },
    XCD: { code: "XCD", name: "East Caribbean Dollar", flag: "gd" },
    XOF: { code: "XOF", name: "West African CFA Franc", flag: "ci" },
    XPF: { code: "XPF", name: "CFP Franc", flag: "pf" },
    YER: { code: "YER", name: "Yemeni Rial", flag: "ye" },
    ZMW: { code: "ZMW", name: "Zambian Kwacha", flag: "zm" },
    ZWL: { code: "ZWL", name: "Zimbabwean Dollar", flag: "zw" }

    // Add more currencies here (190+ countries)
    // You can find a full list of currency codes and countries online
    // and add them to this object
};

async function fetchExchangeRates() {
    try {
        const response = await fetch(`${BASE_URL}/${API_KEY}/latest/${baseCurrency}`);
        const data = await response.json();
        liveExchangeRates = data.conversion_rates;
        updateCurrencyList();
        updateLastUpdated();
    } catch (error) {
        console.error('Error fetching exchange rates:', error);
    }
}

function updateCurrencyList() {
    const currencyList = document.getElementById('currencyList');
    currencyList.innerHTML = '';
    currencyList.className = isEditing ? 'divide-y editing' : 'divide-y';

    const amount = 1; // Fixed amount for base currency

    [baseCurrency, ...selectedCurrencies].forEach((code, index) => {
        const currency = currenciesData[code];
        const rate = code === baseCurrency ? 1 : liveExchangeRates[code];
        const calculatedAmount = isInverse ? amount / rate : amount * rate;

        const row = document.createElement('div');
        row.className = `currency-row flex items-center justify-between p-4 ${index === 0 ? 'bg-[#0A1929] text-white' : ''}`;
        row.innerHTML = `
            <div class="flex items-center gap-3">
                <img src="https://flagcdn.com/w40/${currency.flag}.png" alt="${currency.name}" class="w-6 h-6 rounded-full object-cover">
                <span class="font-medium">${currency.name}</span>
            </div>
            <div class="flex items-center gap-8">
                <span class="w-24 text-right font-medium">${calculatedAmount.toFixed(4)}</span>
                <span class="w-24 text-right">
                    <span class="text-red-500 text-sm">
                        ${(Math.random() * 2 - 1).toFixed(3)}%
                    </span>
                </span>
                <div class="w-24">
                    ${renderSparkline()}
                </div>
                <button class="chart-btn bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                    Chart
                </button>
                ${index !== 0 ? `
                    <button class="remove-currency text-red-500 hover:text-red-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
                        </svg>
                    </button>
                ` : ''}
            </div>
        `;

        if (index === 0) {
            row.querySelector('img').addEventListener('click', () => showCurrencyModal(true));
        } else {
            const removeBtn = row.querySelector('.remove-currency');
            removeBtn.addEventListener('click', () => removeCurrency(code));
        }

        const chartBtn = row.querySelector('.chart-btn');
        chartBtn.addEventListener('click', () => showChartModal(code));

        currencyList.appendChild(row);
    });
}

function renderSparkline() {
    const width = 100;
    const height = 20;
    const points = Array.from({length: 7}, () => Math.random() * height);
    const pathData = points.map((p, i) => `${(i / 6) * width},${height - p}`).join(' ');

    return `
        <svg width="${width}" height="${height}" class="stroke-red-500" style="stroke-width: 1.5">
            <polyline points="${pathData}" fill="none" />
        </svg>
    `;
}

function showCurrencyModal(isBaseCurrency = false) {
    const modal = document.getElementById('currencyModal');
    modal.style.display = 'flex';
    populateCurrencyGrid(isBaseCurrency);
}

function populateCurrencyGrid(isBaseCurrency) {
    const grid = document.getElementById('currencyGrid');
    grid.innerHTML = '';

    Object.entries(currenciesData).forEach(([code, currency]) => {
        if (isBaseCurrency || !selectedCurrencies.includes(code)) {
            const item = document.createElement('div');
            item.className = 'currency-option flex items-center gap-2 p-2';
            item.innerHTML = `
                <img src="https://flagcdn.com/w40/${currency.flag}.png" alt="${currency.name}" class="w-6 h-6 rounded-full object-cover">
                <span>${currency.code} - ${currency.name}</span>
            `;
            item.addEventListener('click', () => {
                if (isBaseCurrency) {
                    baseCurrency = code;
                } else {
                    selectedCurrencies.push(code);
                }
                fetchExchangeRates();
                document.getElementById('currencyModal').style.display = 'none';
            });
            grid.appendChild(item);
        }
    });
}

function removeCurrency(code) {
    selectedCurrencies = selectedCurrencies.filter(c => c !== code);
    updateCurrencyList();
}

function updateLastUpdated() {
    const now = new Date();
    document.getElementById('lastUpdated').textContent = now.toUTCString();
}

function startUpdateCountdown() {
    let countdown = 60;
    const countdownElement = document.getElementById('updateCountdown');
    
    const updateTimer = setInterval(() => {
        countdown--;
        countdownElement.textContent = countdown;

        if (countdown <= 0) {
            clearInterval(updateTimer);
            fetchExchangeRates();
            startUpdateCountdown();
        }
    }, 1000);
}

const historicalRatesCache = {};

function generateHistoricalRates(fromCurrency, toCurrency) {
    const cacheKey = `${fromCurrency}_${toCurrency}`;
    
    if (historicalRatesCache[cacheKey]) {
        return historicalRatesCache[cacheKey];
    }
    
    // Ensure we have the latest exchange rates before generating
    if (!liveExchangeRates || Object.keys(liveExchangeRates).length === 0) {
        console.warn('Exchange rates not loaded yet');
        return Array(24).fill(1);
    }
    
    const baseRate = liveExchangeRates[toCurrency] || 1;
    const volatility = Math.random() * 0.02 + 0.01; // 1-3% volatility
    
    const rates = Array.from({length: 24}, (_, i) => {
        const trend = Math.sin(i / 4) * volatility;
        const rateVariation = baseRate * (1 + trend);
        return Number(rateVariation.toFixed(4));
    });
    
    historicalRatesCache[cacheKey] = rates;
    
    return rates;
}

// Global chart management
let exchangeRateChart = null;

function destroyExistingChart() {
    try {
        if (exchangeRateChart && typeof exchangeRateChart.destroy === 'function') {
            exchangeRateChart.destroy();
        }
    } catch (error) {
        console.warn('Error destroying previous chart:', error);
    }
    exchangeRateChart = null;
}

function renderChart(currencyCode) {
    // Destroy any existing chart
    destroyExistingChart();
    
    // Validate inputs
    if (!baseCurrency || !currencyCode) {
        console.error('Invalid currency selection');
        return;
    }
    
    const canvas = document.getElementById('exchangeRateChart');
    
    // Ensure the canvas is clear
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Generate labels for last 24 hours
    const labels = Array.from({length: 24}, (_, i) => `${23-i}h ago`);
    
    // Generate historical rates for the specific currency pair
    const data = generateHistoricalRates(baseCurrency, currencyCode);
    
    // Create new chart with enhanced configuration
    exchangeRateChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: `${baseCurrency}/${currencyCode} Exchange Rate`,
                data: data,
                borderColor: 'rgb(75, 192, 192)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderWidth: 2,
                tension: 0.4,
                pointRadius: 4,
                pointBackgroundColor: 'rgb(75, 192, 192)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: false,
                    title: {
                        display: true,
                        text: `Exchange Rate (1 ${baseCurrency} = x ${currencyCode})`
                    }
                }
            },
            plugins: {
                title: {
                    display: true,
                    text: `Historical Exchange Rate: ${baseCurrency} to ${currencyCode}`
                }
            }
        }
    });
}

function showChartModal(currencyCode) {
    const modal = document.getElementById('chartModal');
    modal.style.display = 'flex';
    
    // Set modal title
    const modalTitle = modal.querySelector('h2');
    modalTitle.textContent = `24h Chart: ${baseCurrency} to ${currencyCode}`;
    
    // Slight delay to ensure modal is visible before rendering
    setTimeout(() => {
        renderChart(currencyCode);
    }, 50);
}

document.addEventListener('DOMContentLoaded', () => {
    fetchExchangeRates();
    startUpdateCountdown();

    document.getElementById('inverseToggle').addEventListener('change', (e) => {
        isInverse = e.target.checked;
        updateCurrencyList();
    });

    document.getElementById('addCurrencyBtn').addEventListener('click', () => showCurrencyModal());

    document.getElementById('editCurrenciesBtn').addEventListener('click', () => {
        isEditing = !isEditing;
        updateCurrencyList();
    });

    document.getElementById('closeCurrencyModal').addEventListener('click', () => {
        document.getElementById('currencyModal').style.display = 'none';
    });

    document.getElementById('closeChartModal').addEventListener('click', () => {
        destroyExistingChart();
        document.getElementById('chartModal').style.display = 'none';
    });

    document.getElementById('currencySearch').addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        document.querySelectorAll('.currency-option').forEach(option => {
            const text = option.textContent.toLowerCase();
            option.style.display = text.includes(searchTerm) ? 'flex' : 'none';
        });
    });
});