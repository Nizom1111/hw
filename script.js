// //🟩 Уровень 1 — базовый

// //🔹 Задание 1: Найти числа больше 50
// let numbers = [10, 65, 30, 80, 5, 99];

// console.log(numbers);


// for (let i = 0; i<numbers.length; i++) {
//     if (numbers[i]>50)
//     console.log(numbers[i]);
    
// }


// //🔹 Задание 2: Найти сумму всех чисел


// //🔹 Задание 3: Считать возраст и определить категорию


// let age = prompt('Здравствуйте, сколько Вам лет?')

// age = Number(age)


// if (age < 18) {  
//     alert("Несовершеннолетний")
//     console.log("Несовершеннолетний");
    
// } else if (age >= 18 && age <=60) {
//     alert("Взрослый");
//     console.log("Взрослый");
    
// } else {
//     alert("Пожилой человек");
//     console.log("Пожилой человек");
    
// }


//🟨 Уровень 2 — средни

//🔹 Задание 4: Разделить положительные и отрицательные

// let nums = [5, -3, 8, 0, -9, 12, -1];

// let positive = nums.filter(n => n > 0)
// let negative = nums.filter(n => n < 0)



// console.log("Positive:", positive);
// console.log("Negative", negative);


//🔹 Задание 5: Найти минимальное и максимальное число

// let arr = [45, 2, 77, 100, 5, 32];


// let min = Math.min(...arr);
// let max = Math.max(...arr);

// console.log(arr);

// console.log("Eng kichik son:", min);
// console.log("Eng katta son:", max);


// 6 topshiriqni qila olmadim

//🔹 Задание 7: Найти среднее значение

// let points = [60, 70, 80, 90, 100];

// console.log(points);

// for (let i =0; i <points.length; i++) {
//     if (points[i]%80==0) {
//         console.log(points[i]); 
//     }
// }


//🟥 Уровень 3 — продвинутый

//🔹 Задание 8: Фильтр чётных, нечётных и кратных 3

// let sonlar = [10, 15, 20, 25, 30, 33, 40];

// console.log(sonlar);


// let чётные = []
// let нечётные = []

// for (let i =0; i <sonlar.length; i++) {
//     if (sonlar[i]%2==0) {
//         чётные.push(sonlar[i])
// } else {
//          нечётные.push(sonlar[i])
// }