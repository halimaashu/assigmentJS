// function  analyzeText(str) {

//      if(typeof str!=="string" || str.trim().length===0){
//         return"Invalid";
//      }

//         //   console.log(str)
//         let inputLength=str.split(" ").join("").length;
//         const input=str.split(" ")

//         // console.log(inputLength)
//         let biggestWord = "";

//         for(let word of input){

//             if(biggestWord.length<word.length){
//                 biggestWord=word;
//             }

//         }
//         console.log(biggestWord)
//         return {
//              longwords:biggestWord, token: inputLength
//             };

// }
// const sentenceInput="i am a engineer ";
// console.log(analyzeText(sentenceInput))

// submit able code
function analyzeText(str) {
  if (typeof str !== "string" || str.trim().length === 0) {
    return "Invalid";
  }
  let inputLength = str.split(" ").join("").length;
  const input = str.split(" ");
  let biggestWord = "";

  for (let word of input) {
    if (biggestWord.length < word.length) {
      biggestWord = word;
    }
  }

  return {
    longwords: biggestWord,
    token: inputLength,
  };
}
