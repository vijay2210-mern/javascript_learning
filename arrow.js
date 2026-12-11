/// this fucntion 

const user = {
    username : "vijay",
    age:22,

    welcomeMessage : function() {
        console.log(`${this.username} , welcome to the website`);
        console.log(this); // this refer to the object of user
    }

}

// user.welcomeMessage();
// user.username = "ajay"; 
// user.welcomeMessage();

// console.log(this); // empty string 

function hello(){
    let user = "hello";
    console.log(this.user); // undefined 
    console.log(this); // this is showing global object of node js
}

// hello();

// arrow function 

const addTwo = (num1,num2) => {
    return num1+num2;
}

console.log(addTwo(3,4));

const addtwo = (num1,num2) => num1+num2;
console.log(addtwo(5,6));

const add = (num1,num2) => ({username:"vijay"});
console.log(add(1,2));
