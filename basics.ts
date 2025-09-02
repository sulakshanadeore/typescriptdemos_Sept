function variabledec()
{
    let username:string="John";
    let age:number=10;
    let isvalidUser:boolean=true;
    let marks:number[]=[45,66,87,97,200];

    let name="Joe";//type inference

    let someunknownValue:unknown="test";
    console.log(someunknownValue);
    
    // someunknownValue=123;
    if(typeof someunknownValue==="string")
    {
        console.log(someunknownValue.toUpperCase());
    }
   // console.log(someunknownValue);



    let randomdata:any=10;
    console.log(randomdata);
    randomdata="Hari";
    console.log(randomdata);
    randomdata=3.14;
    console.log(randomdata);


    let emp:string | number;
    emp=100;
    console.log(emp);
    emp="Kamry";
    console.log(emp);
    console.log(name);
    console.log(username);
    console.log(age);
    console.log(isvalidUser);
    console.log(marks[0]);
}

function showValue<T>(value:T):T
{

    return value;
}

let output:number=showValue<number>(100);
console.log(output);




//variabledec();