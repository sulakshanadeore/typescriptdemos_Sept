class Person
{
name!:string;
age!:number;
//? -optional but definite value use !
//1 person has 1 Bank Account
bankAccountDetails!:BankAccount;

constructor(pname:string,page:number,bankAcc:BankAccount)
{
this.name=pname;
this.age=page;
this.bankAccountDetails=bankAcc;

}


display():void{

    console.log(this.name);
    console.log(this.age);
    console.log(`${this.bankAccountDetails.displayBalance()}`);
}

}


class BankAccount{
    private accNo!:number;
private balance!:number;
constructor(acNo:number,bal:number)
{
    this.accNo=acNo;
    this.balance=bal;
}
deposit(amount:number):void
{
this.balance=this.balance+amount;
}
displayBalance():string{

return ("The balance to account no: " + this.accNo + "= Rs" + this.balance);

}


}

 let acc=new BankAccount(123,10000);
// acc.deposit(10000);
// let accountBal:string=acc.displayBalance();
// console.log(accountBal);



 let pObj=new Person("John",30,acc);
 pObj.display();
//  pObj.name="John";
//  pObj.age=30;

// let pObj=new Person("John",30);

// pObj.display();