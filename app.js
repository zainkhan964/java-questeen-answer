// Create three variables: productName(string with value "Laptop"), price(
    // number with value 999.99), and inStock(boolean with value true)
    // .Console.log all three variables in a single statement.

// var productname = "laptop";
// var price=999.99;
//var instock=true;
// console.log( productname,price,instock);

// var remainder = 27 % 4;
// console.log(remainder);
// var square = 12 ** 2;
// console.log(squareof12);
// var num1 = 8;
// num++;
// console.log(num1);
// var num2 = 15;
// num2 -= 2;
// console.log(num2);

// var firstName = "alex";
// var lastname="smith";
// var fullname= firstName + " " + lastname;
// function topropercase(str){
//          return str [0]. toUpperCase() + str.slice(1).toLowerCase();

// }
// varproperfullname= 
// topropercase(firstName) + " " + topropercase(lastname);
// var totallenth=properfullname.lenth;
// console.log("proper fullname");
// console.log("tota llenth");



// var temperature = 25;
// if(temperature .> 30){
// console.log("hot day");
// }if else(temperature >= 20 && temperature <= 30){
// console.log("pleasant day");}
// else{
// console.log("cold day");
// }

// console.log(15==="15");
// console.log(20>15 && 20 <25);
// console.log(10 !== 10 ||5 > 3);

// var color=["red","blue","green"];
// color.push("yellow");
// color.shift();
// color.splice(1,1,"purple");
// console.log(color);
// console.log("lenght:" , color.length);


// var fruits =["apple","banana","cherry","date","elderberry"];
// fruits.splice(2,1);
// console.log(fruits);
// fruits.splice(2,1"dragonfruit");
// console.log(fruits);
// var middleFruits= fruits.slice(1,3);
// console.log(middle);
// console.log(fruits);

// var sum=0;
// for ( var i = 1; i <= 10; i++){
// if(i === 5){  
// continue;
// }
// if (i===9){
    // break;
// }
// console.log(i);
// sum += i;
// }
// console.log("sum:", sum);

// for (var i = 1; i <= 6; i++) {
    // var row = "";
// for (var j = 1;  j <= i; j++) {
    // row += "*";
    // }
// console.log(row);
// }
// var text= "the quick brown fox jumps over the lazy dog";
// var foxpos = text.indexOf("fox");
// console.log(foxpos);
// var part = text.substring(10,19);
// console.log(part);
// var part2 = text.slice(10,19);
// console.log(part2);
// var hasDog = text.includes("dog");
// console.log(hasDog);
// var chat10 = text.charAt(10);
// console.log(chat10);
// var sentence = "I love JavaScript and JavaScript is awesome";

// var firstrReplace = sentence.replace("JavaScript", "coding");
// console.log(firstReplace);

// var replaceAllJS= sentence.replaceAll("Javascript", "JS");
// console.log(replaceAllJS);

// // var replAcAalljs2 = sentence.replace(/JavaScript/g,"JS");
// // console.log(replAcealljs2);

// var replAceAwesome =sentence.replace("awesome","AWESOME")
// console.log(replAceAwesome);


// var num=123.456789;
// num.toFixed(2);
// Math.round(num);
// Math.floor(num);
// Math.ceil(num);
// num.toFixed(4);
// var num=123.456789;
// console.log(num. toFixed(2));
// console.log(Math.round(num));
// console.log(Math.floor(num));
// console.log(Math.ceil(num));
// console.log(num.toFixed(4));

// const randomInt = Math.floor(Math.random() * 100) + 1;
// console.log(randomInt);

// const randomDecimal = Number(Math.random().toFixed(3));
// console.log(randomDecimal);

// const randomRange = Math.floor(Math.random() * (70 - 50 + 1)) + 50;
// console.log(randomRange);



// Number("123");
// parseFloat("45.67");
// String(789);
// var result= Boolean("true");
// typeof result;



// var now = new Date();
// var year =now.getfullYear();
// var month =now.getMonth();
// var day =now.getDate();
// console.log(year: {year}, month: {month}, day: {day});
// var hours =now.getHours();
// console.log(hours(24));

// var formattedDate = {year} - { String(month+1).padStart(2,  '0')
// }-{String(day).padStart(2,  '0')};
// console.log(formatted:  {formattedDate});

// var xmas2024= new Date(2024,11,25);
// console.log(SpecificDate:${xmas2024.toDateString()});


// function Clculate(num1, num2, operation) {
//     if (operation === "+") {
//         return num1 + num2;
//     } else if (operation === "-") {
// return num1 - num2;
//     } else if (operation === "*") {
//         return num1 * num2;
//     } else if (operation === "/") {
//         if(num1===0){
//             return "Error: Division by zero";}
//             return num1 / num2;
//          } else {
//              } return "Invalid operation";
//             }
//             console.log(celculate(10, 5, "+"));
//             console.log(celculate(10, 0, "/"));
            
//  var globalcounter = 0;
//  function incrementCounter() {
// var globalcounter=0; 
//  globalcounter++;
// window.globalcounter++;
// console.log("function ke ander(local):"+globalcounter);}
// console.log("---phli bar call---");
// incrementCounter();
// console.log("---dusri bar call---");
// incrementCounter();
// console.log("function ke bahar(global total ):"+globalcounter);

// var daynumber =3;
// var dayName;
// switch (daynumber) {
//     case 0:
//         dayName = "sunday";
//         break;
//     case 1:
// dayName= "monday";
//         break;
//         case 2:
// dayName ="tuesday";
//     break;
//     case 3:
//     dayName ="wednesday";
//     break;
//     case 5:
//         dayName="friday";
//         break;
//         case 6:
//             dayName ="Saturday";
//             break;
//             default:
//                 dayName = "Invalid number . please enter 0-6.";
//                 console.log(dayName);
                
// }
   


// var count = 10;
// while (count >= 1) {
//     console.log(count);
//     count--;
// }
// console.log("Blast off");
// var n= 5;
// var factorial = 1;

// while (n > 0) {
// factorial*=n;
// n--;    
// }
// console.log("factorial of 5 is" +factorial);

// var enteredpasseord ="";
// var attempts= 0;
// const correctpassword ="secret123";
// do{
//     enteredpasseord =prompt("Enter your passoword");
//     attempts++;
//     if (enteredpasseord ===correctpassword) {
//         console.log("Access Granted");
//         break;
//     }
// }while (attempts=== 5 &&  enteredpasseord !==correctpassword) {
//     console.log("Too many attemps. locked out.");
// }

// var numbers =[12, 45, 78, 23, 56, 89,34, ];
// var max =numbers[0];
// for (let i =i; i < numbers.lenght; i++) {
//     if (numbers[i]> max) {
//         max = numbers[i];
//     }
// }
// console.log("Maximum value: " + max);
// var sum = 0;
// for (let i = 0; i < numbers.length; i++) {
//     sum += numbers[i];
// }var average = sum / numbers.length;
// console.log("average:", average);
// var greaterThan50=[];
// for (let i = 0; i < numbers.length;i++) {
// if(numbers[i] > 50){
// greaterThan50.push(numbers[i]);
// }
// }
// console.log("numbers > 50:",greaterThan50);
// var reversedArray = [];
// for (let i = numbers.length- 1; i >=0;i--) {
//     reversedArray.push(numbers[i]);
// }
// console.log("Reversed Array :", reversedArray);

function handleClick() {
    var inputElement = document.getElementById("username");
    var username =inputElement.ariaValueMax;
    if (username.trim()===""){
        alert("please enter a username");
    }else{
        var greetingParagraph =document.getElementById("greeting");
        greetingParagraph.textContent ="Welcome," + username + "!";
        inputElement.value="";
    }
}
<input type="text" id="username" placeholder="Enter your neme">
<button onclick="handleClick()">Greet Me </button>
<p id="greeting"></p>