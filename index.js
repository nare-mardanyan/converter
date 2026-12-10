const inputEl = document.getElementById("unit-input");
const convertBtn = document.getElementById("convert-btn");
const lengthEl = document.getElementById("length-el");
const volumeEl = document.getElementById("volume-el");
const massEl = document.getElementById("mass-el");
convertBtn.addEventListener("click", function () {
  const value = Number(inputEl.value);
  if (value == "") {
    return;
  }
  let santimetr = value * 100;
  let metr = value * 0.01;

  let mililitr = value * 1000;
  let litr = value * 0.001;

  let kilogram = value * 0.001;
  let gram = value * 1000;

  lengthEl.textContent = `${value} մ = ${santimetr} սմ | ${value} սմ  = ${metr} մ`;
  volumeEl.textContent = `${value} լ = ${mililitr} մլ | ${value} մլ  = ${litr} լ`;
  massEl.textContent = `${value} կգ = ${gram} գ | ${value} գ  = ${kilogram} կգ`;
});
