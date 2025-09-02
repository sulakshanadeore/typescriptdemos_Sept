class Base{
public a=1;
protected b=2;
private c=3;

show()
{

    console.log(this.a, this.b,this.c);
}

}

class Derived extends Base{
showDerived()
{

    console.log(this.a);//allowed
    console.log(this.b);//allowed 
    //console.log(this.c);//error

}

}