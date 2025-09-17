const usdInput = document.getElementById('usd-input');
const eurOutput = document.getElementById('eur-output');

const EXCHANGE_RATE = 0.92; // 1 USD = 0.92 EUR

usdInput.addEventListener('input', () => {

    const usdAmount = parseFloat(usdInput.value);

    if (!isNaN(usdAmount) && usdAmount >= 0) {
        
        const eurAmount = usdAmount * EXCHANGE_RATE;

        eurOutput.textContent = eurAmount.toFixed(2);
    } else {
        
        eurOutput.textContent = '0.00';
    }
});