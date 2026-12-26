let stdMarks = [50,90,100,40,33];
let above90ScoreStd = stdMarks.filter((val)=>{
  return val>90;
})
console.log(above90ScoreStd);