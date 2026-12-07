function temperature(scale, value){
  if(scale === 'F'){
    let fahrenheit = (value * 9/5) +32;
    console.log(fahrenheit);
  }
  else{
    let celsius = (fahrenheit - 32) * 5/9;
    console.log(celsius);
  }
}

temperature('F',25);0