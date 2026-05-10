const BASE_URL = "https://open.er-api.com/v6/latest";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const msg = document.querySelector(".msg");
const amountInput = document.querySelector(".amount input");
const fromSelect = document.querySelector("select[name='from']");
const toSelect = document.querySelector("select[name='to']");

// Populate dropdowns with currency codes (from codes.js)
for (let select of dropdowns) {
    for (let code in countryList) {
        let option = document.createElement("option");
        option.value = code;
        option.innerText = code;
        if (select.name === "from" && code === "USD") option.selected = true;
        if (select.name === "to" && code === "INR") option.selected = true;
        select.append(option);
    }
}

// Update flag when currency changes
dropdowns.forEach(select => {
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
});

function updateFlag(selectElement) {
    let code = selectElement.value;
    let countryCode = countryList[code]; // from codes.js
    let img = selectElement.parentElement.querySelector("img");
    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

// Handle button click
btn.addEventListener("click", async (e) => {
    e.preventDefault(); // prevent form reload
    let amount = amountInput.value;
    if (amount === "" || Number(amount) < 1) {
        amount = 1;
        amountInput.value = "1";
    }

    const fromCurrency = fromSelect.value;
    const toCurrency = toSelect.value;

    const URL = `${BASE_URL}/${fromCurrency}`;
    try {
        let response = await fetch(URL);
        let data = await response.json();
        if (data.result === "error") {
            msg.innerText = "Error: Could not fetch exchange rate";
            return;
        }
        let rate = data.rates[toCurrency];
        msg.innerText = `${amount} ${fromCurrency} = ${(amount * rate).toFixed(2)} ${toCurrency}`;
    } catch (err) {
        msg.innerText = "Error: Could not fetch exchange rate";
    }
});
