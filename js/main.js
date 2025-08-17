// 1- Write a program that allow to user enter number then print it

// var userNumber = window.prompt('enter number')
// console.log(userNumber)


// ======================


// 2-Write a program that take number from user then print yes if that number can divide by 3
// and 4 otherwise print no

// var userNumber = window.prompt("enter number")
// userNumber = Number(userNumber);

// if (userNumber % 3 === 0 && userNumber % 4 === 0) {
//     console.log(true);
// } else {
//     console.log(false);
// }


// =================


// 3-Write a program that allows the user to insert 2 integers then print the max


// var userNum1 = window.prompt("enter first number")
// var userNum2 = window.prompt("enter second number")
// if(userNum1 > userNum2){
//     console.log(userNum1)
// }
// else if(userNum1 < userNum2){
//     console.log(userNum2)
// }

// else{
//     console.log(false);

// }


// ====================




// 4-4- Write a program that allows the user to insert an integer then print negative if it is negative number otherwise print positive.

// var userNumber = window.prompt("enter number")

// if(userNumber < 0){
//     console.log("negative")
// }

// else{
//     console.log("positive");

// }

// ===========


// 5-Write a program that take 3 integers from user then print the max element and the min element.


// var a = Number(prompt("Enter first number:"))
// var b = Number(prompt("Enter second number:"))
// var c = Number(prompt("Enter third number:"))


// var max = a
// var min = a


// if (b > max) {
//     max = b
// }
//  else if (c > max) {
//     max = c
// }


//  else if (b < min) {
//     min = b
// }
//  else if (c < min) {
//     min = c
// }

// console.log("Max = " + max)
// console.log("Min = " + min)

// =========

// 6- Write a program that allows the user to insert integer number then check If a number is oven or odd

// var userNumber = Number(prompt("enter number"))

// if(userNumber % 2 ==0){
//     console.log("even");

// }

// else{
//     console.log("odd");

// }


// ===========


// 7-Write a program that take character from user then if it is vowel chars (a,e,I,o,u) then print vowel otherwise print consonant

// var userChar = window.prompt("enter character")

// if (userChar === "a" ||
//     userChar === "e" ||
//     userChar === "i" ||
//     userChar === "o" ||
//     userChar === "u") {
//     console.log("vowel")
// }
// else {
//     console.log("constant")
// }

// ============


// 9- Writeaprogramthat allowsusertoinsertintegerthenprintallnumbers between1 to that’s number


// var userNumber = Number(prompt("Enter an integer:"));

// for (var i = 1; i <= userNumber; i++) {
//     console.log(i);
// }


// 10- Write a program that allows userto insert integerthen print a multiplication table up to 12.

// var userNumber = Number(prompt("Enter an integer:"));

// for (var i = 0; i <= 12; i++){
//     console.log( (userNumber * i));

// }



// ==============


// 11- Writeaprogramthatallowstousertoinsertnumberthenprintallevennumbers between 1 to this number

// var userNumber = Number(prompt("Enter an integer:"))
// for (var i = 1; i <= userNumber; i++) {
//     if (i % 2 == 0){
//         console.log(i);

//     }
// }

// ===============


// 12-Writeaprogramthattaketwointegersthenprintthepower


// var userNum1 = Number(prompt("Enter the base number:"))
// var userNum2 = Number(prompt("Enter the exponent:"))
// function getPower() {


//     var power = userNum1 ** userNum2

//     console.log(power);

// }

// getPower();

// =============


// 12- Write a program to enter marks of five subjects and calculate total, average and percentage.

// var a = Number(prompt("Enter the grade:"));
// var b = Number(prompt("Enter the grade:"));
// var c = Number(prompt("Enter the grade:"));
// var d = Number(prompt("Enter the grade:"));
// var e = Number(prompt("Enter the grade:"));

// var Total = a + b + c + d + e;
// var marks = 5 * 100;

// function getTotal() {
//     console.log(Total);
// }

// function getAverage() {
//     var average = Total / 5;
//     console.log( average);
// }

// function getPercentage() {
//     var percent = (Total / marks) * 100;
//     console.log( percent );
// }

// getTotal();
// getAverage();
// getPercentage();

// ====================



// 13-Write a program to input month number and print number of days in that month.

// var month = Number(prompt("Enter month number (1-12):"));

// switch (month) {
//     case 1: case 3: case 5: case 7: case 8: case 10: case 12:
//         console.log("Days in Month: 31");
//         break;
//     case 4: case 6: case 9: case 11:
//         console.log("Days in Month: 30");
//         break;
//     case 2:
//         console.log("Days in Month: 28 or 29 ");
//         break;
//     default:
//         console.log("Invalid Month Number");
// }


// ========


// 14- 

// var physics = Number(prompt("Enter marks for Physics:"));
// var chemistry = Number(prompt("Enter marks for Chemistry:"));
// var biology = Number(prompt("Enter marks for Biology:"));
// var mathematics = Number(prompt("Enter marks for Mathematics:"));
// var computer = Number(prompt("Enter marks for Computer:"));

// var total = physics + chemistry + biology + mathematics + computer;
// var percentage = (total / 500) * 100;

// console.log("Total Marks = " + total);
// console.log("Percentage = " + percentage + "%");

// if (percentage >= 90) {
//     console.log("Grade A");
// } else if (percentage >= 80) {
//     console.log("Grade B");
// } else if (percentage >= 70) {
//     console.log("Grade C");
// } else if (percentage >= 60) {
//     console.log("Grade D");
// } else if (percentage >= 40) {
//     console.log("Grade E");
// } else {
//     console.log("Grade F");
// }


// ==========


// 15-
// var month = Number(prompt("Enter month number (1-12):"));

// switch (month) {
//     case 1: case 3: case 5: case 7: case 8: case 10: case 12:
//         console.log("31 days");
//         break;
//     case 4: case 6: case 9: case 11:
//         console.log("30 days");
//         break;
//     case 2:
//         console.log("28 or 29 days (Leap year)");
//         break;
//     default:
//         console.log("Invalid month number");
// }


// 16-

// var ch = prompt("Enter a single alphabet:").toLowerCase();

// switch (ch) {
//     case "a":
//     case "e":
//     case "i":
//     case "o":
//     case "u":
//         console.log("Vowel");
//         break;
//     default:
//         console.log("Consonant");
// }


// 17-
//  var a = Number(prompt("Enter first number:"));
// var b = Number(prompt("Enter second number:"));

// switch (true) {
//     case (a > b):
//         console.log(a + " is maximum");
//         break;
//     case (b > a):
//         console.log(b + " is maximum");
//         break;
//     default:
//         console.log("Both are equal");
// }


// 18-

 
// var num = Number(prompt("Enter a number:"));

// switch (num % 2) {
//     case 0:
//         console.log("Even");
//         break;
//     case 1:
//     case -1: // for negative odd numbers
//         console.log("Odd");
//         break;
// }


// 19-

// var num = Number(prompt("Enter a number:"));

// switch (true) {
//     case (num > 0):
//         console.log("Positive");
//         break;
//     case (num < 0):
//         console.log("Negative");
//         break;
//     case (num === 0):
//         console.log("Zero");
//         break;
// }


// // 20-

// var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));
// var op = prompt("Enter operator (+, -, *, /):");

// switch (op) {
//     case "+":
//         console.log("Result = " + (num1 + num2));
//         break;
//     case "-":
//         console.log("Result = " + (num1 - num2));
//         break;
//     case "*":
//         console.log("Result = " + (num1 * num2));
//         break;
//     case "/":
//         if (num2 !== 0) {
//             console.log("Result = " + (num1 / num2));
//         } else {
//             console.log("Division by zero not allowed");
//         }
//         break;
//     default:
//         console.log("Invalid operator");
// }


