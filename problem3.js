// /*function signature/sample */
// function finalScore (omr) {

//         if( typeof(omr)!=="object" ||Array.isArray(omr)||(omr===null)){
//           return "Invalid";
//         }
//          const input =omr;
//         //  console.log(input);
//         let rightMarks=1;
//         let wrongMarks=-0.5;

//         let skipMarks=0;
//         let finalMarks=0;

//         let {right,wrong,skip}=omr

//         const all=right+wrong+skip;
//         if(all!==100){
//           return "Invalid";
//         }
//         else{
//           let allMarks=(right*rightMarks)+(wrong*wrongMarks)+(skip*skipMarks);
//           finalMarks=Math.round(allMarks);
//         }
//         return finalMarks;

// };
// const marks=["Raj"];

// console.log(finalScore(marks));

//refresh code for submit
/*function signature/sample */
function finalScore(omr) {
  if (typeof omr !== "object" || Array.isArray(omr) || omr === null) {
    return "Invalid";
  }
  const input = omr;
  let rightMarks = 1;
  let wrongMarks = -0.5;
  let skipMarks = 0;
  let finalMarks = 0;

  let { right, wrong, skip } = omr;

  const all = right + wrong + skip;
  if (all !== 100) {
    return "Invalid";
  } else {
    let allMarks = right * rightMarks + wrong * wrongMarks + skip * skipMarks;
    finalMarks = Math.round(allMarks);
  }
  return finalMarks;
}


//short vabe solution

// function finalScore(omr) {

//    if (  typeof(omr)!=="object" ||Array.isArray(omr)||(omr===null)) {
//     return "Invalid";
//   }

//   let{right,wrong,skip}=omr;
// //   console.log(right,wrong,skip)

// if(right+wrong+skip !==100||typeof right !== "number" ||
//   typeof wrong !== "number" ||
//   typeof skip !== "number"){
//    return "Invalid";
// }
// return Math.round(right*1+wrong*-0.5+skip*0);

// }
// const perfamens = { right: 100, wrong: "0", skip: 0 };
// let output = finalScore(perfamens);
//  console.log(output);

//short vabe solution

// function finalScore(omr) {

//    if (  typeof(omr)!=="object" ||Array.isArray(omr)||(omr===null)) {
//     return "Invalid";
//   }

//   let{right,wrong,skip}=omr;
// //   console.log(right,wrong,skip)

// if(right+wrong+skip !==100||typeof right !== "number" ||
//   typeof wrong !== "number" ||
//   typeof skip !== "number"){
//    return "Invalid";
// }
// return Math.round(right*1+wrong*-0.5+skip*0);

// }
// const perfamens = { right: 100, wrong: "0", skip: 0 };
// let output = finalScore(perfamens);
//  console.log(output);
