function convert() {
    const celsiusInput = document.getElementById('celsius');
    const fahrenheitInput = document.getElementById('fahrenheit');
    const resultDiv = document.getElementById('result');

    const celsius = parseFloat(celsiusInput.value);
    const fahrenheit = parseFloat(fahrenheitInput.value);

    if (!isNaN(celsius) && isNaN(fahrenheit)) {
        // Convert Celsius to Fahrenheit
        const fahrenheitValue = (celsius * 9/5) + 32;
        fahrenheitInput.value = fahrenheitValue.toFixed(2);
        resultDiv.innerHTML = `${celsius}°C = ${fahrenheitValue.toFixed(2)}°F`;
    } else if (!isNaN(fahrenheit) && isNaN(celsius)) {
        // Convert Fahrenheit to Celsius
        const celsiusValue = (fahrenheit - 32) * 5/9;
        celsiusInput.value = celsiusValue.toFixed(2);
        resultDiv.innerHTML = `${fahrenheit}°F = ${celsiusValue.toFixed(2)}°C`;
    } else if (isNaN(celsius) && isNaN(fahrenheit)) {
        resultDiv.innerHTML = 'Please enter a temperature value in one field.';
    } else {
        resultDiv.innerHTML = 'Please enter a value in only one field.';
    }

    resultDiv.style.display = 'block';
}