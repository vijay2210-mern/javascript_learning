// blocked scope //lexical scope 
 function outter(){
    let name = "vijay";
    function inner(){
        console.log(name);  //  we can accesss the outer varible in inner function 
    }
    inner()
}
outter()

//global scope 
let number = 50 ;
{
    console.log(number)
    {
        console.log(number)
    }
}

// hoisting

console.log(addone(5));
function addone(num){
    return num+1
}
console.log(addtwo(6));
const addtwo = function(num){ // we cannot acces add two before initilazation 
    return num+2

}

// closure 

function print(){
    let name = "vijay";
    function printNAme(){
        console.log(name); 
    }
    return printNAme; //  the fucntion return whole lexical scope means in memory whole fucntion wiht parent store 
}

const myfunc = print();
myfunc();