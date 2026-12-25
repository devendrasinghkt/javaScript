const prices = [250,645,300,900,50];

// prices.map(n => 
//   console.log(n-(n*(10/100)))
// );

// let arr = []
// for (let element of prices) {
//   element = element - (element*(10/100));
//   arr.push(element);
//   console.log(element)
// }

// let idx = 0;
// for (const val of prices) {
//   console.log(`value at ${idx} = ${val}`);
//   let offer = val /10 ;
//   prices[idx] = prices[idx] - offer;
//   console.log(`value after offer ${prices[idx]}`);
//   idx++;
// }

for(let i = 0; i<prices.length; i++){
  let offer = prices[i] /10;
  prices[i] -= offer;
  
}
console.log(prices)