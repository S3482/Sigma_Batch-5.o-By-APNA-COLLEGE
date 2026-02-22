// // // // //  console.log("Sunil saw");
// // // // // let a=10;
// // // // // let b=10;
// // // // // let output="The total number is "+(a+b)+" rupees";
// // // // // console.log(output);
// // // // // let output2=`The total number is ${a+b} rupees`;
// // // // // console.log(output2)
// // // // // console.log("Sum is ::", a+b);

// // // // //Arithmetic operators
// // // // let a=10;
// // // // let b=5;
// // // // // console.log(a+b);
// // // // // console.log(a-b);
// // // // // console.log(a*b);
// // // // // console.log(a/b);
// // // // // console.log(a%b);
// // // // // console.log(a**b);

// // // // //u oper
// // // // console.log(a++);
// // // // console.log(++a);
// // // // b=a;
// // // // console.log(b)

// // // let age=18;
// // // age<=19;
// // // console.log(age>=18);

// // // let name="india"
// // // if(name=="india"){
// // //     console.log (`welcome to my ${name} `);
// // // }

// // //practice q1
// // let color="yellow";
// // if(color ===  "red"){
// //     console.log("Stop");
// // }if(color === "yellow"){
// //     console.log("Slow Down");
// // }if(color === "green"){
// //     console.log("Go");
// // }


// let popcornSize="M";
// if(popcornSize==="XL"){
//     console.log("Price is Rs. 250");
// }else if(popcornSize==="L"){
//     console.log("Price is Rs. 200");
// }else if(popcornSize==="M"){
//     console.log("Price is Rs. 100");
// }else if(popcornSize==="S"){
//     console.log("Price is Rs. 50");
// }else{
//     console.log("You have interested the inlalid size of popcorn");
// }

// let str="apple";
// if((str[0]==='a') && (str.length>3)){
//     console.log("Good String");
// }else{
//     console.log("Not a Good String");
// }

// let num=12;
// if((num%3===0) && ((num+1==15) || (num-1==11))){
//     console.log("safe");
// }else{
//     console.log("unsafe");
// }


// let color ="red";

// switch(color){
//     case "red":
//         console.log("stop");
//         break;
//         case "yellow":
//         console.log("slow down");
//         break;
//         case "green":
//         console.log("start");
//         break;
//         default:
//             console.log("Light is brocken");
// }

// let day=5;


// switch(day){
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//     default:
//         console.log("invalid day number!!!")    
// }

// alert("I kill u!!!!");
// console.log("This is normal massage");
// console.error("this is error massage");
// console.warn("this is warn massage");

// let fullname=prompt("Enter full name");
// console.log(fullname);

// let fname=prompt("Enter fname");
// let lname=prompt("Enter lname");
// let msg="Welcome "+fname+" "+lname+" !";
// alert(msg);

// //part 2 practice question
// //1
// let num=100;
// if(num%10==0){
//     console.log("Good");
// }else{
//     console.log("bad");
// }

// //2
// let name=prompt("Enter name");
// let age=prompt("Enter age");
// alert(name+ " is "+age +" years old.");

// //3
// let Quarter=3;
// switch(Quarter){
//     case 1:
//         console.log("January, February, March");
//         break;
//     case 2:
//         console.log("April, May, June");;
//         break;    
//     case 3:
//         console.log("July, August, September");;
//         break;
//     case 4:
//         console.log("October, November, December");
//         break;
//         default:
//             console.log("Number are not matching with any Quarter");
// }

// //4
// let str="Apples";
// if(str[0]==='A' && str.length>5){
//     console.log("Golden");
// }else{
//     console.log("Not Golden");
// }

//5
const n1=parseFloat(prompt("Enter f_number"));
const n2=parseFloat(prompt("Enter s_number"));
const n3=parseFloat(prompt("Enter t_number"));
let largest;

if(n1>=n2 && n1>=n3){
    largest=n1;
}else if(n2>=n1 && n2>=n3){
    largest=n2;
}else{
    largest=n3;
}
console.log("Largest number is "+largest);