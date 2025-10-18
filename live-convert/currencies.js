const currenciesDB = {
    USD: {
        name: "US Dollar",
        symbol: "$",
        flag: "us",
        region: "North America"
    },
    EUR: {
        name: "Euro",
        symbol: "€",
        flag: "eu",
        region: "Europe"
    },
    GBP: {
        name: "British Pound",
        symbol: "£",
        flag: "gb",
        region: "Europe"
    },
    // Add 150+ currencies here
    JPY: {
        name: "Japanese Yen",
        symbol: "¥",
        flag: "jp",
        region: "Asia"
    },
    AUD: {
        name: "Australian Dollar",
        symbol: "A$",
        flag: "au",
        region: "Oceania"
    },
    CAD: {
        name: "Canadian Dollar",
        symbol: "C$",
        flag: "ca",
        region: "North America"
    },
    CHF: {
        name: "Swiss Franc",
        symbol: "Fr",
        flag: "ch",
        region: "Europe"
    },
    CNY: {
        name: "Chinese Yuan",
        symbol: "¥",
        flag: "cn",
        region: "Asia"
    },
    INR: {
        name: "Indian Rupee",
        symbol: "₹",
        flag: "in",
        region: "Asia"
    },
    // ... Add more currencies
};

// Simulated exchange rates and fluctuations
const generateExchangeRates = () => {
    const rates = {};
    Object.keys(currenciesDB).forEach(currency => {
        if (currency === 'USD') {
            rates[currency] = 1;
        } else {
            // Generate random but realistic exchange rates
            const baseRate = Math.random() * 100;
            rates[currency] = parseFloat(baseRate.toFixed(4));
        }
    });
    return rates;
};