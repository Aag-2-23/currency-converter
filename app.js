
const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

let country = document.querySelectorAll(".country .select select");
let btn = document.querySelector("button");
let fromcurr = document.querySelector(".from");
let tocurr = document.querySelector(".to");
let msg = document.querySelector(".msg");



let child = 0;
for (let select of country) {
    // add all the select option in from and to select parts.
    for (let currCode in countryList) {
        // add all the countries currency code
        let Opt = document.createElement("option");
        Opt.innerText = currCode;
        select.appendChild(Opt);

        // add condition to select by default country in from and to section
        if (child == 0 && currCode == "USD") {
            Opt.selected = "selected";
        } else if (child == 1 && currCode == "INR") {
            Opt.selected = "selected";
        }
    }    
    child++;
    select.addEventListener("change", (event) => {
        // Update the flag image when currency changes
        let currencyCode = event.target.value;
        let countryCode = countryList[currencyCode];
        let img = event.target.parentElement.querySelector("img"); // div of select class.
        img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
    });

    //     Key Points
    // The event.target refers to the element that triggered the event
    // For <select> elements, event.target.value gives you the selected option's value
    // The event fires after the user makes a selection and the element loses focus
    // You can also use it on <input>, <textarea>, and other form elements
}

console.log(fromcurr.value);
console.log(tocurr.value);

let updateExchangeRate = async () => {
    let amount = document.querySelector(".Converter input");
    let amountVal = amount.value;
    
    // Reset to 1 if input is empty, less than 1, or not a number
    if (amountVal === "" || amountVal < 1 || isNaN(amountVal)) {
        amountVal = 1;
        amount.value = "1";
    }
    
    const url = `${BASE_URL}/${fromcurr.value.toLowerCase()}.json`;
    try {
        let response = await fetch(url);
        let data = await response.json();
        let rate = data[fromcurr.value.toLowerCase()][tocurr.value.toLowerCase()];
        let finalAmount = amountVal * rate;
        msg.innerText = `${amountVal} ${fromcurr.value} = ${finalAmount.toFixed(2)} ${tocurr.value}`;
    } catch (error) {
        msg.innerText = "Error fetching exchange rate. Please try again.";
        console.error("Exchange rate error:", error);
    }
}

btn.addEventListener("click" , (evt) => {
    evt.preventDefault();
    updateExchangeRate();
});

window.addEventListener("load", () => {
  updateExchangeRate();
});