// function fun(){
//   return 2+2;
// }

// console.log(fun());

/*Parameterized function */

function calculateTax(cost, taxPercent = 0.1){ //here cost is a parameter
  console.log(cost*taxPercent);
}

calculateTax(2000, 0.2);
calculateTax(5000);