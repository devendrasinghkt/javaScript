// for map method

let nums = [1,2,4,6];
nums.map((val) => {
  console.log(val)
});

// eg1
let numsArr = [1,2,4,6];
let newNumArr = numsArr.map((val) => {
  return val;
});
console.log(newNumArr)         //map always returns new array using own method

// for filter method
let numsArr2 = [1,2,4,6];
let newNumArr2 = numsArr.filter((val) => {
  if(val%2 == 0){
    return val;
  }
});
console.log(newNumArr2);

// for  reduce method
// q1 reduce sum of all no.
let numsArr3 = [1,2,4,6];
let newNumArr3 = numsArr.reduce((res,curr) => {
  return res + curr
}); 
console.log(newNumArr3);

// q2 reduce largest element in the array

let arr4 = [1,2,3,6,9,7];
let newArr4 = arr4.reduce((prev,curr) =>{
  return prev >curr ?prev:curr; 
})

console.log(newArr4);