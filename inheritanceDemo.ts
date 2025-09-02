class Employee
{
personage: number;
    personname: string;
    //properties
    //  personage?:number;
    //  personname?:string;
constructor(public name:string,public age:number)
{
    this.personage=age;
    this.personname=name;
}

display():string{

    return this.personage.toString() + this.personname;
}

}
class Manager extends Employee
{
deptno: number;
constructor(name:string,age:number,deptno:number)
{
    super(name,age);
    this.deptno=deptno;
}

displayAAll(): string {
let data:string=super.display();
return data+this.deptno;

}


}

class SeniorManager extends Manager{

    //super==Manager
    empcity:string;
constructor(name:string,age:number,deptno:number,city:string){
super(name,age,deptno);
    this.empcity=city;
}

showDetails():void{
let d:String=super.displayAAll();
console.log(d, this.empcity);

}


}


const obj=new SeniorManager("Simran",30,100,"Chennai");
obj.showDetails();
