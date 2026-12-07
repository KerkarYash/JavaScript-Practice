const age = 5;
const isHoliday = false; //discount is only available if it is not a holiday

if(age <= 0){
  console.log("You can't be less than or equal to zero");
}
else if(age>=95){
  console.log("Sorry you are too old for the discount");
}
else if((age <=6 || age >=65) && !isHoliday){
  console.log("Discount");
}
else{
  console.log("No discount");
}