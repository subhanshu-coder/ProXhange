/*page third page-3*/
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
        { code: 'TOP', name: 'Tongan Pa\'anga' },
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
            const apiUrl = "https://v6.exchangerate-api.com/v6/1611918b58080e457aaeb194/latest/USD";
    
            try {
                // Fetch latest exchange rates
                const response = await fetch(apiUrl);
                const data = await response.json();
    
                // Clear previous results
                sourceToTargetContainer.innerHTML = '';
                targetToSourceContainer.innerHTML = '';
    
                // Set conversion direction labels
                conversionDirectionSource.textContent = `${sourceCountry} to ${targetCountry} Conversion`;
                conversionDirectionTarget.textContent = `${targetCountry} to ${sourceCountry} Conversion`;
    
                // Source to Target Conversion
                amounts.forEach((amount, index) => {
                    const conversionRate = data.conversion_rates[targetCountry];
                    const convertedAmount = amount * conversionRate;
                    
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
                    const conversionRate = data.conversion_rates[sourceCountry];
                    const convertedAmount = amount * conversionRate;
                    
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