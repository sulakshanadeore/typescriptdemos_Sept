interface User
{
username:String;
password:string;

}
interface Admin extends User
{

    empname:string;
}
abstract class C1 implements Admin{
    empname: string;
    username: String;
    password: string;
    

    abstract m1():void;

    m2():void{
console.log("m2 called");

    }
    
}

class C2 extends C1{
    m1(): void {
        throw new Error("Method not implemented.");
    }

    
}