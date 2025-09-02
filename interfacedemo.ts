interface PaymentService
{
    pay(amt:number):boolean;
}
class CreditCartPayment implements PaymentService
{
    pay(amt: number): boolean {
      console.log(`Paid amt of Rs. ${amt} by credit card`);
      return true;
    }
    
}
class UpiPayment implements PaymentService
{
    pay(amt: number): boolean {
       // throw new Error("Method not implemented.");
         console.log(`Paid amt of Rs. ${amt} by upi`);
      return true;
    }

    
}

let obj1=new UpiPayment();
let status1:boolean=obj1.pay(500);
console.log(status1);

console.log("----------");
const obj2=new CreditCartPayment();
let paymetstatus:boolean=obj2.pay(1000);
console.log(paymetstatus);