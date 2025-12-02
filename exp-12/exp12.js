const minInput = document.getElementById("min");
const maxInput = document.getElementById("max");
const generateBtn = document.getElementById("generate");
const resultDiv = document.getElementById("result");

generateBtn.addEventListener("click", () => {
  const min = parseInt(minInput.value);
  const max = parseInt(maxInput.value);

  if (isNaN(min) || isNaN(max) || min > max) {
    resultDiv.textContent = "Please enter valid min and max values.";
    return;
  }

  const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
  resultDiv.textContent = `Random Number: ${randomNum}`;
});