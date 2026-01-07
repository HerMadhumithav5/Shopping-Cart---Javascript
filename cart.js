let cart = [
  { Name: "Shirt", Qty: 3, Price: 500 },
  { Name: "Shoes", Qty: 1, Price: 1200 },
];

let total=0;
for(let i of cart){
   itemTotal=i.Qty*i.Price; //individual item total
   total+=itemTotal;    //complete price for this cart
   console.log("Item total:",itemTotal);
}

if(total>1000){
   
    discount=total*0.10; //10% discount
}
else{
    discount=0;
}

tax=(total-discount)*0.05; //gst 5%
finaltotal=total-discount+tax;

//console.log("Item total:",itemTotal);
console.log("Total:",total);
console.log("Discount:",discount);
console.log("Tax:",tax);
console.log("Final Price:",finaltotal);

console.log("HAPPY SHOPPING!");


