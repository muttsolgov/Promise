// console.log(1);
// console.log(2);


// let promise = new Promise(function(resolve, reject) {
//  	// функция-исполнитель (executor)
// 	// "певец"
//     setTimeout(() => resolve("done"), 5000);
    
// });

// console.log(promise);
// console.log(3);
// console.log(4);

// let promise_my = new Promise(function(resolve, reject){
//     setTimeout(() => reject("Ошибка при подключению к серверу"), 5000);

// }) 
// console.log(promise_my);



// Потребители: then, catch

// let promise = new Promise(function(resolve, reject) {
//     setTimeout(() => resolve("done!"), 1000);

// }) ;
// //resolve запустит первую функцию, переданную в .then
// promise.then(
//     result => alert(result), // выведет "done!" через одну секуну
//     error => alert(error) // не будет запущена
// );
// console.log(promise);

// let promise2 = new Promise(function(resolve, reject) {
//     setTimeout(() => resolve("Ошибка"), 1000);

// }) ;
// //resolve запустит первую функцию, переданную в .then
// promise2.catch(
//     result => alert(result), // выведет "done!" через одну секуну
//     error => alert(error) // не будет запущена          
// );
// console.log(promise2);


let promise3 = new Promise((resolve, reject) => {
  setTimeout(() => resolve("value"), 2000);
})
  .finally(() => alert("Промис завершён")) // срабатывает первым
  .then(result => alert(result)); // <-- .then показывает "value"

