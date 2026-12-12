/// slice 
const myArr = [1,2,3,4,5,6,7,8,9,10];
const myn2 = myArr.slice(1,3); // prints from index of 1 and 2 not include 3
console.log(myn2);
console.log("original array",myArr);

//splice 
const myn3 = myArr.splice(1,3);
console.log(myn3);
console.log("original Array",myArr); // in splice the original values change

// filter
const newArray = [1,2,3,4,5,6,7,8,9];
const newrar = newArray.filter((num)=> num>5);
const newArr = newArray.filter((num)=>{
    return num>5;
})
console.log(newArr); 
console.log(newrar); 


// map method 
let mapArr = newArray.map((num)=>num+5); // in map method is perform with each elemt in array
console.log(mapArr);
mapArr = newArray.map((num)=> num+2).filter((num)=>{
    return num >10
});
console.log(mapArr);

// reduce 
let initail = 0;
let reduceArr = newArray.reduce((acc ,curr)=> acc+curr,initail);
console.log(reduceArr);