//

// fresh code for submit

function newPrice(currentPrice, discount) {
  let prise = currentPrice;
  let dis = discount;
  let totalPrise = 0;
  if (
    !Number.isFinite(prise) ||
    !Number.isFinite(dis) ||
    dis < 0 ||
    dis > 100
  ) {
    return "Invalid";
  } else {
    let discountPrise = (prise * dis) / 100;
    totalPrise = String((prise - discountPrise).toFixed(3));
  }
  return totalPrise;
}
let output = newPrice(500, 5);
console.log(output);
