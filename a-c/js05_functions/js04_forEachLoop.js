//1 
let arr = [1,2,3,4,5]
arr.forEach (function printVal(val){
  console.log(val);
});


//eg2
let arr2 = [1,2,3,4,5] 
arr.forEach ((val) =>{
  console.log(val)
}) 


// eg3
let arr3 = ["pune","delhi","mumbai"];
arr3.forEach((val) => {
  console.log(val);
  console.log(val.toUpperCase());
});

// eg4 Important example
let arr4 = ["pune","delhi","mumbai"];
arr4.forEach((val,idx,arr) => {              //there are three  perimeter
  console.log(val.toUpperCase(), idx , arr);
});