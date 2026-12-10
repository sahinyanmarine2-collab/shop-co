
// //Exercise 1:Вернуть только чётные числа из массива
// function getevennumber(arr) {
//     let result = []
//     for (let num of arr) {
//         if (num % 2 === 0) {
//             result.push(num)
//         }
//     }
//     return result
// }
// const numbers = [1, 2, 3, 4, 5, 6]
// console.log(getevennumber(numbers))

// //Exercise 2 first methode:Развернуть массив
// function reverse(arr) {
//     let result = [];

//     for (let i = arr.length - 1; i >= 0; i--) {
//         result.push(arr[i])
//     }
//     return result
// }
// console.log(reverse([1, 2, 3, 4, 5]))

// //Exercise 2 Second methode:Развернуть массив
// const arr = [1, 2, 3, 4, 5]
// arr.reverse()
// console.log(arr)

// //Exercise 3:Посчитать сколько раз встречается число
// function countnumber(arr, target) {
//     let count = 0
//     for (let num of arr) {
//         if (num === target) {
//             count++
//         }
//     }
//     return count
// }
// console.log(" countnumber = ", countnumber([1, 2, 3, 2, 4, 2], 2))

// //Exercise 4:Убрать дубликаты
// function deletedublnumb(arr) {
//     let result2 = []
//     for (let numb of arr) {
//         if (!result2.includes(numb)) {
//             result2.push(numb)

//         }
//     }
//     return result2

// }
// console.log(deletedublnumb([1, 2, 2, 3, 3, 4, 4, 4]))

// //Exercise 5:Создать объект пользователя
// const user = {
//     name: "Diana",
//     age: 25,
//     country: "Armenia"
// }
// console.log("Usersname = ", user?.name)
// console.log("Usersage = ", user?.age)
// console.log("Userscountry = ", user?.country)

// //Exercise 6:Метод в объекте
// const user2 = {
//     name: "Diana",

//     sayhello: function () {
//         console.log("Hello, " + this.name)
//     }
// }
// user2.sayhello()

// //Exercise 7:Преобразовать массив чисел в строки
// const numbers2 = [1, 2, 3, 4]
// const result = numbers2.map(num => String(num))
// console.log(result)

// //Exercise 8:Умножить все числа на 2
// const numbers3 = [2, 4, 6, 8, 10, 3]
// const result3 = numbers3.map(n => n * 2)
// console.log(result3)

// //Exercise 9:Найти сумму цифр числа
// function digitnumber(num) {
//     let str = String(num)
//     let sum = 0

//     for (let digit of str) {
//         sum += Number(digit)
//     }
//     return sum
// }
// console.log(digitnumber(12345678910))

// //Exercise 10:Перевернуть строку
// function reversestring(str) {
//     return str.split("").reverse().join("")
// }
// console.log(reversestring("Hello,Alice"))

// //Exercise 11:Проверить палиндром abba
// function ispalindrome(str) {
//     return str === str.split("").reverse().join("")
// }
// console.log(ispalindrome("abba"))
// console.log(ispalindrome("abbc"))

// //Exercise 12:Найти среднее значение массива
// function average(arr) {
//     let sum1 = 0
//     for (let aver of arr) {
//         sum1 += aver
//     }
//     return sum1 / arr.length
// }
// console.log(average([10, 20, 30, 40]))

// //Exercise 13:Удалить все нули
// function delzero(n) {
//     let result4 = []
//     for (let num of n) {
//         if (num !== 0) {
//             result4.push(num)
//         }
//     }
//     return result4
// }
// console.log(delzero([1, 2, 3, 4, 0, 0]))

// //Exercise 14:Разделить массив на чётные и нечётные and return object with even, odd keys
// function splitoddeven(arr) {
//     let result = {
//         even: [],
//         odd: []
//     }
//     for (let num1 of arr) {
//         if (num1 % 2 === 0) {
//             result.even.push(num1)
//         }
//         else {
//             result.odd.push(num1)
//         }
//     } return result
// }
// console.log(splitoddeven([1, 2, 3, 4, 5, 6]));

// //Exercise 15:Найти самый длинный элемент в массиве строк
// function longestString(arr) {
//     let longest = arr[0]

//     for (let str of arr) {
//         if (str.length > longest.length) {
//             longest = str
//         }
//     }

//     return longest
// }

// console.log(longestString(["hi", "hello", "bye"]))

// //Exercise 16:Сгруппировать одинаковые элементы and return object give count
// function countElements(arr) {
//     let result = {};

//     for (let item of arr) {
//         if (result[item]) {
//             result[item] += 1;
//         } else {
//             result[item] = 1;
//         }
//     }

//     return result;
// }

// console.log(countElements([1, 2, 2, 2, 2, 4, 3, 3, 3]));

// //Exercise 17: Сделать свою функцию includes
// function myIncludes(arr, value) {
//     for (let item of arr) {
//         if (item === value) {
//             return true;
//         }
//     }
//     return false;
// }

// console.log(myIncludes([1, 2, 3], 2));
// console.log(myIncludes([1, 2, 3], 5));




// /*//Varjutyun 1. Изменить текст элемента
// const element = document.getElementById("text1")
// element.textContent = "Hello World"

// //Varjutyun 2. Изменить цвет текста
// element.style.color = "red"*/

// const text1 = document.querySelectorAll(".text1")
// console.log(text1)
// for (let item of text1) {
//     console.log(item)
//     item.textContent = "Hello World"
//     item.style.color = "blue"
// }

// //Varjutyun 3. Изменить фон блока
// const box = document.getElementById("box")
// box.style.backgroundColor = "yellow"

// //Varjutyun 4. Изменить размер шрифта
// const text = document.getElementById("text2")
// text.style.fontSize = "20px"

// //Varjutyun 5. Скрыть элемент
// const block = document.getElementById("block")
// const btn = document.getElementById("btn1")
// btn.onclick = function () {
//     block.style.display = "none"
// }

// //Varjutyun 6. Показать скрытый элемент
// const texthidden = document.getElementById("text3")
// const showbtn = document.getElementById("btn2")

// showbtn.onclick = function () {
//     texthidden.style.display = "block"
// }

// //Varjutyun 7. Переключение текста кнопкой
// const text4 = document.getElementById("text4")
// const btn3 = document.getElementById("btn3")

// btn3.onclick = function () {
//     text4.textContent = "Text Renaimed"
// }

// //Varjutyun 8. Получить текст из input
// const input = document.getElementById("input")
// const btn4 = document.getElementById("btn4")
// const message = document.getElementById("message")

// btn4.onclick = function () {
//     message.textContent = input.value
// }

// //Varjutyun 9. Очистить input
// const input2 = document.getElementById("input2")
// const btn5 = document.getElementById("btn5")
// btn5.onclick = function () {
//     input2.value = ""
// }

// //Varjutyun 10. Изменить картинку
// const image = document.getElementById("image")
// const btn6 = document.getElementById("btn6")
// btn6.onclick = function () {
//     image.src = "assets/images/javascript.png"
//     image.width = 200
//     image.height = 200
// }

// //Varjutyun 11. Изменить ссылку
// const btn7 = document.getElementById("btn7")
// const link = document.getElementById("link")
// btn7.onclick = function () {
//     link.href = "https://youtube.com"
//     link.textContent = "Go to Youtube"
// }

// //Varjutyun 12. Добавить класс элементу
// const btn8 = document.getElementById("btn8")
// const box1 = document.getElementById("box1")

// btn8.onclick = function () {
//     box1.classList.add("active")
// }

// //Varjutyun 13. Удалить класс у элемента
// const btn9 = document.getElementById("btn9")
// const box2 = document.getElementById("box2")

// btn9.onclick = function () {
//     box2.classList.remove("remove")
// }

// //Varjutyun 14. Переключать класс
// const box3 = document.getElementById("box3")
// const btn10 = document.getElementById("btn10")
// btn10.onclick = function () {
//     box3.classList.toggle("toggle")
// }

// //Varjutyun 15. Создать новый элемент
// const btn11 = document.getElementById("btn11")
// btn11.onclick = function () {
//     const p = document.createElement("p")
//     p.textContent = "Hello,this is a new paragraph"
//     document.body.appendChild(p)
// }

// //Varjutyun 16. Добавить элемент в список
// const btn12 = document.getElementById("btn12")
// const list = document.getElementById("list")
// const input3 = document.getElementById("input3")
// btn12.onclick = function () {
//     const message3 = input3.value
//     const li = document.createElement("li")
//     li.textContent = message3
//     list.appendChild(li)
//     input3.value = ""
// }

// //Varjutyun 17. Удалить элемент со страницы
// const btn13 = document.getElementById("btn13")
// const list2 = document.getElementById("list2")
// btn13.onclick = function () {
//     if (list2.lastElementChild) {
//         list2.removeChild(list2.lastElementChild)
//     }
// }

// //Varjutyun 18. Посчитать количество элементов
// const btn14 = document.getElementById("btn14")
// const result5 = document.getElementById("result5")
// btn14.onclick = function () {
//     const items = document.querySelectorAll("li")
//     result5.textContent = "Количество: " + items.length
// }

// //Varjutyun 19. Реакция на клик
// const btn15 = document.getElementById("btn15")
// btn15.onclick = function () {
//     console.log("Button clicked")
// }

// //Varjutyun 20. Счётчик кликов
// const btn16 = document.getElementById("btn16")
// const count = document.getElementById("count")
// let number4 = 0

// btn16.onclick = function () {
//     number4++
//     count.textContent = number4

// }

// if (true) {
//     let a = 10;
// }
// let a = 5;

// console.log(a)

