let days = document.getElementById("day")
let hours = document.getElementById("hours")
let minutes = document.getElementById("minut")
let secunds = document.getElementById("secunt")

const formatNum = num => num > 9 ? num : `0${num}`


const getTime = () => {
    setInterval(() => {
        let date = new Date()
        let start = new Date(0)
        let muhammadyusuf = new Date(2026, 8, 14)
        let difference = muhammadyusuf.getTime() - date.getTime()
        days.textContent = Math.floor(difference / 1000 / 60 / 60 / 24)
        hours.textContent = formatNum(Math.floor(difference / 1000 / 60 / 60 % 24)) 
        minutes.textContent = Math.floor(difference / 1000 / 60 % 60)
        secunds.textContent = Math.floor(difference / 1000 % 60)
    }, 1000)
}
getTime()

let timeout = setTimeout(() => {
    console.log("hello world");
}, 5000)

clearTimeout(timeout)
let interval = setInterval(() => {
    console.log("Hello World!");
}, 1000)
clearInterval(interval)














































// // Number sınıfının bazı yöntemleri ve açıklamaları
// const value = 123.456;

// console.log("Number.isFinite(value):", Number.isFinite(value));
// console.log("Number.isInteger(value):", Number.isInteger(value));
// console.log("Number.isNaN(value):", Number.isNaN(value));
// console.log("Number.isSafeInteger(value):", Number.isSafeInteger(value));
// console.log("Number.parseFloat('123.456'):", Number.parseFloat('123.456'));
// console.log("Number.parseInt('123', 10):", Number.parseInt('123', 10));
// console.log("value.toExponential(2):", value.toExponential(2));
// console.log("value.toFixed(2):", value.toFixed(2));
// console.log("value.toLocaleString():", value.toLocaleString());
// console.log("value.toPrecision(5):", value.toPrecision(5));
// console.log("value.toString(16):", value.toString(16));
// console.log("value.valueOf():", value.valueOf());

// Bu kod, JavaScript Number sınıfındaki statik ve örnek yöntemleri gösterir.
// - Number.isFinite: sayının sonsuz olup olmadığını kontrol eder.
// - Number.isInteger: tam sayı mı diye bakar.
// - Number.isNaN: NaN olup olmadığını döner.
// - Number.isSafeInteger: güvenli tam sayı aralığında mı diye kontrol eder.
// - Number.parseFloat / Number.parseInt: string ifadeyi sayıya çevirir.
// - toExponential: sayıyı üstel gösterimde döndürür.
// - toFixed: ondalık basamak sayısını sabitler.
// - toLocaleString: yerel ayara göre biçimlendirir.
// - toPrecision: toplam basamak sayısını ayarlar.
// - toString(radix): sayıyı farklı tabanlarda stringe çevirir.
// - valueOf: Number nesnesinin saf sayısal değerini alır.