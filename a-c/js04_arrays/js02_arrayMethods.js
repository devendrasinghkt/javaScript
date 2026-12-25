

// // push
//   let foodItems =  ['patato','lichi','tomato','chips'];
//   console.log(foodItems.toString());
//   foodItems.push('Banana');
//   console.log(foodItems);


//   // // pop
//   foodItems.pop();
//   console.log(foodItems)

//   //toString()
//   let numArr = [1,3,6,66]
//   let stringNumArr = numArr.toString()
//   console.log(stringNumArr);
//   console.log(typeof stringNumArr)

//   //concat()
//   let arr = ["we" ,"are" , "one"];
//   let arr2 = ["and" ,"we", "are", "good"];
//   let str = arr.concat(arr2);
//   console.log(str);

//   //unshift
//   let foods = ['pizza','burger','momos','tikki'];
//   console.log(foods);

//   let foods2=  foods.unshift('chaumin');
//   console.log(foods2)

//   //shift
//   foods.shift();
//   console.log(foods)

// Slice
// let foodList =  ['patato','lichi','tomato','chips'];
// console.log(foodList.slice(0,3));

//Splice
//replace
let foodList2 =  ['potato','lichi','tomato','chips'];
foodList2.splice(2,1,'onion');
console.log(foodList2);

//add
let numArr = [1,3,5,6,2,7,8,0];
numArr.splice(2,0,2,3);
console.log(numArr);

//del
let numArr2 = [1,3,5,6,2,7,8,0];
numArr2.splice(2,3);
console.log(numArr2);