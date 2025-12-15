

// practice question 1
let num = 10;

if(num%2 === 0)
{
    console.log( num , " is a good number");
    
}
else{
     console.log( num , " is a bad number");
}

// practice question 2

// let Name = prompt("Enter your name");
// let age = prompt("Enter your age ");

// let detail = `${Name} is ${age} years old `;
// alert(detail);


// practice question 3

let quater = 4;

switch(quater){
    case 1:
    console.log(("january , february , march"));
    break;
    case 2 :
    console.log(("april , may , june"));
    break;
    case 3 :
    console.log(("july , august , september"));
    break;
    case 4 :
    console.log(("october , november , december"));
    break;
    default :
    console.log(("Enter a right number"));
    break;
    

}

// practice question 4

let str = "Apple"
if(str.length >= 5 && (str[0] === "a" || str[0] === "A"))
{
    console.log("It is a golden string");
    
}
else{
        console.log("It is not a golden string");

}

// practice question 5

let firstNum = 11;
let secondNum = 22;
let thirdNum = 33;

if(firstNum > secondNum && firstNum >thirdNum){
    console.log(`${firstNum} is greater `)
}
else if(secondNum>firstNum && secondNum>thirdNum)
{
    console.log(`${secondNum} is greater`);
    
}
else {
    console.log(`${thirdNum} is greater `);
    
}

//  pqs 5 in prompt format
// let firstNum1 = prompt("Enter first number");
// let secondNum2 = prompt("Enter second number");
// let thirdNum3 = prompt("Enter third number");

// if(firstNum1 > secondNum2 && firstNum1 >thirdNum3){
//     alert(`${firstNum} is greater `)
// }
// else if(secondNum2>firstNum1 && secondNum2>thirdNum3)
// {
//     alert(`${secondNum2} is greater`);
    
// }
// else {
//     alert(`${thirdNum3} is greater `);
    
// }

// practice question 6

let num1 = 452;
let num2 = 552;

if(num1[num1.length - 1] ===  num2[num2.length -1])
{
    console.log("both number have same last digit");
    
}
