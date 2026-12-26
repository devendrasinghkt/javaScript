let arr = [1,2,5,6];
arr.forEach(element  => {
  console.log(element*element );
});

let arr2 = [1,2,5,6];
arr2.forEach(function sq(ele){
  console.log(ele*ele);
});


// for adv
let arr3 = [1,2,5,6];
arr3.forEach(function sq(ele,idx,arr){
  console.log(ele*ele,idx,arr);
});


// another way callback fn
let CalcSquare = [1,2,5,6];
let square = (ele) => {
  console.log(ele*ele)
};

CalcSquare.forEach(square)
