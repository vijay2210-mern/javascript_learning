// destructuring and spread method

const course = {
    courseName : "Webdevelopment",
    courseTeacher  : "Vijay",
    courseFees : 999,

}
 let  {courseName : Course} = course;
 console.log(Course);

 let arr = [1,2,3,4,5,6,7,8,9];
 let [x,y,z,...rest] = arr;
 console.log(x,y,z,rest);

 let {a,b} = {a:1,b:2};
 console.log(a,b);

 /// spread

let arr1 = [1,2,3];
let obje1 = {...arr1}
console.log(obje1);

function sum(v1,v2,v3){
    return v1+v2+v3
}

console.log(sum(...arr1));