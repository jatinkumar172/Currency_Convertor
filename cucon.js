const dropdowns = document.querySelectorAll(".dropdown select");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const btn = document.querySelector("button");
const msg = document.querySelector(".msg");

// Populate dropdowns
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let option = document.createElement("option");
    option.value = currCode;
    option.innerText = currCode;

    if (select.name === "from" && currCode === "USD") option.selected = true;
    if (select.name === "to" && currCode === "INR") option.selected = true;

    select.append(option);
  }

  select.addEventListener("change", () => updateFlag(select));
}

// Update flag image
function updateFlag(element){
  let code = element.value;
  let countryCode = countryList[code];
  let img = element.parentElement.querySelector("img");
  img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

// Fetch exchange rate
async function updateExchangeRate() {
  let amountInput = document.querySelector(".amount input");
  let amount = amountInput.value || 1;

  const url = `https://open.er-api.com/v6/latest/${fromCurr.value}`;

  try {
    let res = await fetch(url);
    let data = await res.json();

    let rate = data.rates[toCurr.value]; // ✅ ALWAYS exists
    let finalAmount = (amount * rate).toFixed(2);

    msg.innerText = `${amount} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch (error) {
    msg.innerText = "Error fetching exchange rate ❌";
  }
}


// Button click
btn.addEventListener("click", (e)=>{
  e.preventDefault();
  updateExchangeRate();
});

// Page load defaults
window.addEventListener("load", ()=>{
  updateFlag(fromCurr);
  updateFlag(toCurr);
  updateExchangeRate();
});



/* FLAG:
dropdown → object → country code → flag API → image

CURRENCY:
dropdown → base currency → currency API → JSON
         → JS logic → to currency rate → calculation
 */