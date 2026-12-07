const now = new Date();
let hours = now.getHours();
const f_name = 'Yash';

if(hours > 6 && hours <12){
  console.log(`Good Morning, ${f_name}`);
}
else if(hours > 13 && hours < 17){
  console.log(`Good Afternoon, ${f_name}`);
}
else{
  console.log(`Good Night, ${f_name}`);
}