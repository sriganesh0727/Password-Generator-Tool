function generatePassword() {
  const length = document.getElementById("length").value;
  const hasUpper = document.getElementById("uppercase").checked;
  const hasLower = document.getElementById("lowercase").checked;
  const hasNumber = document.getElementById("numbers").checked;
  const hasSymbol = document.getElementById("symbols").checked;

  const upperSet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowerSet = "abcdefghijklmnopqrstuvwxyz";
  const numberSet = "0123456789";
  const symbolSet = "!@#$%^&*()_+{}[]<>?/|";

  let allChars = "";
  if (hasUpper) allChars += upperSet;
  if (hasLower) allChars += lowerSet;
  if (hasNumber) allChars += numberSet;
  if (hasSymbol) allChars += symbolSet;

  if (allChars === "" || length < 4) {
    alert("Please select at least one option and valid length (>=4)");
    return;
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allChars.length);
    password += allChars[randomIndex];
  }

  document.getElementById("result").value = password;
}
