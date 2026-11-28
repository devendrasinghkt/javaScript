let nums = [1,2,3,4,5];
nums.forEach((val)=>{
  console.log(val*val)
})

//  second method
let arr = [2,5,6,7];
let calcSq = (num) => {
  console.log(num*num)
}
nums.forEach(calcSq);