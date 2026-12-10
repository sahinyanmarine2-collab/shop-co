//Elqagrman operatorner:
// alert()-elqagrume tvyalner@  brauzerinor potuhani mej
// document.write()-elqagrume tvyalner@ brauzeri eji skzbic
// console.log()-elqagrume tvyalner@ console patuhanum




// Matemitakakan gorcoxutyunner
// +:gumarum
// -:hanum
// *:bazmapatkum
// /:bajanum
// **:astichan bardzracnel
// %:bajanel mnacordov
// >:meci nshan
// <:poqri nshan
// >=:Mec kam havasar
// <=:Poqr kam havasar
// =:veragrum
// ==:havasarutyun(hamematuutyan mejen drvum miayn arjeqner@ )
// let a = 5;
// let b = 7;
// console.log(a == b);//true

// // ===:xist havasarutyun(hamematutyan mej en drvum ev arjeqner@ ev tiper@)
// let a = 5;
// let b = "7";
// console.log(a === b);//False

// !:jxtum
// !=:havasar che
// !==:xist havasar che
// console.log(5 ** 4)//625
// console.log(8 / 2)//4
// console.log(8 % 3)//2
// console.log(8 / 3)//2,6...

// Popoxakanner
/* Popoxakan@ voroshaki anun unecox hishoxutyan taracqe,
vori mej karoxen pahvel tarber tipi tvyalner */
// Popoxakanneri anvan hamar naxatesvac kannoner
// 1.Popoxakani anun@ chi  kara sksvi tvov
// 2.Popoxakani anun@ chi karox sksvel mecatarov
// 3.Simvolneric miayn $ ev _nshannerov karoxe sksvel  ev chi karox  parunakel bacat
// 4.Popoxakani anun@ chi karox linel inch vor keywbord (aysinqn aynpisi anun
//      vorn arden ogtagorcvume lezvi mej orinak alert)
// 5.Ete popoxakani anun@ kazmvace mi qani bareric, ogtvumenq CamelCase
// metodic (sksumenq poqratarov,heto yuraqanchyur bari arajin tar@ mecatar
//     ,myFirstWork
// )

// 1:let
// let anun= arjeq;
// let a = 5;
//a = 10;//10
// console.log(a);//10
// let a;
// a = 5;


// 2:var
// var a = 5;
// var a = 10;
// console.log(a);

// 3:const
// const a = 10;
// a = 15;
// console.log(a);

// Tvyalneri Tiper/Data Types
// typeof

// 1:Number
// Tvayin  tip
// let a = 5;
// console.log(typeof);
// 2: String
// a:''
// b:""
// c:``//Esc-i taki nshan
// let x = `Karen`;
// console.log(x);

// let x = "Karen";
// console.log(x);

// let x = 'Karen';
// console.log(x);
// console.log(5 + 5 + "5" + 5 + 5);//10555
// console.log(5 - "3");
// console.log(5 * "5");
// console.log(5 / "2");

// console.log(5 < "3a");
// console.log("5" < "abcd");
// erb erku koxmern el string en ,javascript@ tiv chi dardznum,
// hamematvum en arajin tarer@ qani vor "5" arjeq@ Unicodum 53 isk "a"arjeq@ 97,apa talise true
// eli hnaravor tarberakner bolor@ grel


// 3: Boolean
// true-chshmarit
// false-sxal


// 4: Undefined
// Undefined-@ haytararvac popoxakani bacakayox arjeqne,kam chaytararvac popoxakani
// tip@
// let a;
// console.log(a);
// console.log(typeof x)
//NAN-not a number

// 5: Null
// console.log(null<0);//false
// console.log(null>=0);//true
// console.log(null<=0);//true




// 6: Object



// 7: Function
// 8: Symbol
// 9: BigInt

// Tnayin arajadranqner
// Varjutyun 1
// let num1 = 3;
// alert(num1);

// Varjutyun 2
// let a = 10;
// let b = 2;
// console.log(a + b);
// console.log(a - b);
// console.log(a / b);
// console.log(a * b);

// Varjutyun 3
// let c = 15;
// let d = 2;
// let result = c + d;
// console.log(result);

// Varjutyun 4
// let e = 10;
// let f = 2;
// let g = 5;
// console.log(e + f + g);

// Varjutyun 5
// let a1 = 17;
// let b1 = 10;
// let c1 = a1 - b1;
// let d = 7;
// let result2 = c1 + d;
// alert(result2);


// || -kam-veradardznum e true ete gone mek@  true e,veradarznume false ete
// erku koxmernel false en
// && -ev-veradarznum e true ete erku koxmum true e ,veraddarznum e false ete
// gone mek hat ka false


// //Mutqagrman Operator-prompt
// let a = +prompt("Enter your age")
// console.log(a + 5)
// console.log(+"Artur");
// console.log(NaN + 5);
// console.log(Number("5"));
// console.log(typeof a);


// let name = prompt("Enter your name")
// let age = prompt("Enter your age")
// console.log("My Name is " + name + "I am "
//     + age + "years old");
// console.log(`My Name is ${name}` `i am ${age} ` `years old`);

// |||Tnayin arajadranqner
// ---Varjutyun 1---
// let name = prompt("Enter your name");
// let age = prompt("Enter your age");

// alert(`My name is ${name}, I am ${age} years old`);

//---Varjutyun 2---
// let birthYear = prompt("Enter your birth year");

// let age = 2026 - birthYear;

// alert(`You are ${age} years old`);

//---Varjutyun 3---
// let age = prompt("Enter your age");

// let days = age * 365;

// console.log(`Your age in days is ${days}`);

//Paymani operator
//1. if...else
// let a = +prompt("Greq tiv")
// if (a > 100) {
//     console.log("Tiv@ mece 100ic");

// } else {
//     console.log("Tiv@ poqre 100ic");

// }
// let tariq = 630;
// if (tariq < 18 && tariq > 0) {
//     console.log("Duq anchapahas eq");

// } else if (tariq >= 18 && tariq <= 63) {
//     console.log("Duq chapahaaseq ");

// } else if (tariq > 63 && tariq <= 110) {
//     console.log("Duq thoshakaru eq");

// } else {
//     console.log("Nman tariq goyutyun chuni ");

// }

// let tariq = 75;
// if(tariq<0 && tariq<110){
// if(tariq<18){
//     console.log("Anchapahas");

// }else if(tariq>=18 && tariq<=63){
//     console.log("Chapahas");

// }else{
//     console.log("Toshakaru");

// }
// }else{
// console.log("Nman tariq goyutyun chuni ");
// }


// Tnayin arajadranq --------
// ---Varjutyun 1---
// let a = 0;
// if (a == 0) {
//     console.log("True");

// } else {
//     console.log("False");

// }
// // ---Varjutyun 2---
// let a2 = 1;
// if (a2 > 0) {
//     console.log("True");

// } else {
//     console.log("False");

// }
// // ---Varjutyun 3---
// let a3 = -5;
// if (a3 < 0) {
//     console.log("True");

// } else {
//     console.log("False");
// }
// // ---Varjutyun 4---
// let a4 = 0;

// if (a4 >= 0) {
//     console.log("True");
// } else {
//     console.log("False");
// }
// // ---Varjutyun 5---
// let a5 = -1;

// if (a5 <= 0) {
//     console.log("True");
// } else {
//     console.log("False");
// }

// //---Varjutyun 6---
// let a6 = 7;

// if (a6 != 0) {
//     console.log("True");
// } else {
//     console.log("False");
// }


// //---Varjutyun 7---
// let a7 = 'test';

// if (a7 == 'test') {
//     console.log("True");
// } else {
//     console.log("False");
// }


// //---Varjutyun 8---
// let a8 = "1";

// if (a8 === "1") {
//     console.log("True");
// } else {
//     console.log("False");
// }


// //---Varjutyun 9---
// let a9 = 3;

// if (a9 > 0 && a9 < 5) {
//     console.log("True");
// } else {
//     console.log("False");
// }


// //---Varjutyun 10---
// let a10 = 2;

// if (a10 == 0 || a10 == 2) {
//     a10 += 7;
// } else {
//     a10 /= 10;
// }

// console.log(a10);



// //---Varjutyun 11---
// let a11 = 1;
// let b11 = 5;

// if (a11 <= 1 && b11 >= 3) {
//     console.log(a11 + b11);
// } else {
//     console.log(a11 - b11);
// }



// //---Varjutyun 12---
// let a12 = 5;
// let b12 = 10;

// if ((a12 > 2 && a12 < 11) || (b12 >= 6 && b12 < 14)) {
//     console.log("True");
// } else {
//     console.log("False");
// }


// let x = prompt("...")
// let y = prompt("...")
// let z = prompt("...")

// if (x > y) {
//     console.log("x")
// } else if (y > z) {
//     console.log("y");

// } else {
//     console.log("z");

// }
// let year = +prompt("Enter year")
// if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
//     alert("Nahanj tarie")
// } else {
//     alert("Nahanj tari che")
// }
// let r =+prompt("")
// let pi =3.14
// let s =pi*(r**2)

// let a = +prompt()
// let b = +prompt()
// let c = +prompt()
// let perimeter = (a + b + c)
// alert("Erankyan paragic@" + perimeter)

// let a1=+prompt()
// let number = +prompt()
// if (number % 5 == 0 && number % 3 == 0) {
//     console.log(bajanarare)
// } else {
//     console.log;

// }

// let a = Number(prompt("Մուտքագրիր a-ն"));
// let b = Number(prompt("Մուտքագրիր b-ն"));
// let c = Number(prompt("Մուտքագրիր c-ն"));

// if (a === 0) {
//     alert("Սա քառակուսային հավասարում չէ, որովհետև a = 0");
// } else {
//     let D = b * b - 4 * a * c;

//     if (D > 0) {
//         let x1 = (-b + Math.sqrt(D)) / (2 * a);
//         let x2 = (-b - Math.sqrt(D)) / (2 * a);

//         alert(`D = ${D}\n Երկու տարբեր արմատներ:\nx1 = ${x1}\nx2 = ${x2}`);
//     }
//     else if (D === 0) {
//         let x = -b / (2 * a);

//         alert(`D = ${D}\nՄեկ արմատ:\nx = ${x}`);
//     }
//     else {
//         alert(`D = ${D}\nԻրական արմատներ չկան`);
//     }

//     if (b === 0) {
//         alert("b = 0 ⇒ հավասարումը ունի ax² + c տեսքը");
//     }

//     if (c === 0) {
//         alert("c = 0 ⇒ հավասարումը ունի ax² + bx տեսքը");
//     }

//     if (b === 0 && c === 0) {
//         alert("b = 0 և c = 0 ⇒ հավասարումը ունի ax² = 0 տեսքը, արմատը x = 0");
//     }
// }

// Number();
// String();
// Boolean();
// let x;
// if (Number(a) === a || a === 0) {
//     if (Number(b) == b && b != 0) {
//         x = -c / b;
//         console.log(x);

//     }
// }
// if (Number(a) === a || a === 0 && Number(b) == b && b === 0 && Number(c) === c && c == 0) {
//     console.log("Lucum chka");
// }

// Math gradaran
// console.log(Math.PI)
// console.log(Math.E)
// console.log(Math.sqrt)
// console.log(Math.round(4.5));
// console.log(Math.ceil(4.00001));
// console.log(Math.abs(-8));
// console.log(Math.cbrt);


//Cikler
// 1.Naxapaymanov, while
// 2.Hetpaymanov,while
// 3.Parametrov,for


// for (let i = 0; i <= 10; i++) {
//     if (i % 2 == 0)
//         console.log(i);
// }
// const alfa = [1, 2, 3, 4, 5, 6]
// for (let i = 0; i < 6; i++) {
//     console.log(alfa[i]);

// }
// let arr = [1, 2, 9, 8, 7]
// let max = arr[0]
// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > max) {
//         max = arr[i]
//     }
// }
// console.log(max);

// let arr = [1, 2, 9, 8, 7];
// let sum = 1;
// for (let i = 1; i < arr.length; i++) {
//     sum *= arr[i]
// }
// console.log(sum);

// let number = 13
// sum = 0
// while (number > 0) {
//     let digit = number % 10
//     sum += digit
//     number = Math.floor(number / 10)
// }
// console.log(sum);

// let n = Number(prompt("mutqagreq tiv@"));
// let fact = 1;
// for (let i = 1; i <= n; i++) {
//     fact *= i
// }
// console.log(fact);


// let arr = [1, 3, 55, 7, 88, 9, 100];

// let max = arr[0];
// let min = arr[0];

// let i = 1;

// while (i < arr.length) {

//     if (arr[i] > max) {
//         max = arr[i];
//     }

//     if (arr[i] < min) {
//         min = arr[i];
//     }

//     i++;
// }

// console.log("Mecaguyn tarr =", max);
// console.log("Poqraguyn tarr =", min);



// let arr = [10, 20, 30, 40, 50];

// let sum = 0;
// let i = 0;

// while (i < arr.length) {
//     sum += arr[i];
//     i++;
// }

// let average = sum / arr.length;

// console.log("Mijin tvabanakan =", average);

// let n = 6;

// let factorial = 1;
// let i = 1;

// while (i <= n) {
//     factorial *= i;
//     i++;
// }

// console.log("Factorial =", factorial);

//Array simple methods
// push() add new element,no require
//unshift() add new element first
//shift() delete one element first
//Pop() delete one element last

//loops operators
//break;
//continue;

//o1 -one loop
// const arr = [1, 2, 4, "fh", "true"]
// arr.push("item", "item2")
// let newElement = arr.push("rfgh")//return loop length
// console.log(newElement);


// const arr = [1, 2, 4, "fh", "true"]
// arr.unshift("item 1", "item2")
// console.log(arr.unshift("fghj"));//return arr.length

// const arr = [1, 2, 4, "fh", "true"]
// let item=arr.shift("item 1")
// console.log(item);

// const arr = [1, 2, 4, "fh", "true"]
// let lastItem = arr.pop()
// // console.log(lastItem)


// for (let i = 1; i <= 10; i++) {


//     if (i === 4) {
//         continue;
//     }

//     console.log(i);
// }


// const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// let sum = 0;
// let i = 0;

// while (i < arr.length) {
//     sum += arr[i];
//     i++;
// }

// let average = sum / arr.length;

// console.log("Mijin tvabanakan =", average);

// let arr = [1, 2, 3, 4, 5]
// arr.push(1);
// arr.unshift(7);

// let i = 0;
// let sum = 0;
// while (i < arr.length) {
//     sum += arr[i]
//     i++
// }
// console.log(sum);

// let num = 1234;
// let str = String(num)
// sum = 0
// for (let i = 0; i < str.length; i++) {
//     sum += Number(str[i])
// }
// console.log(sum);

// let money = +prompt()
// let bills = [100, 75, 50, 25, 20, 5, 1]
// for (let i = 0; i < bills.length; i++) {
//     let count = Math.floor(money / bills[i])

//     if (count > 0) {
//         console.log(bills[i], count);
//         money %= bills[i]

//     }

// }

// let money = +prompt()
// let bills = [100, 75, 50, 25, 20, 5, 1]
// let i = 0
// while (i < bills.length) {
//     let count = Math.floor(money / bills[i])

//     if (count > 0) {
//         console.log(bills[i], count);


//     } i++
//     money %= bills[i]
// }

// let arr = [100, 75, 50, 25, 5, 1]
// arr.push(100)
// arr.shift()
// console.log(arr)

//  let arr = [100, 75, 50, 25, 5, 1] //achoxe te nvazox
// let isSorted=true
// for(let i=0;i<arr.length;i++){
//     if(arr[i]<arr[i-1]){
//         isSorted=false
//     }
// }
// console.log(isSorted);


// let arr = [100, 75, 50, 25, 5, 1]//gtnel arajin tiv@ vor mece 5ic
// for (let i = arr.length; i > 0; i--) {
//     if (arr[i] > 5) {
//         console.log(arr[i]);
//         break

//     }
// }


//BUBLE SORTING EXAMPLES
// function bblSort(arr) {
//     for (var i = 0; i < arr.length; i++) {
//         for (var j = 0; j < (arr.length - i - 1); j++) {
//             if (arr[j] > arr[j + 1]) {
//                 var temp = arr[j]
//                 arr[j] = arr[j + 1]
//                 arr[j + 1] = temp
//             }
//         }
//     }
// }
// const arr = [234, 43, 55, 63, 5, 6, 235, 547];
// bblSort(arr)



// const arr = [1, 23, 46, 5, 67, 89];
// for (let i = 0; i < arr.length; i++) {
//     for (let j = 0; j < arr.length - i - 1; j++) {
//         if (arr[j] > arr[j + 1]) {
//             let temp = arr[j];
//             arr[j] = arr[j + 1];
//             arr[j + 1] = temp;
//         }
//     }
// }
// console.log(arr);


// const arr = [1500, 300, 500, 899]
// let max = Infinity;
// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < min) {
//         min = arr[i]
//     }
// }

// let number = +prompt();
// for (let i = 1; i <= number; i++) {
//     for (let j = 1; j <= number; j++) {
//         console.log(`${i} * ${j}=${i * j} `);


//     }
//     console.log(".........");
// }

// let products = [1200, 900, 400, 500];

// for (let i = 0; i < products.length - 1; i++) {

//     let total = products[i] + products[i + 1];

//     if (total > 2000) {
//         total = total - (total * 10 / 100);
//     }

//     console.log(total);
// }




// const market = ["a", "b", "c", "d", "e"];
// const alfa = ["c", "e"];

// let result = [];

// for (let item of market) {
//     if (!alfa.includes(item)) {
//         result.push(item);
//     }
// }

// console.log(result);


// const market = ["a", "b", "c", "d", "e"];
// const alfa = ["c", "e"];

// let result = [];

// for (let i = 0; i < market.length; i++) {
//     let found = false;

//     for (let j = 0; j < alfa.length; j++) {
//         if (market[i] === alfa[j]) {
//             found = true;
//             break;
//         }
//     }

//     if (found === false) {
//         result.push(market[i]);
//     }
// }

// console.log(result);


// const alfa = [1, 2, 3];
// const beta = [3, 4, 5];

// let result = [];

// for (let i = 0; i < alfa.length; i++) {
//     for (let j = 0; j < beta.length; j++) {
//         if (alfa[i] === beta[j]) {
//             result.push(alfa[i]);
//         }
//     }
// }

// console.log(result);

// const users = [
//     [8, 15],
//     [8, 15],
//     [3, 9],
//     [4, 18]
// ];

// let max = users[0][1];
// let index = 0;

// for (let i = 1; i < users.length; i++) {
//     if (users[i][1] > max) {
//         max = users[i][1];
//         index = i;
//     }
// }

// console.log("Ամենաշատ աշխատողը:", users[index]);


//MATRICNERI BOLOR ANDAMNERI GUMARUM
// const matric = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ]
// let sum = 0
// for (let i = 0; i < matric.length; i++) {
//     for (let j = 0; j < matric.length; j++) {
//         sum += matric[i][j]
//     }
// }

// console.log(sum);



// Matricneri glxavor ankyunagic
// const matric = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ]
// let sum = 0
// for (let i = 0; i < matric.length; i++) {
//     sum += matric[i][3 - i - 1]
// }
// console.log(sum);

// }
// const matrix = [
//     [1, 2],
//     [4, 5]
// ]
// for (let i = 0; i < matrix.length; i++) {
//     for (let j = 0; j < matrix[i].length; j++) {
//         console.log(matrix[i][j]);

//     }
// const matric = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ]
// for (let i = 0; i < matric.length; i++) {
//     for (let j = 0; j < matric[i] < length; j++) {
//         if (matric[i][j] % 2 != 0) {
//             count++;
//         }
//     }
// }
// console.log(count);


// const matric = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ]

// for (let j = 0; j < matric[0].length; j++) {
//     let sum = 0
//     for (let i = 0; i < matric.length; i++) {
//         sum += matric[i][j]
//     }
//     console.log(sum);
// }

// i-- > 0, 1, 2
// j-- > 0, 1, 2
// i = 0 j = 0 j = 1 j = 2


// const matric = [
//     [1, 2],
//     [4, 5],
//     [7, 8]
// ]
// let result = []
// for (let i = 0; i < matric[0].length; i++) {
//     result[i] = [];
//     for (let j = 0; j < matric.length; j++) {
//         result[i][j] = matric[j][i]
//     }
// }
// console.log(result);


// const matric = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ]
// for(let i=0;i<matric.length;i++){
//     let space=" "
//     for(let j=0; j<matric[i].length){
//         if(j>=i){



//         }
//     }
// }


// const matric = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9],
//     [4, 7, 8]
// ]determinant hashvel


//FALSE ARJRQNER
// 1:0
// 2:""
// 3:NaN
// 4:null
// 5:undefined

// if (undefined) {
//     console.log("if block");

// } else {
//     console.log("else block");

// }

//Cikler
// 1.Naxapaymanov
// while(payman){
//     gorcoxutyun
//     interacia
// }
// 2.Hetpaymanov
// do{
//     gorcoxutyun
//     interacia
// }
// while(payman)

// )
// 3.Parametrov
// for(skizb;payman ;iteracia){
//     gorcoxutyun
// }
// let i=0;
// while(i<=1o){
//     i++;
//     console.log(i);

// }

// for (let i = 0; i <= 10; i++) {
//     console.log(i);

// }

// let a = 5;

// console.log(a++ - --a + a++ + a-- + a++ - a--);
// console.log(a);



// for (let i = 0; i <= 5; i++) {
//     for (let j = 0; j <= 0; j++) {
//         console.log(j);

//     }


// }

//zangvacner
// zangvac@ tarber tiper unecox tarreri havaqacue,
// vortex yuraqanchyur
//  tarr myusic tarbervume hertakan hamarov `indeqsov.

// let arr = [1, 2, 3, 4, 5, 6]
// let sum = 0
// for (let i = 0; i < arr.length; i++) {
//     sum += arr[i]


// }
// console.log(sum);


// <<Tnayinner>>
// 1....
// for (let i = 1; i <= 5; i++) {
//     let str = "";
//     for (let j = 1; j <= i; j++) {
//         str += i
//     }
//     console.log(str);

// }

// for (let i = 1; i <= 5; i++) {
//     let str = "";
//     for (let j = 1; j <= i; j++) {
//         str += i;
//     }
//     console.log(str);

// }

// 2...
// for (let i = 4; i >= 1; i--) {
//     let str = "";
//     for (let j = 1; j <= i; j++) {
//         str += i
//     }
//     console.log(str);

// }
// for (let i = 1; i <= 5; i++) {

//     let str = "";

//     let num = i * 2 - 1;

//     for (let j = 1; j <= i; j++) {
//         str += num;
//     }

//     console.log(str);
// }
// // 3...
// for (let i = 5; i >= 1; i--) {
//     let str = "";
//     for (let j = 1; j <= i; j++) {
//         str += "*"
//     }
//     console.log(str);

// }

// for (let i = 3; i >= 1; i--) {
//     let str = "";
//     for (let j = 1; j <= i; j++) {
//         str += "*"
//     }
//     console.log(str);

// }
// for (let i = 2; i <= 4; i++) {
//     let str = "*";
//     for (let j = 2; j <= i; j++) {
//         str += "*"
//     }
//     console.log(str);

// }

// for (let i = 1; i <= 5; i++) {
//     let str = "";
//     for (let j = 1; j <= i; j++) {
//         str += "*"
//     }
//     console.log(str);

// }
// for (let i = 5; i >= 1; i--) {
//     let str = "";
//     for (let j = 1; j >= 1; j++) {
//         str += i
//     }
//     console.log(str);

// }

// for (let i = 4; i >= 1; i--) {
//     str = "";
//     for (let j = 1; j <= i; j++) {
//         str += "*"
//     }
//     console.log(str);

// }
//Tnayin 1
// let a = 5;

// let result = ++a - a-- + a++ + --a - a++ + a--;

// console.log("result =", result);
// console.log("a =", a);

//Tnayin 2
// let a = 5;

// let result = --a - --a + a++ - a-- + ++a - ++a - a--;

// console.log("result =", result);
// console.log("a =", a);


// //Tnayin 3
// let a = 5;

// let result = a-- + ++a - --a - a++ + a-- + ++a - a-- + a;

// console.log("result =", result);
// console.log("a =", a);


//Testayin asxhatanq

// let age = Number(prompt("Mutgagrir tariqt"));

// let hours = age * 365 * 24;

// console.log("Tariq@ jamerov =", hours);

// let birthYear = Number(prompt("Mutqagreq cnndyan taretiv@"));

// let currentYear = new Date().getFullYear();

// let days = 0;

// for (let year = birthYear; year < currentYear; year++) {

//     if (
//         (year % 4 === 0 && year % 100 !== 0) ||
//         year % 400 === 0
//     ) {
//         days += 366;
//     } else {
//         days += 365;
//     }
// }

// console.log("Տարիքը օրերով =", days);



// let start = Number(prompt("Mijakayqi skizb"));
// let end = Number(prompt("Mijakayqi avart"));
// let num = Number(prompt("Tiv"));

// for (let i = start; i <= end; i++) {

//     if (num % i === 0) {
//         console.log(i);
//     }
// }

// let month = Number(prompt("Mutqagreq amis@"));

// if (month === 12 || month === 1 || month === 2) {
//     console.log("Dzmer");
// }
// else if (month >= 3 && month <= 5) {
//     console.log("Garun");
// }
// else if (month >= 6 && month <= 8) {
//     console.log("Amar");
// }
// else if (month >= 9 && month <= 11) {
//     console.log("Ashun");
// }
// else {
//     console.log("Sxal arjeq");
// }
// let r = Number(prompt("Mutqagreq Sharavix@"));

// let area = Math.PI * r * r;
// let length = 2 * Math.PI * r;

// console.log("Makeres =", area);
// console.log("Erkarutyun =", length);


// let arr = [5, 3, 2, 7, 4, 8, 6, 1];

// let product = 1;

// for (let i = 0; i < arr.length; i++) {

//     if (arr[i] % 2 !== 0) {
//         product *= arr[i];
//     }
// }

// console.log(product);


// let arr = [5, 3, 2, 7, 4, 8, 6, 1];

// for (let i = 0; i < arr.length; i++) {

//     if (i % 2 === 0) {
//         console.log(arr[i]);
//     }
// }


// let arr = [5, -3, 2, -7, -4, 8, 6, -1]
// sum = 0
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > 0) {
//         sum += arr[i]
//     }

// }
// console.log(sum);


// let arr = [5, -3, 2, -7, -4, 8, 6, -1];

// let sum = 0;

// for (let i = 0; i < arr.length; i++) {

//     if (arr[i] > 0) {
//         sum += arr[i];
//     }
// }

// console.log(sum);

// let arr = [5, 3, 2, 7, 4, 8, 6, 1];
// let product = 1;
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] === i) {
//         product *= arr[i]
//     }
// }
// console.log(product);



// let arr = [5, 3, 2, 7, 4, 8, 6, 1];

// let product = 1;

// for (let i = 0; i < arr.length; i++) {

//     if (arr[i] === i) {
//         product *= arr[i];
//     }
// }

// console.log(product);


// let arr = [10, 20, 30, 50, 235, 3000];

// for (let i = 0; i < arr.length; i++) {

//     let firstDigit = String(arr[i])[0];

//     if (
//         firstDigit === "1" ||
//         firstDigit === "2" ||
//         firstDigit === "5"
//     ) {
//         console.log(arr[i]);
//     }
// }

// let arr = [10, 20, 30, 50, 235, 3000];
// for (let i = 0; i < arr.length; i++) {
//     let firstDigit = String(arr[i])[0];

//     if (firstDigit === "1" ||
//         firstDigit === "2" ||
//         firstDigit === "5"
//     ) {
//         console.log(arr[i]);

//     }
// }


// let arr = [5, 3, 2, 7, 4, 8, 6, 1];
// let product = 1;

// for (let i = 0; i < arr.length; i++) {

//     if (arr[i] % 2 !== 0) {
//         product *= arr[i];
//     }
// }

// let birthYear = Number(prompt("Mutqagreq cnndyan taretiv@"));

// let currentYear = new Date().getFullYear();

// let days = 0;

// for (let year = birthYear; year < currentYear; year++) {

//     if (
//         (year % 4 === 0 && year % 100 !== 0) ||
//         year % 400 === 0
//     ) {
//         days += 366;
//     } else {
//         days += 365;
//     }
// }

// console.log("Tariq@ orerov=", days);

// // console.log(Date());
// let tari = new Date().getFullYear()
// console.log(tari);



// let birthYear = Number(prompt("Mutqagreq cnndyan taretiv@"));

// let currentYear = new Date().getFullYear();

// let days = 0;

// for (let year = birthYear; year < currentYear; year++) {

//     if (
//         (year % 4 === 0 && year % 100 !== 0) ||
//         year % 400 === 0
//     ) {
//         days += 366;
//     } else {
//         days += 365;
//     }
// }

// console.log("Tariq@ orerov=", days);

// let arr = [5, 3, 2, 7, 4, 8, 6, 1];

// for (let i = 0; i <= arr.length; i++) {

//     if (i % 2 === 0) {
//         console.log(arr[i]);
//     }
// }
// for (let i=5;i>=1;i--){
//     let str="";
//     for(let j=1;j<=i;j++
//     ){
//         row+=i
//     }
// }

//FOR MI CIKLOV
// const maxStars = 5;
// let count = 1;
// let direction = 1; // 1՝ աճ, -1՝ նվազում

// for (let i = 1; i < maxStars * 2; i++) {
//     console.log("*".repeat(count));

//     // Եթե հասել ենք առավելագույնին, փոխում ենք ուղղությունը
//     if (count === maxStars) {
//         direction = -1;
//     }

//     count += direction;
// }

//Burgi patker
// for (let i = 1; i <= 5; i++) {
//     console.log(" ".repeat(5 - i) + "*".repeat(2 * i - 1));

// }
//Shexankyan patker
// for (let i = 1; i <= 5; i++) {
//     console.log(" ".repeat(5 - i) + "*".repeat(2 * i - 1));

// }
// for (let i = 4; i >= 1; i--) {
//     console.log(" ".repeat(5 - i) + "*".repeat(2 * i - 1));

// }
// let start = (prompt("Mijakayqi skizb"));
// let end = (prompt("Mijakayqi avart"));
// let num = (prompt("Tiv"));

// for (let i = start; i <= end; i++) {

//     if (num % i === 0) {
//         console.log(i);
//     }
// }
// let a = "1"
// console.log(++a);,


// <<<<<<<1>>>>>>
//Array method

//Array.from(x)-stexcume zangvac himnvelov poxancvac x tvyali vra :
// let arr = Array.from("ABC")
// console.log(arr);

// Array.of(...x)-stexcume zangvac himnvelov poxancvac x-i tvyalneri vra .
//  voronq karox en linel tarber tiperi
// let arr=Array.of("A",4,5,true)
// console.log(arr);

// Array.isArray(x)-veradarznume true ,ete poxancvac x tvyal@ zangvace ,ev false hakarak depqum
// let arr = [1, 2, 3]
// let str = "String"
// console.log(Array.isArray(arr));
// console.log(Array.isArray(str));

// concat() - naxatesvace mi qani zangvacner irar miacnelu hamar
// let arr1 = [4, 5, 6]
// let arr2 = [7, 8, 9]
// let arr = arr1.concat(arr2);
// console.log(arr);

//at(index)-veradazrznume tvyal indexum gtnvox tarr@,ete index@ bacasakane,hashvark@ katarvume verjic
// let arr = [1, 2, 3, "a", "b", "c"]
// console.log(arr.at(2));
// console.log(arr.at(-2));

// reverse(arr)-naxatescave zangvac@ shrjelu hamar
// let arr = [1, 2, 3]
// console.log(arr.reverse());

// slice(a,b)-naxatesvace zangvacic  entazangvac anjatelu hamar:a-n cuyc talis naxnakan indeqs@ ,
// b-n verjnakan
// let arr=[1,2,3,"A","B"]
// let slicearr=arr.slice(2,4)
// console.log(slicearr);

//   fill(x,s1,s2)-zangvaci s1 ic s2 dirqi bolor andamnerin veragruma x
// let arr = [10, 20, 30, "A", "B", 2]
// arr.fill(1, 2, 6)
// console.log(arr);

//includes(x)-veradzarznume true ete zangvaci mej ka  x tarr
// let arr = [1, 2, 3, "g"]
// console.log(arr.includes(1));

//IndexOf(x)-veradzarznume x tarii arajin handipman indeqs@,ete tarr@ chi linum veradzarznue -1:
// let arr = [1, 2, 3, 4, 1]
// console.log(arr.indexOf(1));

//lastIndexOf(x)-veradzarznume x tarri verjin handipman index@ ,u eli ete chi linum veradzarznume -1
// let arr = [1, 2, 3, 4, 1]
// console.log(arr.lastIndexOf(1));


// <<<<<<<<2>>>>>>>>
//String methodner`
// split()-hnaravorutyune talis maseri bajanel tox@
// ,@st trvac x simvoli,vori ardyunqum stacvume toxayin tipi tarrer parunakox zangvac
// let text = "Hello World"
// let words = text.split(" ")
// console.log(words);

// join(x)-katarume split hakarak gorcoxutyun@
// let arr = ["Hello", "World"]
// let text = arr.join("+")
// console.log(text);

// substring(index1 ,index 2)-naxatesvace teqstic entateqst anjatelu hamar
// let text="Java Script is cool"
// let word=text.substring(2,7)
// console.log(word);

// charAt(x)-veradzarznume x indequm gtnvox tarr@:
// ete nshvac indeqsum tarr  chi haytnabervum veradzarznum e datark tox
// let text="Java Script"
// console.log(text.charAt(5));

// concat()- naxatesvace tarber entateqster irar miacnelu hamar
// let text1 = "arr"
// let text2 = "text"
// let text = text1.concat(text2)
// console.log(text);

// includes(x)-veradazrznume true ete textum ka x entateqst@
// let text = "Hello World "
// console.log(text.includes("Hello"));

// indexOf(x)-varadzarznume x entateqsti arajin handipman index@, ete chka veradzarznume -1:
// let text = "Java Script"
// console.log(text.indexOf("a"));

//lastIndexOf(x)-varadzarznume x entateqsti verjin handipman index@, ete chka veradzarznume -1:
// let text = "Hello World"
// console.log(text.lastIndexOf("o"));

// slice(a,b)- teqstic anjatume entateqst  ev veradardznume a dirqic b
//  dirqn @nkac entateqst,asxhatume nayev bacasakn indeqsberi depqum
// ,hashvark@ katarelov verjic
// let text = "Java Script"
// console.log(text.slice(2, 6));

// let arr = [1, 2, 3, 4, 5, 6];
// let primeArr = [];

// for (let i = 0; i < arr.length; i++) {
//     let num = arr[i];
//     let isPrime = true;

//     if (num < 2) {
//         isPrime = false;
//     } else {
//         for (let j = 2; j < num; j++) {
//             if (num % j === 0) {
//                 isPrime = false;
//                 break;
//             }
//         }
//     }

//     if (isPrime) {
//         primeArr.push(num);
// }
// }

// console.log(primeArr);
// substr(a,n)- texxtic krchatume entatext , sksume a diqric ev vercnelov n hat
// let text = "Hello World"
// console.log(text.substr(2, 5));

// //toLowerCase()-sarqume poqratar
// let text = "barev"
// console.log(text.toLowerCase());


// //toUpperCase()-sarqume mecatar
// let text = "barev"
// console.log(text.toUpperCase());

// <<<Tnayinnner>>>;
//Tnayin 1

// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];
// let arr = arr1.concat(arr2);
// console.log(arr);


//Tnayin 2

// let arr = [1, 2, 3];
// console.log(arr.reverse());

// Tnayin 3

// let arr = [1, 2, 3, 4, 5, 6];
// let slicearr = arr.slice(1, 4);
// console.log(slicearr);

//Tnayin 4

// let arr = [1, 2, 3, 4, 5, 6];

// let newArr = arr.slice(2, 5).reverse();

// console.log(newArr); // [5, 4, 3]

// let arr = [1, 2, 3, 4, 5, 6]
// let slicearr = arr.slice(0, 4)
// console.log(slicearr);

//Tnayin 5

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// arr.splice(3, 3, 3, 3, 3);

// console.log(arr); // [1, 2, 3, 3, 3, 3, 7, 8, 9]
// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// arr.fill(3,2,6)
// console.log(arr);

//Tnayin 6

// let a = [1, 2, 3, 4];

// if (Array.isArray(a)) {
//     console.log(a.reverse());
// } else {
//     console.log(false);
// }

//Tnayin 7

// let str = "Hello world";

// console.log(str.toUpperCase()); // HELLO WORLD

//Tnayin 8

// let str = "Hello world";

// console.log(str.toLowerCase()); // hello world

//Tnayin 9

// let str = "Javascript is cool";

// let word = str.slice(14);

// console.log(word); // cool

//Tnayin 10

// let str = "Javascript is cool";

// if (str.includes("Javascript")) {
//     console.log("Կա Javascript բառը");
// }

// if (str.includes("world")) {
//     console.log("Կա world բառը");
// } else {
//     console.log("Չկա world բառը");
// // }

// let arr = [4, 7, 8, 13, 15, 16, 17, 25]
// let newArr = []
// for (let i = 0; i < arr.length; i++) {
//     let num = arr[i];
//     let isPrime = true;
//     if (num < 2) {
//         isPrime = false
//     } else {
//         for (let j = 2; j < num; j++) {
//             if (num % j === 0) {
//                 isPrime = false;

//             }
//         }
//     }
//     if (isPrime) {
//         newArr.push(num)
//     }
// }
// console.log(newArr);


// tnayinner
// 1.
// let arr = [15, 25, 63, 21, 11];

// let max = arr[0];

// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > max) {
//         max = arr[i];
//     }
// }

// console.log(max); // 63


// 1. 2 exanak
// let arr = [15, 25, 63, 21, 11];

// let max = Math.max(...arr);

// console.log(max); // 63

// 2.
// let arr = [15, 25, 63, 21, 11];

// let min = arr[0];

// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < min) {
//         min = arr[i];
//     }
// }

// console.log(min); // 11


// 2. 2 exanak
// let arr = [15, 25, 63, 21, 11];

// let min = Math.min(...arr);

// console.log(min); // 11

// 3.
// let str = "hello";
// let reversed = "";

// for (let i = str.length - 1; i >= 0; i--) {
//     reversed += str[i];
// }

// console.log(reversed); // olleh

// let str = "hello";

// let reversed = str.split("").reverse().join("");

// console.log(reversed); // olleh


// 4.
// let str = "hello world";
// let vowels = "aeiou";
// let count = 0;

// for (let i = 0; i < str.length; i++) {
//     if (vowels.includes(str[i])) {
//         count++;
//     }
// }

// console.log(count); // 3

//5.
// let str = "ja v a sc rip t";

// let result = str.replaceAll(" ", "");

// console.log(result); // javascript

// 6.
// let str = "hello world this is js";
// let words = str.split(" ");
// let result = "";

// for (let i = 0; i < words.length; i++) {
//     result += words[i][0].toUpperCase() + words[i].slice(1) + " ";
// }

// console.log(result);

// 7.
// let a = "banana";
// let b = "a";

// let count = 0;

// for (let i = 0; i < a.length; i++) {
//     if (a[i] === b) {
//         count++;
//     }
// }

// console.log(count);

// 8.
// let str = "abc123  4 hello";
// let count = 0;

// for (let i = 0; i < str.length; i++) {
//     if (!isNaN(str[i]) && str[i] !== " ") {
//         count++;
//     }
// }

// console.log(count);

// 9.
// let str = "abc123";
// let sum = 0;

// for (let i = 0; i < str.length; i++) {
//     if (!isNaN(str[i]) && str[i] !== " ") {
//         sum += Number(str[i]);
//     }
// }

// console.log(sum);


// 10.
// let str = "abc123";
// let numbers = "";

// for (let i = 0; i < str.length; i++) {
//     if (!isNaN(str[i]) && str[i] !== " ") {
//         numbers += str[i];
//     }
// }

// console.log(numbers);

// 11.
// let str = "abc123";
// let letters = "";

// for (let i = 0; i < str.length; i++) {
//     if (isNaN(str[i])) {
//         letters += str[i];
//     }
// }

// console.log(letters); // abc

// 12.
// let str = "aaxbkbcmcana";
// let result = "";

// for (let i = 0; i < str.length; i++) {
//     if (str.indexOf(str[i]) === str.lastIndexOf(str[i])) {
//         result += str[i];
//     }
// }

// console.log(result); // xkmn


// console.log(result);
// 13.
// let str = "aaxbkbcmcana";
// let count = 0;

// for (let i = 0; i < str.length; i++) {
//     if (str.indexOf(str[i]) === str.lastIndexOf(str[i])) {
//         count++;
//     }
// }

// console.log(count); // 4



// 14.
// let a = "2023-02-08";

// let arr = a.split("-");

// let result = arr[2] + "." + arr[1] + "." + arr[0];

// console.log(result); // 08.02.2023

// 2 exanak
// let a = "2023-02-08"
// console.log(a.split("-").reverse().join("."));


// 15.
// let arr = ["Anna", "Armen", "Arman"];
// let index = -1;

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i][arr[i].length - 1] === "n") {
//         index = i;
//         break;
//     }
// }

// console.log(index);

// 2 exanak
// let arr = ["Anna", "Armen", "Arman"];
// let index = -1;

// for (let i = 0; i < arr.length; i++) {
//     if (arr.endswith("n")) {
//         index = i;
//         break;
//     }
// }

// console.log(index);

// 16.
// let arr = [1, 0, 6, 8, 7, 9, 14, 25];
// let result = [];
// for (let i = 0; i < arr.length; i++) {
//     if ((arr[i] + i) % 2 !== 0) {
//         result.push(arr[i]);
//     }
// }

// console.log(result);

// 17.
// let arr = [2, 3, 4, 5, 6, 7, 8];
// let product = 1;

// for (let i = 0; i < arr.length; i++) {
//     let count = 0;

//     for (let j = 1; j <= i; j++) {
//         if (i % j === 0) {
//             count++;
//         }
//     }

//     if (count > 2) {
//         product *= arr[i];
//     }
// }

// console.log(product);


// 18.
// let arr = [1, 2, 3, 4, 5];

// arr.splice(1, 2);

// console.log(arr);

// 19.
// let arr = [1, 2, 3, 4, 5];

// arr.splice(3, 0, "a", "b", "c");

// console.log(arr);

// 20.
// let arr = [1, 2, 3, 4, 5];

// arr.splice(1, 0, "a", "b");

// arr.splice(6, 0, "c");

// arr.push("e");

// console.log(arr);

//Nor metodner

// let str = 'Armen'
//1.
// console.log(str.endsWith("n"));//true
//2.
// console.log(str.startsWith("A"));//true

// Funkcianer


//<<<Sahmanum>>>
// Funkcian cragravoroxi koxmic stexcvox gorciqe , kodi voroshaki hatvac ,
//  vor@ nkaragrelov mek angam, karoxenq ogtagorcel bazmativ angamner:

//  function anun (parametrer){
//     gorcoxutyun

//  };

//  funkciayi kanch (anun);

// function hello() {
//     console.log("hello");

// }
// hello();

// function message(a) {
//     console.log(a);

// }
// message("hello")

// function gumar(x = 5, y = 6) {
//     return x + y;

// }
// alert(gumar(4, 8))
// console.log(gumar(2, 3))


//Funkciayi tesakner
// 1.Declaration
// function anun (parametrer){
//     gorcoxutyun
// }
// anun()

// // 2.Declaration
// let anun =function(parametrer){
//     gorcoxutyun
// }
// anun()

// let gumar = function (a, b) {
//     return a + b;
// }
// console.log(humar(4, 8));

// 3.Arrow function
// let anun=(parametrer)=>gorcoxutyun

// let gumar = (a, b) => a + b
// gumar(5, 3)

// let fun = x => {
//     if (x % 2 == 0) {
//         return x ** 2
//     }
//     else {
//         return x ** 3
//     }
// }
// console.log(fun(5));


// stexcenq funkcia tanq mail parametrum ete length mece 10 ic ev verjanum e comov kam ru tox ta valid
// ete che invalid
// function checkEmail(mail) {
//     if (
//         mail.length > 10 &&
//         (mail.endsWith(".com") || mail.endsWith(".ru"))
//     ) {
//         return "Valid";
//     } else

//         return "Invalid";
// }

// console.log(checkEmail("example@gmail.com")); // Valid
// console.log(checkEmail("test@mail.ru"));      // Valid
// console.log(checkEmail("abc@a.am"));          // Invalid

// let chechkEmail = mail => {
//     if (mail.length > 10 &&
//         (mail.endsWith(".com") || mail.endsWith(".ru"))
//     ) {
//         return "Valid";

//     } else {
//         return "Invalid"
//     }
// }
// console.log(chechkEmail("example@gmail.com"));


// <<Tnayinner>>
// 1.
// function findMax(arr) {
//     let max = arr[0];

//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] > max) {
//             max = arr[i]
//         }
//     }
//     return max;
// }
// console.log(findMax([15, 24, 100, 64, 250]));

// // 1.2(exanak)
// let findMax = arr => {
//     let max = arr[0];
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > max) {
//             max = arr[i]
//         }
//     }
//     return max;
// }
// console.log(findMax([1, 2, 3, 4, -1, -2, -4]));

// 2.
// function findMin(arr) {
//     let min = arr[0];

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] < min) {
//             min = arr[i]
//         }
//     }
//     return min;
// }
// console.log(findMin([1, 2, 3, 4, -1, -2]));

// 2. 2(exanak)
// let findMin = arr => {
//     let min = arr[0];
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] < min) {
//             min = arr[i]
//         }
//     }
//     return min;
// }
// console.log(findMin([1, 2, 3, 4, -1, -2, -4]));

// 3.
// function hasNumber(arr, num) {
//     return arr.includes(num);
// }

// console.log(hasNumber([3, 7, 12, 5], 12)); // true
// console.log(hasNumber([3, 7, 12, 5], 9));  // false

// 3. 2(exanak)
// let hasNumber = (arr, num) => {
//     return arr.includes(num);
// }


// console.log(hasNumber([3, 7, 12, 5], 12)); // true
// console.log(hasNumber([3, 7, 12, 5], 9));  // false

// 4.
// function countLetter(word, letter) {
//     return word.split(letter).length - 1;
// }

// console.log(countLetter("bananana", "a")); // 3

// 5.
// function powNum(num) {
//     if (num % 2 !== 0) {
//         return num ** 2;
//     }

//     return num ** 3;
// }
// console.log(powNum(8));
// let powNum = num => {
//     if (num % 2 !== 0) {
//         return num ** 2;
//     } else {
//         return num ** 3;
//     }
// }
// console.log(powNum(7));


// 6.
// function toUpper(str) {
//     return str.toUpperCase();
// }
// console.log(toUpper('barev'));

// let toUpper = str => {
//     return str.toUpperCase();
// }
// console.log(toUpper('barev'));

// 7.
// function reverseArr(arr) {
//     return arr.reverse();
// }
// console.log(reverseArr([1, 2, 3, 4]));

// 8.
// function isNumber(value) {
//     return typeof value === "number";
// }
// console.log(isNumber('barev'));

// 9.
// function isPrime(num) {
//     if (num < 2) {
//         return false;
//     }

//     for (let i = 2; i < num; i++) {
//         if (num % i === 0) {
//             return false;
//         }
//     }
//
//     return true;
// }
// console.log(isPrime(3));

// 10.
// function isComposite(num) {
//     if (num < 2) {
//         return false;
//     }

//     for (let i = 2; i < num; i++) {
//         if (num % i === 0) {
//             return true;
//         }
//     }

//     return false;
// }
// console.log(isComposite(2));

// 11
// function check(num) {
//     return num * num >= 30 && num * num <= 70;
// }

// console.log(check(6)); // true (36)
// console.log(check(9)); // false (81)

// // 12
// function sum(x) {
//     let s = 0;
//     for (let i = 1; i <= x; i++) {
//         s += i;
//     }
//     return s;
// }

// console.log(sum(5)); // 15


// 13
// function oddSum(a, b) {
//     let s = 0;
//     for (let i = a; i <= b; i++) {
//         if (i % 2 !== 0) {
//             s += i;
//         }
//     }
//     return s;
// }

// console.log(oddSum(1, 10)); // 25 (1+3+5+7+9)


// // 14
// function evenNumbers(a, b) {
//     let arr = [];

//     for (let i = a; i < b; i++) {
//         if (i % 2 === 0) {
//             arr.push(i);
//         }
//     }

//     return arr;
// }

// console.log(evenNumbers(1, 10)); // [2, 4, 6, 8, 10]


// // 15
// function arraySum(arr) {
//     let s = 0;

//     for (let i = 0; i < arr.length; i++) {
//         s += arr[i];
//     }

//     return s;
// }

// console.log(arraySum([2, 4, 6, 8])); // 20


// // 16
// function arrayLength(arr) {
//     return arr.length;
// }

// console.log(arrayLength([5, 8, 10, 12])); // 4

// stanume bar ete polindrome veradazrdzni ture ete che false

// function isPalindrome(word) {
//     let reversed = "";
//     for (let i = word.length - 1; i >= 0; i--) {
//         reversed += word[i];
//     }
//     return word === reversed
// }
// console.log(isPalindrome("hello"));
// console.log(isPalindrome("level"));


// function isPalindrome(word) {
//     return word === word.split("").reverse().join("");
// }

// console.log(isPalindrome("hello"));
// console.log(isPalindrome("level"));

// Tnayin 1
// function negativeNumbers(arr) {
//     let result = [];

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] < 0) {
//             result.push(arr[i]);
//         }
//     }

//     return result;
// }

// console.log(negativeNumbers([1, -2, 3, -5, 7]));
// // [-2, -5]

// Tnayin 2
// function commonElements(arr1, arr2) {
//     let result = [];

//     for (let i = 0; i < arr1.length; i++) {
//         if (arr2.includes(arr1[i])) {
//             result.push(arr1[i]);
//         }
//     }

//     return result;
// }

// console.log(commonElements([1, 2, 3, 4], [3, 4, 5, 6]));
// // [3, 4]

// Tnayin 3
// function average(arr) {
//     let sum = 0;

//     for (let i = 0; i < arr.length; i++) {
//         sum += arr[i];
//     }

//     return sum / arr.length;
// }

// console.log(average([2, 4, 6, 8]));
// // 5


// Tnayin 4
// function addAndSort(arr, num) {
//     arr.push(num);
//     return arr.sort((a, b) => a - b);
// }

// console.log(addAndSort([5, 2, 8, 1], 3));
// // [1, 2, 3, 5, 8]

// Tnayin 5
// function uniqueElements(arr) {
//     let result = [];

//     for (let i = 0; i < arr.length; i++) {
//         if (arr.indexOf(arr[i]) === arr.lastIndexOf(arr[i])) {
//             result.push(arr[i]);
//         }
//     }

//     return result;
// }

// console.log(uniqueElements([1, 2, 2, 3, 4, 4, 5]));
// // [1, 3, 5]

// Tnayin 6
// function isPalindrome(word) {
//     let reversed = "";

//     for (let i = word.length - 1; i >= 0; i--) {
//         reversed += word[i];
//     }

//     return word === reversed;
// }

// console.log(isPalindrome("level")); // true
// console.log(isPalindrome("hello")); // false

//Tnayin 7
// function longWords(arr, num) {
//     let result = [];

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i].length > num) {
//             result.push(arr[i]);
//         }
//     }

//     return result;
// }

// console.log(longWords(["Anna", "Armeno", "Hayk", "JavaScript"], 4));
// // ["Armeno", "JavaScript"]



// Զանգվածի մեթոդներ - 2

// forEach() - Որպես պարամետր ստանում է ֆունկցիա և զանգվածի բոլոր տարրերի համար կանչում է ստացված ֆունկցիան

// Short

// let arr = [2,4,5,7];
// arr.forEach(x => console.log( x ** 2));

// Expanded

// function myForEach(arr, fun){

//   for(let i = 0; i < arr.length; i++){
//    console.log(fun(arr[i]));
//   }

// }
// myForEach([2,4,5,7], function(x){return x**2});


// every(fn) - Որպես պարամետր ստանում է տրամաբանական արժեք վերադարձնող ֆունկցիա(true/false)
//  և վերադարձնում է true այն դեպքում,
//  եթե զանգվածի բոլոր տարրերը բավարարում են ֆունկցիայի միջոցով նկարագրված


// let arr = [2,4,5,3,2,9];
// console.log(arr.every(x => x % 2 == 0)); // false



// filter(fn) - Որպես պարամետր ստանում է տրամաբանական արժեք վերադարձնող ֆունկցիա
//  և նոր զանգվածի մեջ վերադարձնում այն տարրերը,
//  որոնք բավարարում են ստացված ֆունկցիային։

// let arr = [1,2,3,4,5,6,7,8];
// console.log(arr.filter(x => x % 2 == 0)); // [2,4,6,8]



// find(fn) - Որպես պարամետր ստանում է տրամաբանական արժեք վերադարձնող ֆունկցիա և վերադարձնում
// է ստացված ֆունկցիային բավարարող առաջին հանդիպման տարրը։ Չլինելու դեպքում վերադարձնում է undefined:


// let arr = [3,4,5,6,7,8];
// console.log(arr.find(x => x % 2 == 0)); // 4


// findIndex(fn) - Որպես պարամետր ստանում է տրամաբանական արժեք վերադարձնող ֆունկցիա և վերադարձնում է
//  ստացված ֆունկցիային բավարարող առաջին հանդիպման ինդեքսը։ Չլինելու դեպքում վերադարձնում է -1:
// findLastIndex(fn);

// let arr = [1,2,3,4,5,6,7];
// console.log(arr.findIndex(x => x % 2 == 0));


//Tnayinner 1
// function wrongNumber(arr) {
//     for (let i = 0; i < arr.length - 1; i++) {
//         if (arr[i] > arr[i + 1]) {
//             return arr[i];
//         }
//     }
// }

// console.log(wrongNumber([1, 2, 3, 0, 4, 5])); // 9

// 2.
// function divisors(num) {
//     let result = [];

//     for (let i = 1; i <= num; i++) {
//         if (num % i === 0) {
//             result.push(i);
//         }
//     }

//     return result;
// }

// console.log(divisors(12)); // [1,2,3,4,6,12]

// 3.
// function removeSpaces(str) {
//     return str.replaceAll(" ", "");
// }

// console.log(removeSpaces("Hello World"));

// 4.
// function wordsByLetter(arr, letter) {
//     return arr.filter(word => word[0] === letter);
// }
// console.log(
//     wordsByLetter(
//         ["apple", "banana", "arm", "cat"],
//         "a"
//     )
// );

// 5.
// function divideBy3(arr) {
//     return arr.filter(num => num % 3 === 0);
// }

// console.log(divideBy3([1, 2, 3, 4, 5, 6, 9]));

// 6.
// function sumDigits(num) {
//     return String(num)
//         .split("")
//         .reduce((sum, digit) => sum + Number(digit), 0);
// }
// console.log(sumDigits(768));//tvanshanneri gumar@

// // 7.
// function triangle(n, symbol) {
//     for (let i = 1; i <= n; i++) {
//         console.log(symbol.repeat(i));
//     }

// }
// triangle(2, '*');

//Funkciayov

// function triangle(n, symbol) {
//     for (let i = 1; i <= n; i++) {
//         let line = "";

//         for (let j = 1; j <= i; j++) {
//             line += symbol;
//         }

//         console.log(line);
//     }
// }

// triangle(5, "*");

// 8.
// function isSquare(num) {
//     return Number.isInteger(Math.sqrt(num));
// }
// console.log(isSquare(9));

// function isSquare(num) {
//     let root = Math.sqrt(num);
//     return root === Math.floor(root);
// }

// console.log(isSquare(9)); // true

// 9.
// function isPowerOfTwo(num) {
//     return num > 0 && Number.isInteger(Math.log2(num));
// }
// console.log(isPowerOfTwo(8));


// map(fn) - ir asxhatanqi bnuytov nmane foreach -in:
// Tarberutyunn ayne, vor map@ hnaravorutyun uni poxelu zangvaci tari arjeq @:
// let name = ["Armen", "Karen"];
// console.log(name.map(elm => elm.toUpperCase()));

// reduce(finnaly,start)-naxatesvace zangvacic mek arjeq stanalu hamar :
// Orinak tvayin zangvaci depqum zangvacic mek
// arjeq karox enq stanal`gumarelov kam bazmapatkelov bolor tarrer@:

// let arr = [2, 4, 6, 8];
// console.log(arr.reduce((a, b) => a + b, 1));

// some(fn)-nmane every funkciayin , sakayn verjins veradardznume true ayn depqum,
//  ete zangvaci gone mek tarr hamapatasxanum e poxancvac
// funkciayi paymanin:Ete chi ham@nknum,veradzardznume false


// let arr=[2,4,6,8,11];
// console.log(arr.some(x => x % 2 ==1));

// sort(fn)-naxatesvace zangvac@ achman kam nvazman kargov dasavorelu hamar:
// sort-in ppoxancvume funkcia` 2 parametrov :
// katarvume hamematutyun 2 tarreri mijev , u kaxvac hamematutyunic ,tarrer@ poxvum en kam chen poxvum
// let arr = [2, 4, 6, 8, 9, "a", "x", 't']
// console.log(arr.sort());

//Polifil dzever

// <<1>> Every()
// Array.prototype.myEvery = function (callback) {
//     for (let i = 0; i < this.length; i++) {
//         if (!callback(this[i], i, this)) {
//             return false;
//         }
//     }
//     return true;
// };

// // Օրինակ
// console.log([3, 6, 9].myEvery(num => num % 2 === 0)); // true

// <<2>>  Filter()
// Array.prototype.myFilter = function (callback) {

//     let result = [];

//     for (let i = 0; i < this.length; i++) {

//         if (callback(this[i], i, this)) {
//             result.push(this[i]);
//         }

//     }

//     return result;
// };

// console.log([1, 2, 3, 4].myFilter(x => x > 2));



// <<3>> find()

// Array.prototype.myFind = function (callback) {

//     for (let i = 0; i < this.length; i++) {

//         if (callback(this[i], i, this)) {
//             return this[i];
//         }

//     }

//     return undefined;
// };

// console.log([2, 5, 8, 10].myFind(x => x > 5));


// <<4>> findindex()

// Array.prototype.myFindIndex = function (callback) {

//     for (let i = 0; i < this.length; i++) {

//         if (callback(this[i], i, this)) {
//             return i;
//         }

//     }

//     return -1;
// };

// console.log([2, 5, 8, 10].myFindIndex(x => x > 5));


// function myFindIndex(arr, callback) {
//     for (let i = 0; i < arr.length; i++) {
//         if (callback(arr[i], i, arr)) {
//             return i;
//         }
//     }
//     return -1;
// }
// console.log(myFindIndex([2, 5, 8, 10], x => x > 5));

// // <<5>> findLastIndex()

// Array.prototype.myFindLastIndex = function (callback) {

//     for (let i = this.length - 1; i >= 0; i--) {

//         if (callback(this[i], i, this)) {
//             return i;
//         }

//     }

//     return -1;
// };

// console.log(
//     [1, 2, 3, 2, 4].myFindLastIndex(x => x === 2)
// );


// <<6>> Map()
// Array.prototype.myMap = function (callback) {

//     let result = [];

//     for (let i = 0; i < this.length; i++) {
//         result.push(
//             callback(this[i], i, this)
//         );
//     }

//     return result;
// };
// function myMap(arr, callback) {

//     let result = [];

//     for (let i = 0; i < arr.length; i++) {
//         result.push(
//             callback(arr[i], i, arr)
//         );
//     }

//     return result;
// }

// console.log(
//     myMap([1, 2, 3], x => x * 2)
// );
// console.log([1, 2, 3].myMap(x => x * 2));

// <<7>> reduce()
// Array.prototype.myReduce = function (callback, initialValue) {

//     let accumulator = initialValue;

//     for (let i = 0; i < this.length; i++) {
//         accumulator = callback(
//             accumulator,
//             this[i],
//             i,
//             this
//         );
//     }

//     return accumulator;
// };

// function myReduce(arr, callback, initialValue) {
//     let accumulator = initialValue;
//     let startIndex = 0;

//     if (initialValue === undefined) {
//         accumulator = arr[0];
//         startIndex = 1;
//     }

//     for (let i = startIndex; i < arr.length; i++) {
//         accumulator = callback(
//             accumulator,
//             arr[i],
//             i,
//             arr
//         );
//     }

//     return accumulator;
// }
// console.log();

// console.log(
//     [1, 2, 3, 4].myReduce(
//         (sum, num) => sum + num,
//         0
//     )
// );

// function myReduce(arr, callback, initialValue) {
//     let accumulator = initialValue;
//     let startIndex = 0
//     if (initialValue === undefined) {
//         accumulator = arr[0];
//         startIndex = 1;
//     }
//     for (let i = startIndex; i < arr.length; i++) {
//         accumulator = callback(
//             accumulator,
//             arr[i],
//             i,
//             arr
//         )
//     }
//     return accumulator;
// }
// console.log(myReduce[1, 2, 3, 4]
//     ((a, b) => a + b, 0));


// function mySort(arr, callback) {

//     for (let i = 0; i < arr.length - 1; i++) {

//         for (let j = 0; j < arr.length - 1 - i; j++) {

//             if (callback(arr[j], arr[j + 1]) > 0) {

//                 let temp = arr[j];

//                 arr[j] = arr[j + 1];

//                 arr[j + 1] = temp;
//             }
//         }
//     }

//     return arr;
// }
// console.log(mySort([5, 2, 9, 1], (a, b) => a - b));

// <<8>>sort()
// Array.prototype.mySort = function (callback) {

//     for (let i = 0; i < this.length - 1; i++) {

//         for (let j = 0; j < this.length - 1 - i; j++) {

//             if (callback(this[j], this[j + 1]) > 0) {

//                 let temp = this[j];

//                 this[j] = this[j + 1];

//                 this[j + 1] = temp;
//             }
//         }
//     }

//     return this;
// };

// console.log(
//     [4,2,1,3].mySort((a, b) => a - b)
// );

// <<9>> some()
// Array.prototype.mySome = function (callback) {

//     for (let i = 0; i < this.length; i++) {

//         if (callback(this[i], i, this)) {
//             return true;
//         }

//     }

//     return false;
// };

// console.log(
//     [1,3,4].mySome(x => x % 2 === 0)
// );



// function factorial(n) {
//     if (n === 1) {
//         return 1;
//     }
//     else {

//         return n * factorial(n - 1);
//     }
// }
// console.log(factorial(5));

// flat()-? [3,5,-2,4,-6,7,-9] petqa bacasakannner@ hanenq
//  isk mnacac tarrer@ bazmapatkenq 2 ov drakan
// sahmanum-flat() մեթոդը բացում
//  է ներդրված  զանգվածները և վերադարձնում է նոր զանգված։
// flat Map()-flatMap() մեթոդը յուրաքանչյուր էլեմենտի վրա կատարում է map(),
//  ապա արդյունքը միանգամից բացում է (flat(1))։



// const arr = [3, 5, -2, 4, -6, 7, -9];

// const result = arr.flatMap(num => {
//     if (num < 0) {
//         return [];
//     }

//     return [num * 2];
// })

// console.log(result);


// <<Rekursiv funkcia>>
// Funkciayi inqn iren kanchelu hatkutyun@
// kochvume rekursia:

// function rec(0) {
//     if (x === 0) {
//         return 1

//     }
//     return rec(x - 1)
// }
// rec(10)

// function factorial(n) {

//     if (n === 0 || n === 1) {
//         return 1;
//     }

//     return n * factorial(n - 1);
// }

// console.log(factorial(5));


//Tnayinner
// << 1.>>
// function sumOdd(x, y) {
//     if()

//     if (x > y) {
//         return 0;
//     }

//     if (x % 2 !== 0) {
//         return x + sumOdd(x + 1, y);
//     }

//     return sumOdd(x + 1, y);
// }
// console.log(sumOdd(6, 3));

//UNIVERSAL EXANAK HAM(X>Y) DEPQUM HAM (X<Y) DEPQUM
// function sumOdd(x, y) {

//     if (x === y) {
//         return x % 2 !== 0 ? x : 0
//     }

//     if (x < y) {
//         if (x % 2 !== 0) {
//             return x + sumOdd(x + 1, y)
//         }
//         return sumOdd(x + 1, y)
//     }

//     if (x % 2 !== 0) {
//         return x + sumOdd(x - 1, y)
//     }

//     return sumOdd(x - 1, y)
// }

// console.log(sumOdd(3, 6))
// console.log(sumOdd(6, 3))
// console.log(sumOdd(4, 4))


// << 2.>>
// function isEven(n) {

//     if (n === 0) {
//         return true;
//     }

//     if (n === 1) {
//         return false;
//     }

//     return isEven(n - 2);
// }

// console.log(isEven(8)); // true
// console.log(isEven(7)); // false

//  << 3. >>

// function gcd(a, b) {

//     if (b === 0) {
//         return a;
//     }

//     return gcd(b, a % b);
// }

// console.log(gcd(24, 6)); // 6

//  << 4.>>

// function sumArray(arr, index = 0) {
//
//     if (index === arr.length) {
//         return 0;
//     }

//     return arr[index] + sumArray(arr, index + 1);
// }

// console.log(sumArray([2, 4, 6, 8])); // 20

//  << 5.>>
// function reverseWord(word) {

//     if (word === "") {
//         return "";
//     }

//     return reverseWord(word.slice(1)) + word[0];
// }

// console.log(reverseWord("hello")); // ello +

// << 6.>>
// function maxElement(a) {

//     if (index === 1) {
//         return a[0];
//     }

//     if (a[0] > maxelement(a.slice(1))) {
//         return a[0];
//     }

//     return maxElement;
// }

// console.log(maxElement([4, 9, 2, 15, 7])); // 15

// function maxElement(arr, index = 0) {

//     if (index === arr.length - 1) {
//         return arr[index];
//     }

//     return Math.max(arr[index], maxElement(arr, index + 1));
// }

// console.log(maxElement([3,4,5,9]));

// << 7.>>
// function sumDigits(num) {

//     if (num === 0) {
//         return 0;
//     }

//     return (num % 10) + sumDigits(Math.floor(num / 10));
// }

// console.log(sumDigits(583)); // 16

// << 8.>>
// function isPalindrome(word) {

//     if (word.length <= 1) {
//         return true;
//     }

//     if (word[0] !== word[word.length - 1]) {
//         return false;
//     }

//     return isPalindrome(word.slice(1, -1));
// }

// console.log(isPalindrome("level")); // true

// console.log(isPalindrome("hello")); // false

// function capitalizeWords(sentence) {
//     return sentence
//         .split(" ")
//         .map(word => word[0].toUpperCase() + word.slice(1))
//         .join(" ")
// }
// console.log(capitalizeWords("the quick brown fox"));

// function longestWord(sentence) {
//     return sentence.split(" ").reduce((word, longest) => {
//         if (word.length > longest.length) {
//             return word

//         } else {
//             return longest
//         }

//     })
// }
// console.log(longestWord("Thhghe Warrr is"));


// function countDigits(num) {
//     if (typeof num != "number") {
//         return "Poxanceq tiv";

//     }
//     num = Math.abs(num)

//     if (num < 10) {
//         return 1;
//     }
//     return 1 + countDigits(Math.floor(num / 10))
// }
// console.log(countDigits());      // Խնդրում եմ փոխանցել թիվ
// console.log(countDigits(535791)); // 6

// function onlyLet(str) {
//     return str.replace(/[^a-zA-Z]/g, "")
// }
// console.log(onlyLet("ja1hu3"));

// function chechkSum(num, arr) {
//     let sum = 0;
//     for (let i = 0; i < arr.length; i++) {
//         sum += arr[i]
//     }
//     return sum === num
// }
// console.log(chechkSum(25, [1, 2, 3, 4, 5]));





//Obyektner

//gin,taretiv,model
// let price = 200000;
// let teretiv = 2025;
// let model = "Toyota ";
// // let color = "Blue";

// let car = {
//     price: 20000,
//     taretiv: 2025,
//     model: "Toyota ",
//     color: "Blue"

// }
// console.log(car.price);
// car.seats = 4;
// console.log(car);

// car.year = 2024;
// console.log(car);

// delete car.year;
// console.log(car);



// let str ="karen "
// let anun = str;

// let obj1 = {
//     a: 10,
//     b: 20
// }
// let obj2 = {
//     a: 10,
//     b: 20
// }
// let obj3 = obj1;
// console.log(obj1 === obj2);
// console.log(obj1 === obj3);


// for (let key in car) {
// console.log(car[key]);obyekti valuener@

// }


// let clone = {}
// for (key in car) {
//     clone[key] = car[key]
// }
// console.log(clone);


// object.assign(clone,car)
// console.log(clone);

// let obj={}
// let obj1 = {
//     a: 10,
//     b=20
// }
// let obj2 = {
//     a: 30,
//     b=40
// }
// Object.assign(obj,obj1,obj2)
// console.log(obj);

// Tnayinner
// 1.
// let user = {};

// user.name = "Aram";
// user.surname = "Hakobyan";

// user.name = "Hayk";

// delete user.surname;

// console.log(user);

// 2.
// let salaries = {
//     John: 100,
//     Ann: 160,
//     Pete: 130
// };

// let sum = 0;

// for (let key in salaries) {
//     sum += salaries[key];
// }

// console.log(sum);

// 3.
// let menu = {
//     width: 200,
//     height: 300,
//     title: "My menu"
// };
// function multiplyNumeric(obj) {
//     for (let key in obj) {
//         if (typeof obj[key] === "number") {
//             obj[key] *= 2;
//         }
//     }
// }

// multiplyNumeric(menu);

// console.log(menu);
// 4.
// let obj = {
//   a: 12,
//   b: 21,
//   c: 13,
//   d: 23,
//   e: 17
// };

// let newObj = {};

// for (let key in obj) {
//   if (obj[key] >= 10 && obj[key] <= 20) {
//     newObj[key] = obj[key];
//   }
// }

// console.log(newObj);

// 5.
// let obj = {
//   "пн": 1,
//   "вт": 2,
//   "ср": 3,
//   "чт": 4,
//   "пт": 5,
//   "сб": 6,
//   "вс": 7
// };

// let newObj = {};

// for (let key in obj) {
//   if (obj[key] % 2 !== 0) {
//     newObj[key] = obj[key];
//   }
// }

// console.log(newObj);

// 6.
// let obj = {
//   1: 125,
//   2: 225,
//   3: 128,
//   4: 356,
//   5: 145,
//   6: 281,
//   7: 452
// };

// let arr = [];

// for (let key in obj) {
//   let value = String(obj[key]);

//   if (value.startsWith("1") || value.startsWith("2")) {
//     arr.push(obj[key]);
//   }
// }

// console.log(arr);

// Tnayinner
// 1
// function myEntries(obj) {
//     let result = [];

//     for (let key in obj) {
//         result.push([key, obj[key]]);
//     }

//     return result;
// }

// console.log(myEntries({ a: 1, b: 2, c: 3 }));
// [["a",1],["b",2],["c",3]]

// // 2
// function pick(obj, arr) {
//     let result = {};

//     for (let key of arr) {
//         if (key in obj) {
//             result[key] = obj[key];
//         }
//     }

//     return result;
// }

// const obj = { a: 1, b: 2, c: 3, d: 4 };
// const keys = ["a", "c"];

// console.log(pick(obj, keys));
// {a:1,c:3}

// // 3
// function sameKeys(obj1, obj2) {
//     let count1 = 0;
//     let count2 = 0;

//     for (let key in obj1) {
//         count1++;

//         if (!(key in obj2)) {
//             return false;
//         }
//     }

//     for (let key in obj2) {
//         count2++;
//     }

//     return count1 === count2;
// }

// console.log(sameKeys({ a: 1, b: 2 }, { b: 5, a: 10 }));
// // true

// 4
// function transform(obj) {
//     let result = {};

//     for (let key in obj) {
//         result[key.toUpperCase()] = obj[key] ** 2;
//     }

//     return result;
// }

// console.log(transform({ a: 2, b: 3 }));
// {A:4,B:9}

// 5
// function filterObject(obj, callback) {
//     let result = {};

//     for (let key in obj) {
//         if (callback(obj[key], key)) {
//             result[key] = obj[key];
//         }
//     }

//     return result;
// }

// let obj = {
//     a: 10,
//     b: 3,

//     c: 15
// };

// console.log(filterObject(obj, value => value > 5));
// {a:10,c:15}

// 6
// function sortObject(obj) {
//     let arr = [];

//     for (let key in obj) {
//         arr.push(key);
//     }

//     arr.sort();

//     let result = {};

//     for (let key of arr) {
//         result[key] = obj[key];
//     }

//     return result;
// }

// console.log(sortObject({ b: 2, a: 1, c: 3 }));
// {a:1,b:2,c:3}

// 7
// function sumNumbers(obj) {
//     let sum = 0;

//     for (let key in obj) {

//         if (typeof obj[key] === "object") {
//             sum += sumNumbers(obj[key]);
//         } else if (typeof obj[key] === "number") {
//             sum += obj[key];
//         }

//     }

//     return sum;
// }

// let obj = {
//     a: 1,
//     b: {
//         c: 2,
//         d: {
//             e: 3
//         }
//     }
// };

// console.log(sumNumbers(obj));
// 6

// 8
// function countKeys(obj) {
//     let count = 0;

//     for (let key in obj) {
//         count++;

//         if (typeof obj[key] === "object") {
//             count += countKeys(obj[key]);
//         }-
//     }

//     return count;
// }

// let obj = {
//     a: 1,
//     b: {
//         c: 2,
//         d: {
//             e: 3
//         }
//     }
// };

// console.log(countKeys(obj));
// 5


// 9
// function hasKey(obj, searchKey) {

//     for (let key in obj) {

//         if (key === searchKey) {
//             return true;
//         }

//         if (typeof obj[key] === "object") {

//             if (hasKey(obj[key], searchKey)) {
//                 return true;
//             }

//         }

//     }

//     return false;
// }

// let obj = {
//     a: 1,
//     b: {
//         c: 2,
//         d: {
//             e: 3
//         }
//     }
// };

// console.log(hasKey(obj, "e"));
// true

// 10

// function cloneObject(obj) {

//     let clone = {};

//     for (let key in obj) {

//         if (typeof obj[key] === "object") {
//             clone[key] = cloneObject(obj[key]);
//         } else {
//             clone[key] = obj[key];
//         }

//     }

//     return clone;
// }

// let obj = {
//     a: 1,
//     b: {
//         c: 2,
//         d: {
//             e: 3
//         }
//     }
// };

// console.log(cloneObject(obj));

// 11
// function deleteKey(obj, searchKey) {

//     for (let key in obj) {

//         if (key === searchKey) {
//             delete obj[key];
//         } else if (typeof obj[key] === "object") {
//             deleteKey(obj[key], searchKey);
//         }

//     }

//     return obj;
// }

// let obj = {
//     a: 1,
//     b: {
//         c: 2,
//         d: {
//             e: 3
//         }
//     }
// };

// console.log(deleteKey(obj, "e"));
// {a:1,b:{c:2,d:{}}}


// //Tnayin
// //1
// function swapKeysValues(obj) {
//     let result = {};

//     for (let key in obj) {
//         result[obj[key]] = key;
//     }

//     return result;
// }

// let obj = {
//     a: 1,
//     b: 2,
//     c: 3
// };

// console.log(swapKeysValues(obj));
// // {1: "a", 2: "b", 3: "c"}


// 2
// function isEmpty(obj) {
//     for (let key in obj) {
//         return false;
//     }

//     return true;
// }

// console.log(isEmpty({})); // true
// console.log(isEmpty({a: 1})); // false

// 3
// function average(obj) {
//     let sum = 0;
//     let count = 0;

//     for (let key in obj) {
//         sum += obj[key];
//         count++;
//     }

//     return sum / count;
// }

// console.log(average({
//     a: 10,
//     b: 20,
//     c: 30
// }));

//4
// function removeNull(obj) {
//     for (let key in obj) {
//         if (obj[key] === null || obj[key] === undefined) {
//             delete obj[key];
//         }
//     }

//     return obj;
// }

// let obj = {
//     a: 1,
//     b: null,
//     c: undefined,
//     d: 5
// };

// console.log(removeNull(obj));

//5
// function sortObject(obj) {
//     let entries = Object.entries(obj);

//     entries.sort((a, b) => a[1] - b[1]);

//     let result = {};

//     for (let item of entries) {
//         result[item[0]] = item[1];
//     }

//     return result;
// }

// console.log(sortObject({
//     a: 30,
//     b: 10,
//     c: 20
// }));

// 6

// function getValues(obj) {
//     let result = [];

//     for (let key in obj) {

//         if (typeof obj[key] === "object" && obj[key] !== null) {
//             result = result.concat(getValues(obj[key]));
//         } else {
//             result.push(obj[key]);
//         }

//     }

//     return result;
// }

// let obj = {
//     a: 1,
//     b: {
//         c: 2,
//         d: {
//             e: 3
//         }
//     }
// };

// console.log(getValues(obj));


// 7
// function countValue(obj, value) {
//     let count = 0;

//     for (let key in obj) {

//         if (typeof obj[key] === "object" && obj[key] !== null) {
//             count += countValue(obj[key], value);
//         } else if (obj[key] === value) {
//             count++;
//         }

//     }

//     return count;
// }

// let obj = {
//     a: 5,
//     b: {
//         c: 5,
//         d: {
//             e: 5
//         }
//     }
// };

// console.log(countValue(obj, 5));

// 8
// function maxValue(obj) {

//     let max = -Infinity;

//     for (let key in obj) {

//         if (typeof obj[key] === "object" && obj[key] !== null) {
//             let temp = maxValue(obj[key]);

//             if (temp > max) {
//                 max = temp;
//             }

//         } else {

//             if (obj[key] > max) {
//                 max = obj[key];
//             }

//         }

//     }

//     return max;
// }

// console.log(maxValue({
//     a: 10,
//     b: {
//         c: 30,
//         d: {
//             e: 20
//         }
//     }
// }));

// 9
// function removeGreater(obj) {

//     for (let key in obj) {

//         if (typeof obj[key] === "object" && obj[key] !== null) {
//             removeGreater(obj[key]);
//         } else if (obj[key] > 10) {
//             delete obj[key];
//         }

//     }

//     return obj;
// }

// let obj = {
//     a: 5,
//     b: 15,
//     c: {
//         d: 20,
//         e: 7
//     }
// };

// console.log(removeGreater(obj));

// 10
// function upperStrings(obj) {

//     for (let key in obj) {

//         if (typeof obj[key] === "object" && obj[key] !== null) {
//             upperStrings(obj[key]);
//         } else if (typeof obj[key] === "string") {
//             obj[key] = obj[key].toUpperCase();
//         }

//     }

//     return obj;
// }

// let obj = {
//     a: "hello",
//     b: {
//         c: "world"
//     }
// };

// console.log(upperStrings(obj));

// 11
// function averageRecursive(obj) {

//     let sum = 0;
//     let count = 0;

//     for (let key in obj) {

//         if (typeof obj[key] === "object" && obj[key] !== null) {

//             let temp = averageRecursive(obj[key]);

//             sum += temp.sum;
//             count += temp.count;

//         } else if (typeof obj[key] === "number") {

//             sum += obj[key];
//             count++;

//         }

//     }

//     return {
//         sum,
//         count
//     };
// }

// let obj = {
//     a: 10,
//     b: {
//         c: 20,
//         d: {
//             e: 30
//         }
//     }
// };

// let result = averageRecursive(obj);

// console.log(result.sum / result.count);

// 12

// function replaceValue(obj, x, y) {

//     for (let key in obj) {

//         if (typeof obj[key] === "object" && obj[key] !== null) {
//             replaceValue(obj[key], x, y);
//         } else if (obj[key] === x) {
//             obj[key] = y;
//         }

//     }

//     return obj;
// }

// let obj = {
//     a: 5,
//     b: {
//         c: 10,
//         d: {
//             e: 5
//         }
//     }
// };

// console.log(replaceValue(obj, 5, 100));

// Objecti metodner

// Object.preventExtensions(obj)-Kanxume obyekti dashteri avekacum@
// let obj = {
//     a: 20,
//     b: 10
// }
// Object.preventExtensions(obj);
// obj.c = 30
// obj.a = 100;
// delete obj.b;
// console.log(obj);

// Object.isExtensible(obj)-true

// Object.seal(obj);-kanxume dashteri avelacum@ ev jnjum@
// let obj = {
//     a: 20,
//     b: 10
// }
// obj.c=30;
// obj.a=100;
// delete obj.b;

// console.log(Object.isSealed(obj));//'false
// Object.seal(obj);
// console.log(Object.isSealed(obj));//true


// console.log(Object.isFrozen(obj));//false
// Object.isFrozen(obj);
// console.log(Object.isFrozen(obj));//true

// function longestword(obj) {
//     let longest = ""
//     for (let key in obj) {

//         if (key.length > longest.length) {

//             longest = key

//         }

//         if (typeof obj[key] === "object" && obj[key] !== null) {

//             let word = longestword(obj[key])

//             if (word.length > longest.length) {
//                 longest = word
//             }


//         }

//     }
//     return longest;
// }
// let obj1 = {

//     anun: 1,
//     azganunun: 2,
//     b: {
//         cccccccccccccccccc: 4
//     }

// }
// console.log(longestword(obj1));


// function getStrings(obj) {
//     let arr = [];

//     for (let key in obj) {

//         if (typeof obj[key] === "string") {
//             arr.push(obj[key]);
//         }

//         if (typeof obj[key] === "object" && obj[key] !== null) {
//             arr = arr.concat(getStrings(obj[key]));

//         }
//     }

//     return arr;
// }

// let obj = {
//     name: "Mariam",
//     name2: "Astxik",
//     age: 20,
//     address: {
//         city: "Yerevan",
//         country: "Armenia",
//     }
// };

// console.log(getStrings(obj));

// << Class-er >>

// let obj1 = {

//     name: "Arev",
//     surname: "Xambaryan",

//     info: function () {
//         console.log(`i am $(this.name) $(this.surname)`);

//     }
// }
// console.log(obj1);

// let obj2 = {
//     name: "Arev",
//     surname: "Petrosyan",

//     info: function () {
//         console.log(`i am $(this.name) $(this.surname)`);

//     }
// }
// console.log(obj2);

// class Car {
//     model = null;
//     year = null;
//     color = null;
//     price = null;

// }

// let obj = new Car();

// obj.model = "Toyota"
// obj.year = 2020
// obj.color = "red"
// obj.price = 20000

// console.log(obj);


// class Car {
//     model = null;
//     year = null;
//     color = null;
//     price = null;

//     constructor() {
//         console.log("Object Created");

//     }
// }
// let obj1 = new Car()


// class Car1 {
//     constructor(model, year, color, price) {
//         this.model = model;
//         this.year = year;
//         this.color = color;
//         this.price = price;

//     }
// }
// let obj1 = new Car1("Toyota", 2020, "black", 20000)
// console.log(obj1);
// let obj2 = new Car1("Mersedes", 2025, "white", "red")
// console.log(obj2);

// class Uxxankyun {
//     constructor(a, b) {
//         this.a = a
//         this.b = b
//     };
//     makeres() {
//         return this.a * this.b
//     }

// }
// let uxx1 = new Uxxankyun(5, 3)
// console.log(uxx1.makeres());

// let uxx2 = new Uxxankyun(4, 7)
// console.log(uxx2.makeres());



// <<Tnayinner>>
// << 1. >>
// class Student {

//     constructor(name, surname, ...ranks) {
//         this.name = name;
//         this.surname = surname;
//         this.ranks = ranks;
//     }

//     avg() {
//         if (this.ranks.length === 0) {
//             return 0;
//         }
//         let sum = 0;
//         for (let rank of this.ranks) {
//             sum += rank
//         }
//         return sum / this.ranks.length
//     }
//     print() {
//         console.log(`Anun: ${this.name}, Azganun: ${this.surname}, mijin gnahatakan: ${this.avg()}`);

//     }
// }
// let st1 = new Student("Marina", "Sahinyan", 20, 20, 20, 20);
// st1.print();

// << 2. >>
// class Employee {
//     constructor(name, position, ...salaries) {
//         this.name = name;
//         this.position = position;
//         this.salaries = salaries;
//     }
//     averageSalary() {
//         if (this.salaries.length === 0) {
//             return 0;
//         };
//         let sum = 0;
//         for (let salary of this.salaries) {
//             sum += salary;
//         }
//         return sum / this.salaries.length
//     }
//     maxSalary() {
//         if (this.salaries.length === 0) {
//             return 0;
//         }
//         let max = this.salaries[0];
//         for (let salary of this.salaries) {
//             if (salary > max) {
//                 max = salary
//             }
//         }
//         return max;
//     }
//     countHighSalary() {
//         let count = 0;
//         for (let salary of this.salaries) {
//             if (salary > 300000) {
//                 count++
//             }
//         }
//         return count;
//     }

//     print() {
//         console.log(`
//              Anun : ${this.name},
//              Masnagitutyun: ${this.position},
//              mijin asxhatavardz: ${this.averageSalary()},
//              aravelaguyna axhatavardz: ${this.maxSalary()},
//              300hazaric bardzr asxhatavardz: ${this.countHighSalary()}`);

//     }
// }

// let emp = new Employee("Marina", "Programist", 300000, 250000, 400000, 120000);
// emp.print();


// << 3. >>
// class Team {
//     constructor(name, sport, ...goals) {
//         this.name = name;
//         this.sport = sport;
//         this.goals = goals;
//     }
//     totalGoals() {
//         let sum = 0;
//         for (let goal of this.goals) {
//             sum += goal;
//         }
//         return sum;
//     }
//     avgGoals() {
//         if (this.goals.length === 0) {
//             return 0;
//         }
//         return this.totalGoals() / this.goals.length
//     }
//     print() {
//         console.log(`Թիմի անունը: ${this.name}`);
//         console.log(`Մարզաձևը: ${this.sport}`);
//         console.log(`Ընդհանուր գոլեր: ${this.totalGoals()}`);
//         console.log(`Միջին գոլեր: ${this.avgGoals()}`);
//     }
// }
// let team = new Team("Ararat",
//     "Football",
//     2,
//     3,
//     1,
//     4,
//     0)
// team.print();

// << 4. >>
// class Store {
//     constructor(name, address, ...sales) {
//         this.name = name;
//         this.address = address;
//         this.sales = sales;
//     }
//     totalSales() {
//         let sum = 0;
//         for (let sale of this.sales) {
//             sum += sale;
//         }
//         return sum;
//     }
//     averageSales() {
//         if (this.sales.length === 0) {
//             return 0;

//         }
//         return this.totalSales() / this.sales.length
//     }
//     print() {
//         console.log(`Խանութ: ${this.name}`);
//         console.log(`Հասցե: ${this.address}`);
//         console.log(`Ընդհանուր վաճառք: ${this.totalSales()}`);
//         console.log(`Միջին օրական վաճառք: ${this.averageSales()}`);
//     }

// }
// let store1 = new Store(
//     "Fresh Market",
//     "Yerevan",
//     150000,
//     180000,
//     200000,
//     170000
// )
// store1.print();

// << 5. >>
// class Book {
//     constructor(title, author, ...ratings) {
//         this.title = title;
//         this.author = author;
//         this.ratings = ratings;
//     }

//     bestRating() {
//         if (this.ratings.length === 0) {
//             return 0;
//         }

//         let max = this.ratings[0];

//         for (let rating of this.ratings) {
//             if (rating > max) {
//                 max = rating;
//             }
//         }

//         return max;
//     }

//     hasExcellent() {
//         for (let rating of this.ratings) {
//             if (rating === 10) {
//                 return true;
//             }
//         }

//         return false;
//     }
// }

// // Օրինակ
// let book = new Book(
//     "Harry Potter",
//     "J. K. Rowling",
//     8,
//     9,
//     10,
//     7
// );

// console.log(book.bestRating());    // 10
// console.log(book.hasExcellent());  // true


// // << 1. hesht >>
// class Student {
//     constructor(name, surname, ...ranks) {
//         this.name = name;
//         this.surname = surname;
//         this.ranks = ranks;
//     }

//     avg() {
//         return this.ranks.length
//             ? this.ranks.reduce((sum, num) => sum + num, 0) / this.ranks.length
//             : 0;
//     }

//     print() {
//         console.log
//             (`
//             Anun: ${this.name},
//             Azganun: ${this.surname},
//             mijin gnahatakan: ${this.avg()}`);

//     }
// }

// const st1 = new Student("Marina", "Sahinyan", 20, 20, 20, 20);
// st1.print();

// << 2. hesht>>
// class Employee {
//     constructor(name, position, ...salaries) {
//         this.name = name;
//         this.position = position;
//         this.salaries = salaries;
//     }

//     averageSalary() {
//         return this.salaries.length
//             ? this.salaries.reduce((sum, salary) => sum + salary, 0) / this.salaries.length
//             : 0;
//     }

//     maxSalary() {
//         return this.salaries.length
//             ? Math.max(...this.salaries)
//             : 0;
//     }

//     countHighSalary() {
//         return this.salaries.filter(salary => salary > 300000).length;
//     }

//     print() {
//         console.log(`
// Anun: ${this.name}
// Masnagitutyun: ${this.position}
// Mijin ashxatavardz: ${this.averageSalary()}
// Aravelaguyn ashxatavardz: ${this.maxSalary()}
// 300000-ic bardzr ashxatavardzner: ${this.countHighSalary()}
// `);
//     }
// }

// const emp = new Employee(
//     "Marina",
//     "Programist",
//     300000,
//     250000,
//     400000,
//     120000
// );

// emp.print();

// << 3. hesht >>

// class Team {
//     constructor(name, sport, ...goals) {
//         this.name = name;
//         this.sport = sport;
//         this.goals = goals;
//     }

//     totalGoals() {
//         return this.goals.reduce((sum, goal) => sum + goal, 0);
//     }

//     avgGoals() {
//         return this.goals.length
//             ? this.totalGoals() / this.goals.length
//             : 0;
//     }

//     print() {
//         console.log(`
// Թիմի անունը: ${this.name}
// Մարզաձևը: ${this.sport}
// Ընդհանուր գոլեր: ${this.totalGoals()}
// Միջին գոլեր: ${this.avgGoals()}
// `);
//     }
// }

// const team = new Team(
//     "Ararat",
//     "Football",
//     2,
//     3,
//     1,
//     4,
//     0
// );

// team.print();

// << 4. hesht >>

// class Store {
//     constructor(name, address, ...sales) {
//         this.name = name;
//         this.address = address;
//         this.sales = sales;
//     }

//     totalSales() {
//         return this.sales.reduce((sum, sale) => sum + sale, 0);
//     }

//     averageSales() {
//         return this.sales.length
//             ? this.totalSales() / this.sales.length
//             : 0;
//     }

//     print() {
//         console.log(`
// Խանութ: ${this.name}
// Հասցե: ${this.address}
// Ընդհանուր վաճառք: ${this.totalSales()}
// Միջին օրական վաճառք: ${this.averageSales()}
// `);
//     }
// }

// const store1 = new Store(
//     "Fresh Market",
//     "Yerevan",
//     150000,
//     180000,
//     200000,
//     170000
// );

// store1.print();

// << 5.hesht >>
// class Book {
//     constructor(title, author, ...ratings) {
//         this.title = title;
//         this.author = author;
//         this.ratings = ratings;
//     }

//     bestRating() {
//         return this.ratings.length
//             ? Math.max(...this.ratings)
//             : 0;
//     }

//     hasExcellent() {
//         return this.ratings.includes(10);
//     }
// }

// // Օրինակ
// const book = new Book(
//     "Harry Potter",
//     "J. K. Rowling",
//     8,
//     9,
//     10,
//     7
// );

// console.log(book.bestRating());    // 10
// console.log(book.hasExcellent());  // true


// class Car {
//     static numberOfWheels = 4;
//     constructor(model, price, year, color) {
//         this.model = model;
//         this.price = price;
//         this.year = year;
//         this.color = color;

//     }

// }
// console.log(Car.numberOfWheels);

// class MyMath{
//     constructor(){
//         throw new Error ("Math is not a constructor")
//     }
//     static pow(a,b){
//         return a**b;
//     }
// }
// let math = new MyMath();
// console.log(MyMath,);

// class CountObj {
//     static counting = 0;
//     constructor() {
//         CountObj.counting++;
//     }




// }
// let obj1 = new CountObj();
// let obj2 = new CountObj();
// console.log(con);





//1 Prototype
// function Student(name, surname, ...ranks) {
//     this.name = name;
//     this.surname = surname;
//     this.ranks = ranks;
// }

// Student.prototype.avg = function () {
//     return this.ranks.length
//         ? this.ranks.reduce((sum, num) => sum + num, 0) / this.ranks.length
//         : 0;
// };

// Student.prototype.print = function () {
//     console.log(`
// Anun: ${this.name}
// Azganun: ${this.surname}
// Mijin gnahatakan: ${this.avg()}
// `);
// };

// const st1 = new Student("Marina", "Sahinyan", 20, 20, 20, 20);

// st1.print();

// 2. Prototype

// function Employee(name, position, ...salaries) {
//     this.name = name;
//     this.position = position;
//     this.salaries = salaries;
// }

// Employee.prototype.averageSalary = function () {
//     return this.salaries.length
//         ? this.salaries.reduce((sum, salary) => sum + salary, 0) / this.salaries.length
//         : 0;
// };

// Employee.prototype.maxSalary = function () {
//     return this.salaries.length
//         ? Math.max(...this.salaries)
//         : 0;
// };

// Employee.prototype.countHighSalary = function () {
//     return this.salaries.filter(salary => salary > 300000).length;
// };

// Employee.prototype.print = function () {
//     console.log(`
// Name: ${this.name}
// Position: ${this.position}
// Average Salary: ${this.averageSalary()}
// Max Salary: ${this.maxSalary()}
// `);
// };

// const emp1 = new Employee("Anna", "Programmer", 250000, 320000, 400000, 290000);

// emp1.print();
// console.log(emp1.countHighSalary());

// 3.prototype-ov
//
// function Team(name, sport, ...goals) {
//     this.name = name;
//     this.sport = sport;
//     this.goals = goals;
// }

// Team.prototype.totalGoals = function () {
//     return this.goals.reduce((sum, goal) => sum + goal, 0);
// };

// Team.prototype.avgGoals = function () {
//     return this.goals.length
//         ? this.totalGoals() / this.goals.length
//         : 0;
// };

// Team.prototype.print = function () {
//     console.log(`
// Team: ${this.name}
// Sport: ${this.sport}
// Total Goals: ${this.totalGoals()}
// Average Goals: ${this.avgGoals()}
// `);
// };

// const team1 = new Team("Barcelona", "Football", 2, 3, 1, 4, 2);

// team1.print();

// 4.prototype

// function Store(name, address, ...sales) {
//     this.name = name;
//     this.address = address;
//     this.sales = sales;
// }

// Store.prototype.totalSales = function () {
//     return this.sales.reduce((sum, sale) => sum + sale, 0);
// };

// Store.prototype.averageSales = function () {
//     return this.sales.length
//         ? this.totalSales() / this.sales.length
//         : 0;
// };

// Store.prototype.print = function () {
//     console.log(`
// Store: ${this.name}
// Address: ${this.address}
// Total Sales: ${this.totalSales()}
// Average Sales: ${this.averageSales()}
// `);
// };

// const store1 = new Store("MegaMarket", "Yerevan", 120000, 180000, 150000, 210000);

// store1.print();

// 5. prototype

// function Book(title, author, ...ratings) {
//     this.title = title;
//     this.author = author;
//     this.ratings = ratings;
// }

// Book.prototype.bestRating = function () {
//     return this.ratings.length
//         ? Math.max(...this.ratings)
//         : 0;
// };

// Book.prototype.hasExcellent = function () {
//     return this.ratings.includes(10);
// };

// const book1 = new Book("Harry Potter", "J. K. Rowling", 8, 9, 10, 7, 9);

// console.log("Best Rating:", book1.bestRating());
// console.log("Has Excellent:", book1.hasExcellent());


//                                OOP-metod(Inkapsulyacia)
// << Sahmanum >>
// Inkapsulyacian clasi pak dashteri nmijankyal metodneri mijocov dimelu hatkutyunn e :

// class Person {
//     name = null;
//     surname = null;
//     #salary = null;

//     fun1() {
//         return this.#salary
//     }
//     fun2(value) {
//         if(value > 0){

//         this.#salary = value;}
//         console.log("Asxhatavardz@ petqe mec lini 0-ic");

//     }

// }
// let person = new Person();
// person.name = "Artur"
// person.surname = "Sargsyan"
// person.fun2(-100000)
// console.log(person.fun1());


// class Person {
//     name = null;
//     surname = null;
//     #salary = null;

//     get salary() {
//         return this.#salary;
//     }
//     set salary(value) {
//         if (value > 0) {

//             this.#salary = value;

//         } else {
//             console.log("Asxhatavardz@ petqe mec lini 0-ic");
//         }
//     }

// };

// let person = new Person()
// person.name = "Artur"
// person.surname = "Sargsyan"
// console.log(person.salary);
// person.salary = 10000;
// console.log(person.salary);


// class Product {
//     #price;
//     #quantity;

//     constructor(price, quantity) {
//         if (price > 0) {
//             this.#price = price;
//         } else {
//             this.#price = 0;
//         }

//         if (quantity >= 0) {
//             this.#quantity = quantity;
//         } else {
//             this.#quantity = 0;
//         }
//     }

//     set price(value) {
//         if (value > 0) {
//             this.#price = value;
//         }
//     }

//     set quantity(value) {
//         if (value >= 0) {
//             this.#quantity = value;
//         }
//     }

//     get totalPrice() {
//         return this.#price * this.#quantity;
//     }
// }
// let obj = new Product(50, 200);
// console.log(obj.totalPrice);



//                                  << Tnayinner >>

//1.
// class Student {
//     constructor(name, surname, arrOfRate) {
//         this.name = name;
//         this.surname = surname;
//         this.arrOfRate = arrOfRate;
//     }

//     average() {
//         return this.arrOfRate.reduce((sum, rate) => sum + rate, 0) / this.arrOfRate.length;
//     }

//     info() {
//         return `${this.name} ${this.surname}, միջին գնահատական՝ ${this.average()}`;
//     }
// }

// const student1 = new Student("Diana", "Martirosyan", [18, 20, 19, 17]);

// console.log(student1.info());

// 2.
// class Rectangle {
//     constructor(width, height) {
//         this.width = width;
//         this.height = height;
//     }

//     getArea() {
//         return this.width * this.height;
//     }

//     getPerimeter() {
//         return 2 * (this.width + this.height);
//     }
// }

// const rectangle1 = new Rectangle(10, 5);

// console.log(rectangle1.getArea());
// console.log(rectangle1.getPerimeter());

// 3.
// class Car {
//     constructor(model, year, speed) {
//         this.model = model;
//         this.year = year;
//         this.speed = speed;
//     }

//     accelerate(value) {
//         this.speed += value;
//     }

//     brake(value) {
//         this.speed = Math.max(0, this.speed - value);
//     }

//     getSpeed() {
//         return this.speed;
//     }
// }

// const car1 = new Car("BMW", 2020, 100);

// car1.accelerate(30);
// console.log(car1.getSpeed());

// car1.brake(20);
// console.log(car1.getSpeed());

// car1.brake(100);
// console.log(car1.getSpeed());

// 4.
// class Circle {
//     constructor(radius) {
//         this.radius = radius;
//     }

//     getDiameter() {
//         return this.radius * 2;
//     }

//     getArea() {
//         return Math.PI * this.radius ** 2;
//     }

//     getCircumference() {
//         return 2 * Math.PI * this.radius;
//     }
// }

// const circle1 = new Circle(5);

// console.log(circle1.getDiameter());
// console.log(circle1.getArea());
// console.log(circle1.getCircumference());

// ...<<<<<<<<<<<<<<<>>>>>>>>>>>>>>>>
// 5.
// class BankAccount {
//     #balance;
//     constructor(balance) {
//         if (balance > 0) {
//             this.#balance = balance;
//         } else {
//             this.#balance = 0;
//         }
//     }

//     deposit(money) {
//         if (money > 0) {
//             this.#balance += money;
//         }
//     }

//     withdraw(money) {
//         if (money <= this.#balance) {
//             this.#balance -= money;
//         }
//     }

//     getBalance() {
//         return this.#balance;
//     }
// }

// const account = new BankAccount(1000);

// account.deposit(500);
// console.log(account.getBalance()); // 1500

// account.withdraw(300);
// console.log(account.getBalance()); // 1200

// 6.
// class User {
//     #password;

//     constructor(password) {
//         if (User.isValidPassword(password)) {
//             this.#password = password;
//         }
//     }

//     static isValidPassword(password) {
//         return password.length > 12 &&
//             /[A-Z]/.test(password) &&
//             /[a-z]/.test(password) &&
//             /\d/.test(password) &&
//             /\W/.test(password);
//     }

//     checkPassword(input) {
//         return input === this.#password;
//     }

//     changePassword(oldPass, newPass) {
//         if (
//             this.checkPassword(oldPass) &&
//             User.isValidPassword(newPass)
//         ) {
//             this.#password = newPass;
//         }
//     }
// }

// const user = new User("Diana1234567!");

// console.log(user.checkPassword("Diana1234567!")); // true

// user.changePassword("Diana1234567!", "NewPassword123!");

// console.log(user.checkPassword("NewPassword123!")); // true

// 7.
// class TemperatureSensor {
//     #celsius;

//     set celsius(value) {
//         if (typeof value === "number") {
//             this.#celsius = value;
//         }
//     }

//     getCelsius() {
//         return this.#celsius;
//     }

//     getFahrenheit() {
//         return this.#celsius * 9 / 5 + 32;
//     }
// }

// const sensor = new TemperatureSensor();

// sensor.celsius = 40

// console.log(sensor.getCelsius());    // 25
// console.log(sensor.getFahrenheit()); // 77

// 8.
// class Car {
//     #speed;

//     constructor(speed) {
//         if (speed >= 0 && speed <= 100) {
//             this.#speed = speed;
//         } else {
//             this.#speed = 0;
//         }
//     }

//     accelerate(value) {
//         this.#speed = Math.min(500, this.#speed + value);
//     }

//     brake(value) {
//         this.#speed = Math.max(0, this.#speed - value);
//     }

//     get getSpeed() {
//         return this.#speed;
//     }
// }

// const car = new Car(80);

// car.accelerate(50);
// console.log(car.getSpeed); // 130

// car.brake(30);
// console.log(car.getSpeed); // 100

// car.brake(200);
// console.log(car.getSpeed); // 0

// 9.
// class BankTransactions {
//     #pinCode;
//     #balance;


//     constructor() {
//         this.#balance = 0;
//     }

//     set pinCode(value) {
//         if (Number.isInteger(value) && value >= 1000 && value <= 9999) {
//             this.#pinCode = value;
//         }
//     }

//     get pinCode() {
//         return this.#pinCode;
//     }

//     deposit(pin, amount) {
//         if (pin === this.#pinCode && amount > 0) {
//             this.#balance += amount;
//         }
//     }

//     withdrow(pin, amount) {
//         if (
//             pin === this.#pinCode &&
//             amount > 0 &&
//             amount <= this.#balance
//         ) {
//             this.#balance -= amount;
//         }
//     }

//     get balance() {
//         return this.#balance;
//     }
// }

// const bank = new BankTransactions();

// bank.pinCode = 1234;

// bank.deposit(1234, 500);
// console.log(bank.balance); // 500

// bank.deposit(1111, 200);
// console.log(bank.balance); // 500

// bank.withdrow(1234, 200);
// console.log(bank.balance); // 300

// bank.withdrow(1234, 500);
// console.log(bank.balance); // 300//






// 10.
// class OnlineWallet {
//     #balance;
//     #password;

//     constructor(password) {
//         this.#balance = 0;

//         if (
//             password.length > 12 &&
//             /[A-Z]/.test(password) &&
//             /[a-z]/.test(password) &&
//             /[0-9]/.test(password) &&
//             /[^A-Za-z0-9]/.test(password)
//         ) {
//             this.#password = password;
//         }
//     }

//     addMoney(amount) {
//         if (amount > 0) {
//             this.#balance += amount;
//         }
//     }

//     pay(amount, pass) {
//         if (
//             pass === this.#password &&
//             amount > 0 &&
//             amount <= this.#balance
//         ) {
//             this.#balance -= amount;
//         }
//     }

//     get balance() {
//         return this.#balance;
//     }
// }

// let wallet = new OnlineWallet("HelloWorld123!");

// wallet.addMoney(1000);
// console.log(wallet.balance); // 1000

// wallet.pay(300, "HelloWorld123!");
// console.log(wallet.balance); // 700

//Jarangum
// class Song {
//     constructor(name, surname) {
//         this.name = name;
//         this.surname = surname;
//     };

// }
// class PopSong extends Song {};

// class ClassicalSong extends PopSong {
//     constructor(name, surname, age) {
//         super(name, surname)
//         this.age = age;
//     }
// }


// let obj = new PopSong("artur", "Sargsyan", 10)
// console.log(Object.getPrototypeOf(obj));

// class Parent {
//     hello() {
//         console.log("Parent");

//     }
// }
// class Child extends Parent {
//     hello() {
//         console.log("Child");

//     }
//     test() {
//         super.hello
//     }
// }
// let obj = new Child()
// obj.test()



// class Smartphone {
//     #battery;

//     constructor(battery) {
//         if (battery >= 0 && battery <= 100) {
//             this.#battery = battery;
//         } else {
//             this.#battery = 0;
//         }
//     }

//     charge(value) {
//         this.#battery = Math.min(100, this.#battery + value);
//     }

//     use(value) {
//         this.#battery = Math.max(0, this.#battery - value);
//     }

//     get battery() {
//         return this.#battery;
//     }
// }
// let phone = new Smartphone(50);

// console.log(phone.battery); // 50

// phone.charge(30);
// console.log(phone.battery); // 80

// phone.charge(50);
// console.log(phone.battery); // 100

// phone.use(20);
// console.log(phone.battery); // 80

// phone.use(100);
// console.log(phone.battery); // 0


// let obj1 = {
//     name: "Artur"
// }
// let obj2 = {
//     surname: "Sargsyan"
// }
// let obj3 = {
//     age: 25,
//     name: "Karen",
//     info: function () {
//         return this.name
//     }
// }
// let obj4 = Object.create(obj3)
// obj2.__proto__ = obj1;
// obj1.__proto__ = obj3;
// obj3.__proto__ = obj1;
// console.log(obj2.name);
// console.log(obj2.age);
// console.log(obj1.info());
// console.log(obj2.info());
// console.log(obj3.info());
// console.log(obj4.info());



// class Account {
//     constructor(owner, balance) {
//         this.owner = owner;
//         this.balance = balance;
//     }

//     deposit(amount) {
//         this.balance += amount;
//     }
// }

// class SavingsAccount extends Account {
//     constructor(owner, balance, interestRate) {
//         super(owner, balance);
//         this.interestRate = interestRate;
//     }

//     addInterest() {
//         this.balance += this.balance * this.interestRate / 100;
//     }
// }

// let account = new Account("Artur", 1000);

// account.deposit(500);

// console.log(account.owner);
// console.log(account.balance);


// let savings = new SavingsAccount("Karen", 2000, 10);

// savings.deposit(500);
// console.log(savings.balance);

// savings.addInterest();

// console.log(savings.balance);

//Tnayin asxhatanq
// 1.
// class Employee {
//     constructor(name, salary) {
//         this.name = name;
//         this.salary = salary;
//     }

//     yearlySalary() {
//         return this.salary * 12;
//     }
// }

// class Manager extends Employee {
//     constructor(name, salary, bonus) {
//         super(name, salary);
//         this.bonus = bonus;
//     }

//     yearlySalary() {
//         return super.yearlySalary() + this.bonus;
//     }
// }

// let manager = new Manager("Aram", 300000, 500000);

// console.log(manager.name);
// console.log(manager.yearlySalary());


// 2.
// class Book {
//     constructor(title, author, year) {
//         this.title = title;
//         this.author = author;
//         this.year = year;
//     }
// }

// class Ebook extends Book {
//     constructor(title, author, year, price) {
//         super(title, author, year);
//         this.price = price;
//     }
// }

// let book = new Ebook(
//     "Harry Potter",
//     "J.K. Rowling",
//     1997,
//     5000
// );

// console.log(book);

// 3.
// class University {
//     constructor(universityName, department) {
//         this.universityName = universityName;
//         this.department = department;
//     }
// }

// class Student extends University {
//     constructor(universityName, department, name, surname, admissionYear) {
//         super(universityName, department);

//         this.name = name;
//         this.surname = surname;
//         this.admissionYear = admissionYear;
//     }
// }

// let student = new Student(
//     "YSU",
//     "Informatics",
//     "Marina",
//     "Sahinyan",
//     2025
// );

// console.log(student);

// 4.
// class Car {
//     constructor(model) {
//         this.model = model;
//     }

//     start() {
//         console.log("Մեքենան շարժվում է․․․");
//     }
// }

// class Bus extends Car {
//     constructor(model, seats) {
//         super(model);
//         this.seats = seats;
//     }

//     openDoors() {
//         console.log("Մեքենայի դռները բացվեց․․․");
//     }
// }

// let bus = new Bus("Mercedes", 50);

// console.log(bus.model);
// console.log(bus.seats);

// bus.start();
// bus.openDoors();

// 5.
// class Employee {
//     constructor(name) {
//         this.name = name;
//     }

//     work() {
//         console.log("Աշխատանքի սկիզբ");
//     }
// }

// class Developer extends Employee {
//     constructor(name, language) {
//         super(name);
//         this.language = language;
//     }

//     code() {
//         console.log("Կոդավորումը սկսված է");
//     }
// }

// let developer = new Developer("Marina", "JavaScript");

// console.log(developer.name);
// console.log(developer.language);

// developer.work();
// developer.code();

// 6.
// class Device {
//     constructor(brand) {
//         this.brand = brand;
//     }

//     turnOn() {
//         console.log("Սարքը միացված է");
//     }
// }

// class Phone extends Device {
//     constructor(brand, simCount) {
//         super(brand);
//         this.simCount = simCount;
//     }

//     call() {
//         console.log("Զանգի հասանելիություն");
//     }
// }

// let phone = new Phone("Samsung", 2);

// console.log(phone.brand);
// console.log(phone.simCount);

// phone.turnOn();
// phone.call();

// << Tnayinner >>

// 1.
// class Shop {
//     constructor(name, price) {
//         this.name = name;
//         this.price = price;
//     }

//     getPrice() {
//         return this.price;
//     }
// }

// class DiscountShop extends Shop {
//     constructor(name, price, day) {
//         super(name, price);
//         this.day = day;
//     }

//     getPrice() {
//         if (this.day % 2 !== 0) {
//             return this.price * 1.2;
//         } else {
//             return this.price * 1.3;
//         }
//     }
// }

// let product = new DiscountShop("T-shirt", 100, 5);
// console.log(product.getPrice());

// 2.
// class TaxiRide {
//     constructor(distance, pricePerKm) {
//         this.distance = distance;
//         this.pricePerKm = pricePerKm;
//     }

//     getPrice() {
//         return this.distance * this.pricePerKm;
//     }
// }

// class NightTaxiRide extends TaxiRide {
//     constructor(distance, pricePerKm, hour) {
//         super(distance, pricePerKm);
//         this.hour = hour;
//     }

//     getPrice() {
//         if (this.hour > 22 || this.hour < 6) {
//             return super.getPrice() * 1.25;
//         } else {
//             return super.getPrice() * 1.1;
//         }
//     }
// }

// let taxi = new NightTaxiRide(10, 500, 7);
// console.log(taxi.getPrice());

// 3.
// class Parking {
//     constructor(hours, pricePerHour) {
//         this.hours = hours;
//         this.pricePerHour = pricePerHour;
//     }

//     getPrice() {
//         return this.hours * this.pricePerHour;
//     }
// }

// class WeekendParking extends Parking {
//     constructor(hours, pricePerHour, day) {
//         super(hours, pricePerHour);
//         this.day = day;
//     }

//     getPrice() {
//         if (this.day === "Saturday" || this.day === "Sunday") {
//             return super.getPrice() * 1.4;
//         } else {
//             return super.getPrice() * 1.15;
//         }
//     }
// }

// let parking = new WeekendParking(5, 1000, "Sunday");
// console.log(parking.getPrice());


// 4.
// class Delivery {
//     constructor(weight, pricePerKg) {
//         this.weight = weight;
//         this.pricePerKg = pricePerKg;
//     }

//     getPrice() {
//         return this.weight * this.pricePerKg;
//     }
// }

// class ExpressDelivery extends Delivery {
//     constructor(weight, pricePerKg, level) {
//         super(weight, pricePerKg);
//         this.level = level;
//     }

//     getPrice() {
//         if (this.level === 3) {
//             return super.getPrice() * 1.5;
//         } else if (this.level === 2) {
//             return super.getPrice() * 1.3;
//         } else {
//             return super.getPrice() * 1.1;
//         }
//     }
// }

// let delivery = new ExpressDelivery(10, 500, 3);
// console.log(delivery.getPrice());

// 5.

// class CinemaTicket {
//     constructor(price) {
//         this.price = price;
//     }

//     getPrice() {
//         return this.price;
//     }
// }

// class EveningTicket extends CinemaTicket {
//     constructor(price, hour) {
//         super(price);
//         this.hour = hour;
//     }

//     getPrice() {
//         if (this.hour >= 18 && this.hour <= 20) {
//             return super.getPrice() * 1.35;
//         } else {
//             return super.getPrice() * 1.15;
//         }
//     }
// }

// let ticket = new EveningTicket(3000, 19);
// console.log(ticket.getPrice());

// 6.
// class GymMembership {
//     constructor(monthlyPrice) {
//         this.monthlyPrice = monthlyPrice;
//     }

//     getPrice() {
//         return this.monthlyPrice;
//     }
// }

// class PersonalTrainerMembership extends GymMembership {
//     constructor(monthlyPrice, visits) {
//         super(monthlyPrice);
//         this.visits = visits;
//     }

//     getPrice() {
//         if (this.visits > 10) {
//             return super.getPrice() * 1.5;
//         } else {
//             return super.getPrice() * 1.25;
//         }
//     }
// }

// let gym = new PersonalTrainerMembership(20000, 12);
// console.log(gym.getPrice());

// 7.
// class HotelRoom {
//     constructor(pricePerNight, nights) {
//         this.pricePerNight = pricePerNight;
//         this.nights = nights;
//     }

//     getPrice() {
//         return this.pricePerNight * this.nights;
//     }
// }

// class SeaViewRoom extends HotelRoom {
//     constructor(pricePerNight, nights, season) {
//         super(pricePerNight, nights);
//         this.season = season;
//     }

//     getPrice() {
//         if (this.season === "summer") {
//             return super.getPrice() * 1.6;
//         } else {
//             return super.getPrice() * 1.3;
//         }
//     }
// }

// let hotel = new SeaViewRoom(30000, 5, "summer");
// console.log(hotel.getPrice());

// 8.
// class InternetPackage {
//     constructor(price) {
//         this.price = price;
//     }

//     getPrice() {
//         return this.price;
//     }
// }

// class UnlimitedPackage extends InternetPackage {
//     constructor(price, usedGB) {
//         super(price);
//         this.usedGB = usedGB;
//     }

//     getPrice() {
//         if (this.usedGB > 100) {
//             return super.getPrice() * 1.4;
//         } else {
//             return super.getPrice() * 1.2;
//         }
//     }
// }

// let internet = new UnlimitedPackage(10000, 150);
// console.log(internet.getPrice());

// Polimorfizi sahmanum@
// Պոլիմորֆիզմը OOP-ի հիմնական սկզբունքներից է,
// որի դեպքում նույն մեթոդը տարբեր դասերում կարող է ունենալ տարբեր իրականացում։
//  Այսինքն՝ մենք կանչում ենք նույն մեթոդի անունը,
//  բայց արդյունքը կախված է նրանից, թե որ դասի օբյեկտի հետ ենք աշխատում։

// class Developer {
//     constructor(name, surname,fixedSalary, experience) {
//         this.name = name;
//         this.surname = surname;
//         this.experience = experience;
//         this.salary = salary;
//     }

//     getSalary() {
//         return this.salary;
//     }
// }

// class Person {
//     constructor(name, surname, passportID, studentID, salary) {
//         this.name = name
//         this.surname = surname
//         this.passportID = passportID
//         this.studentID = studentID
//         this.salary = salary
//         this.courses = []
//     }
//     getName() {
//         return this.name;
//     }
//     setName(value) {
//         this.name = value
//     }
//     getFullName() {
//         return [this.name, this.surname]
//     }
//     getPassportID() {
//         return this.passportID
//     }
//     getStudenID() {
//         return this.studentID
//     }
//     getCourses() {
//         return this.courses
//     }
//     addCourses(value) {
//         this.courses.push(value)
//     }
//     clearCourses() {
//         this.courses = []
//     }
// }
// let person1 = new Person("Ani", "Karapetyan", "10i0", "aihw", 300000)
// person1.addCourses('javascript')
// person1.addCourses("backend")
// console.log(person1);

// function student(obj) {
//     return `Student ID - ${obj.getStudenID()} ,courses - ${obj.getCourses()} `
// }

// function data() {
//     let coffeeData = {
//         coffee: 1,
//         sugar: 7
//     };

//     setTimeout(() => {
//         let coffeeDrinkerCount = coffeeData.coffee;

//         console.log("Սուրճ խմողների քանակը՝", coffeeDrinkerCount);
//         console.log("Շաքարավազի քանակը՝", coffeeData.sugar);
//     }, 1000);
// }

// data();
// console.log(student(person1));

// console.log(student{
//     getStudenID() {
//         return person1.getStudenID
//     }

//     getCourses() {
//         return person1.getCourses
//     }
// });

// function bank(obj) {
//     return `Name - ${obj.getName()}, Surname - ${obj.surname},
//      Student ID - ${obj.getStudenID()}, Salary - ${obj.salary}`;
// }

// console.log(bank(person1));

// console.log(bank({
//     getName(){
//         return person1.getName()
//     },
//     getPassportID(){
//         return person1.getPassportID
//     },
//     salary: person1.salary
// })

// let data = {
//     coffee: 7,
//     sugar: 10
// };

// function addCoffee(n) {
//     let time = Math.random() * 500 * n

//     setTimeout(() => {
//         if (data.coffee - n >= 0) {
//             console.log(n + "coffee added");
//             data.coffee -= n
//         } else {
//             console.log("no enough coffee");

//         }

//     }, time)
// }

// function addSugar(n) {
//     let time = Math.random() * 500 * n

//     setTimeout(() => {
//         if (data.coffee - n >= 0) {
//             console.log(n + "Sugar added");
//             data.coffee -= n
//         } else {
//             console.log("no enough Sugar");

//         }

//     }, time)
// }

// function addWater(n) {
//     let time = Math.random() * 500 * n

//     setTimeout(() => {
//         console.log(n + "Water added");

//     }, time)
// }

// function setOnFIre() {
//     console.log("On fire ...");

//     setTimeout(() => {
//         console.log("Ready");

//     }, 5000)
// }
// function makeCoffee(n) {
//     addCoffee(n)
//     addSugar(n)
//     addWater(n)
//     setOnFIre(n)
//     console.log("Enjoy");

// }
// makeCoffee(5)

// let data = {
//     coffee: 7,
//     sugar: 10
// };

// function addCoffee(n, callback) {
//     let time = Math.random() * 500 * n;

//     setTimeout(() => {
//         if (data.coffee - n >= 0) {
//             console.log(n + " coffee added");
//             data.coffee -= n;
//             callback();
//         } else {
//             console.log("not enough coffee");
//         }
//     }, time);
// }

// function addSugar(n, callback) {
//     let time = Math.random() * 500 * n;

//     setTimeout(() => {
//         if (data.sugar - n >= 0) {
//             console.log(n + " sugar added");
//             data.sugar -= n;
//             callback();
//         } else {
//             console.log("not enough sugar");
//         }
//     }, time);
// }

// function addWater(n, callback) {
//     let time = Math.random() * 500 * n;

//     setTimeout(() => {
//         console.log(n + " water added");
//         callback();
//     }, time);
// }

// function setOnFire(callback) {
//     console.log("On fire ...");

//     setTimeout(() => {
//         console.log("Ready");
//         callback();
//     }, 5000);
// }
// function checkBalance(balance, price) {
//     return new Promise((resolve, reject) => {

//         if (price < 0) {
//             reject("Invalid price");
//         }
//         else if (balance >= price) {
//             resolve("Payment successful");
//         }
//         else {
//             reject("Not enough money");
//         }

//     });
// }
// function makeCoffee(n) {

//     addCoffee(n, () => {

//         addSugar(n, () => {

//             addWater(n, () => {

//                 setOnFire(() => {

//                     console.log("Enjoy");

//                 });

//             });

//         });

//     });

// }

// makeCoffee(3);

// Promisis sahmanum
// Promise-ի սահմանումը

// Promise-ը JavaScript-ում օբյեկտ է, որը ներկայացնում է այնպիսի գործողության ապագա արդյունքը,
// որը կարող է անմիջապես պատրաստ չլինել։
//  Promise-ը հիմնականում օգտագործվում է ասինքրոն գործողությունների ժամանակ։

// Օրինակ՝ երբ տվյալներ ենք ստանում server-ից, սպասում ենք որոշակի ժամանակ,
// ներբեռնում ենք ֆայլ և այլն, գործողությունը միանգամից չի ավարտվում։ Այդ դեպքում կարող ենք օգտագործել Promise։
//  uni ereq himnakan vichak

//  1. pending - erb der @ntacqi meje , ev haytni che ardyunq@

// 2. fulfiled -  erb hajoxutyamb avartvele promis@ , arden ayd jamanak veradzardznume

// 3. rejected - erb vor promis@ merjvele

// function checkBalance(balance, price) {
//     return new Promise((resolve, reject) => {

//         if (price <= 0) {
//             reject("Invalid price");
//         }
//         else if (balance >= price) {
//             resolve("Payment successful");
//         }
//         else {
//             reject("Not enough money");
//         }

//     });
// }
// checkBalance(1000, 0)
//     .then(result => {
//         console.log(result);
//     })
//     .catch(error => {
//         console.log(error);
//     });

// Promise.any(arr)- Vorpes parametr stanume Promsineric kazmvac zangvac  ev veradzardzmume ayn promis@ ,vorn
// arajinne katarvum , kam error , ete bolor@ merjvum en :

// Promise.race()- Vorpes parametr stanume Promisneric kazmvac zangvac ev veradardznume arajin katarvac ,
// kam merjvac promisi tvyal@:




// let str = "abc123";
// let count = 0;

// for (let i = 0; i < str.length; i++) {
//     if (str[i] >= "0" && str[i] <= "9") {
//         count++;
//     }
// }

// console.log(count);

// let a = '2023-08-09'
// let result = a.split("-").reverse().join(".")
// console.log(result);


// let str = "aaxbkbcmcana";

// let result = str
//     .split("")
//     .filter(char => str.indexOf(char) === str.lastIndexOf(char))
//     .join("");

// console.log(result);


// let arr = [1, 0, 6, 8, 7, 9, 14, 25];

// let result = arr.filter((value, index) => (value + index) % 2 !== 0);

// console.log(result);

// function sumOdd(a, b) {
//     let sum = 0;

//     for (let i = a; i <= b; i++) {
//         if (i % 2 !== 0) {
//             sum += i;
//         }
//     }

//     return sum;
// }

// console.log(sumOdd(2, 10));



// function reverseObject(obj) {
//     let newObj = {};

//     for (let key in obj) {
//         newObj[obj[key]] = key;
//     }

//     return newObj;
// }

// const obj = {
//     a: 10,
//     b: 20,
//     c: 30
// };

// console.log(reverseObject(obj));

// function reverseObject(obj) {
//     let newObj = {};
//     for (let key in obj) {
//         newObj[obj[key]] = key;
//     }
//     return newObj;

// }
// const obj = {
//     a: 10,
//     b: 20,
//     c: 30
// }
// console.log(reverseObject(obj));

// function changeObject(obj) {
//     return Object.fromEntries(
//         Object.entries(obj).map(([key, value]) => [
//             key.toUpperCase(),
//             value ** 2
//         ])
//     );
// }

// let obj = {
//     a: 2,
//     b: 3,
//     c: 4
// };

// console.log(changeObject(obj));

// class Restangle {
//     constructor(width, height) {
//         this.width = width;
//         this.height = this.height;

//     }
//     getArea() {
//         return this.width * this.height;
//     }
//     getPerimeter() {
//         return 2 * (this.width + this.height)
//     }
// }
// let rest = new Restangle(10, 20)
// console.log(rest.getArea())
// console.log(rest.getPerimeter());
//

// class Restangle {
//     constructor(width, height) {
//         this.width = width;
//         this.height = height;
//     }
//     getArea() {
//         return this.width * this.height
//     }
//     getPerimeter() {
//         return 2 * (this.width + this.height)
//     }
// }
// let restangle = new Restangle(5, 10)
// console.log(restangle.getArea());
// console.log(restangle.getPerimeter());

// class Animal {
//     constructor(name, age) {
// //         this.name = name;
// //         this.age = age;
// //     }
// // }

// // class Dog extends Animal {
// //     constructor(name, age) {
// //         super(name, age);

// //     }
// // }

// // const dog = new Dog("Rex", 3);
// // const animal = new Animal("Murka", 4);

// // console.log(dog.name);
// // console.log(animal.name);
// // console.log(animal.age);
// // console.log(dog.age);
// let start = new.performance
// const bubbleSort = (arr) => {
//     const len = arr.length;
//     let count = 0;
//     for (let i = 0; i < len; i++) {
//         for (let j = 0; j < len; j++) {
//             count++;
//             if (arr[j] > arr[j + 1]) {
//                 const big = arr[j];
//                 arr[j] = arr[j + 1];
//                 arr[j + 1] = big;
//             }
//         }
//     }
//     console.log(`Total iterations: ${count}`);
//     return arr;
// }

// arr1 = [2, 4, 6, 8, 9, 2, 4];

// console.log(bubbleSort(arr1));

// const animal1 = {
//     species1: "dog",
//     age1: 5,
//     color1: "Brown"
// };

// const animal2 = {
//     species2: "Cat",
//     age2: 5,
//     color2: "Black"
// };

// const animal3 = {
//     species3: "Bird",
//     age3: 5,
//     color3: "White"
// };



// console.log(animal1.color2); // White
// console.log(animal2.color3); // Black
// console.log(animal3.color1); // Brown

// function bsort(arr) {
//     let start = performance.now();

//     let count = 0;

//     for (let i = 0; i < arr.length - 1; i++) {
//         let swapped = false;

//         for (let j = 0; j < arr.length - 1 - i; j++) {
//             count++;

//             if (arr[j] > arr[j + 1]) {
//                 let temp = arr[j];
//                 arr[j] = arr[j + 1];
//                 arr[j + 1] = temp;

//                 swapped = true;
//             }
//         } ``

//         if (!swapped) {
//             break;
//         }
//     }

//     let end = performance.now();

//     console.log("Comparisons:", count);
//     console.log("Execution time:", (end - start).toFixed(5), "ms");

//     return arr;
// }

// console.log(bsort([2, 5, 1, 7, 3, 9, 10]));

// const animal1 = {
//     species1: 'Dog',
//     age1: 5,
//     color1: 'Brown',
// };

// const animal2 = {
//     species2: 'Cat',
//     age2: 3,
//     color2: 'Black',
// };

// const animal3 = {
//     species3: 'Bird',
//     age3: 2,
//     color3: 'Green',
// };

// // animal1.__proto__ = animal2;
// // animal2.__proto__ = animal3;
// Object.setPrototypeOf(animal1, animal2);
// Object.setPrototypeOf(animal2, animal3);

// console.log(animal1.color2); // Black
// console.log(animal1.color1); // Brown
// console.log(animal1.color3); //

// function makeCoffee(callback) {
//     console.log("Surchi patrastum@ sksvec");

//     setTimeout(callback, 2000);
// }

// function heatWater(callback) {
//     console.log("Jur@ taqacav ");

//     setTimeout(callback, 3000);
// }

// function pourCoffee(callback) {
//     console.log("Surch@ lcvec bajaki mej");

//     setTimeout(callback, 2000);
// }

// function addSugar(callback) {
//     console.log("Avelacrecinq shaqaravaz@ ");

//     setTimeout(callback, 1000);
// }

// function finishCoffee() {
//     console.log("Surch@ patraste");
// }

// makeCoffee(function () {
//     heatWater(function () {
//         pourCoffee(function () {
//             addSugar(function () {
//                 finishCoffee();
//             });
//         });
//     });
// });

// function getProduct(callback) {
//     console.log("Getting product from website...");

//     setTimeout(function () {
//         console.log("Product received from database");
//         callback();
//     }, 3000);
// }

// function checkStock(callback) {
//     console.log("Checking product stock...");

//     setTimeout(function () {
//         console.log("Product is available");
//         callback();
//     }, 1000);
// }

// function makePayment() {
//     console.log("Payment successful!");
// }

// getProduct(function () {
//     checkStock(function () {
//         makePayment();
//     });
// });


// function getProduct() {
//     return new Promise(function (resolve) {
//         console.log("Getting product from website...");

//         setTimeout(function () {
//             console.log("Product received from database");
//             resolve();
//         }, 3000);
//     });
// }

// function checkStock() {
//     return new Promise(function (resolve) {
//         console.log("Checking product stock...");

//         setTimeout(function () {
//             console.log("Product is available");
//             resolve();
//         }, 1000);
//     });
// }

// function makePayment() {
//     console.log("Payment successful!");
// }

// getProduct()
//     .then(function () {
//         return checkStock();
//     })
//     .then(function () {
//         makePayment();
//     });