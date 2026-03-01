// /*function signature/sample */
// function gonoVote(array) {
//           if (!Array.isArray(array)){
//             return "Invalid"

//           }
//     let input=array;
//     // console.log(input)
//     let finalResult=null;
//     let haVote=0;
//     // console.log(haVote)
//     let naVote=0;
//     // console.log(naVote)
//     // console.log(naVote)
//     for(let vote of input){
//         if(vote=="ha"){
//             haVote++;
//         }
//         else if(vote=="na"){
//             naVote++;
//         }
//     }
//     // console.log(haVote)
//     // console.log(naVote)
//     if(naVote<haVote){
//         finalResult =true;
//     }
//     if(naVote>haVote){
//         finalResult=false;
//     }
//      if(naVote===haVote){
//         finalResult="equal";
//     }
//     return finalResult;

// }

// const vote=["ha","ha","na","na","na"];
// console.log(gonoVote(vote))

// refresh code for submit
function gonoVote(array) {
  if (!Array.isArray(array)) {
    return "Invalid";
  }
  let input = array;
  let finalResult = null;
  let haVote = 0;
  let naVote = 0;
  for (let vote of input) {
    if (vote == "ha") {
      haVote++;
    } else if (vote == "na") {
      naVote++;
    }
  }
  if (naVote < haVote) {
    finalResult = true;
  }
  if (naVote > haVote) {
    finalResult = false;
  }
  if (naVote === haVote) {
    finalResult = "equal";
  }
  return finalResult;
}

/**
 * aro vao korte cai tai practice kotaci
 * upare to solution acai
 * chill
 * no para
 */

// function gonoVote(array) {
//           if (!Array.isArray(array)){
//             return "Invalid"

//           }
//     let input=array;
//     // console.log(input)
//     let finalResult=null;
//     let haVote=0;
//     // console.log(haVote)
//     let naVote=0;
//     // console.log(naVote)
//     // console.log(naVote)
//     for(let vote of input){

//         if(vote=="ha"){
//             haVote++;
//         }
//         else if(vote=="na"){
//             naVote++;
//         }else{
//             return "invalid"
//         }
//     }
//     // console.log(haVote)
//     // console.log(naVote)
//     if(input.length===0 ){
//         return "invalid"
//     }
//     if(naVote<haVote){
//         finalResult =true;
//     }
//     if(naVote>haVote){
//         finalResult=false;
//     }
//      if(naVote===haVote){
//         finalResult="equal";
//     }
//     return finalResult;

// }

// const vote=["ya","ha"];
// console.log(gonoVote(vote))
