//avg of these no
// 1 way
let student = [85,97,44,37,76,60];
let sum = 0;
for(let i = 0; i<student.length;i++){
  sum+=student[i];
}
let avg = sum/6;
console.log(avg);

// 2 way
let sum2 = 0;
for (const element of student) {
  sum2+=element;
}
console.log(sum2/6)