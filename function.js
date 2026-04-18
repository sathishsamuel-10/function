// calculateTip(billAmount, tipPercent = 15) - Calculate tip with a default percentage

function calculateTotal(billAmount, tipPercent = 15) {
  const tip = (billAmount * tipPercent) / 100;
  return billAmount + tip;
}
console.log(calculateTotal(100));

// getInitials(fullName) - Return the initials of a name ("John Doe" becomes "J.D.")
function getInitials(fullName) {
  const names = fullName.split(" ");
  const initials = names.map(name => name.charAt(0).toUpperCase());
  return initials.join(".");
}

console.log(getInitials("sathish samuel"));

// celsiusToFahrenheit(celsius) and fahrenheitToCelsius(fahrenheit) - Temperature converters

function celsiusToFahrenheit(celsius) {
  return Math.round((celsius *1.8 ) + 32);}

function fahrenheitToCelsius(fahrenheit) {
  return Math.round((fahrenheit - 32) * 1.8);
}

console.log(celsiusToFahrenheit(45));
console.log(fahrenheitToCelsius(45));


//  sumAll(...numbers) - Use rest parameters to sum any number of arguments
function sumAll(...numbers) {
  return numbers.reduce((sum, num) => sum + num,0);
}
console.log(sumAll(1,4,5));


