function convertTemperature(degree, unit){
  let result;
  if(unit === 'C'){
    result = (degree * 9/5) + 32;
  }
  else if(unit === 'F'){
    result = (degree - 32) * 5/9;
  }


  return unit === 'C' ? result+'F' : result+'C';

}


console.log(convertTemperature(25, 'C'));
console.log(convertTemperature(86, 'F'));