// function validOtp(otp) {
//   const input = otp;
//   const inputLength = input.length;
//   let password = false;
//   if (typeof input !== "string") {
//     return "Invalid";
//   } else if (inputLength == 8 && input.startsWith("ph-")) {
//     password = true;
//   }
//   return password;
// }

// let password = "ph-10985";
// let output = validOtp(password);
// console.log(output);




//fresh code for submit
function validOtp(otp) {
  const input = otp;
  const inputLength = input.length;
  let password = false;
  if (typeof input !== "string") {
    return "Invalid";
  } else if (inputLength == 8 && input.startsWith("ph-")) {
    password = true;
  }
  return password;
}


