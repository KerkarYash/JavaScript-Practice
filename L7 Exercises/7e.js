function convertToCelsius(fahrenheit){
  const result = (fahrenheit - 32) * 5/9;
  return result;
}

console.log(convertToCelsius(86));