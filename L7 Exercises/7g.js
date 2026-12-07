function convertLength(length, from, to){
  let result;

  if(from !== 'km' && from !== 'miles' && from !== 'ft'){
    return `Invalid unit: ${from}`;
  }
  else if (to !== 'km' && to !== 'miles' && to !== 'ft') {
    return `Invalid unit: ${to}`;
  }

  if(from === to){
    result = length;
  }
  else if(from === 'miles' && to === 'km'){
    result = length * 1.6;
  }
  else if(from === 'km' && to === 'miles'){
    result = length /1.6;
  }
  else if(from === 'km' && to === 'ft'){
    result = length * 3281;
  }
  else if(from === 'ft' && to === 'km'){
    result = length / 3281;
  }
  else if(from === 'miles' && to === 'ft'){
    result = length * 5280;
  }

  return result;
}

let a = convertLength(50, 'miles', 'km');
let b = convertLength(32, 'km', 'miles');
let c = convertLength(50, 'km', 'km');
console.log(a, b, c);

let d = convertLength(5, 'km', 'ft');
console.log(d);

let e = convertLength(5, 'ft', 'km');
console.log(e.toFixed(6));

let f = convertLength(5, 'miles', 'ft');
console.log(f);

let g = convertLength(5, 'miles', 'lbs');
console.log(g);
