// 1)  TASK_3
// var a=10;
// var res=(a%2==0)?"is a even number":"is a odd number";
// console.log(res);


// 2)
// var age=20;
// var res=(age>18)?"he is a adult":"he is minor";
// console.log(res);



// 3)
// var marks=90;
// var res=(marks>=90)?"A":(marks>=75)?"B":(marks>=60)?"C":(marks>=45)?"D":F;
// console.log(res);



// 4)
// var temp=11;
// var res=(temp>30)?"Hot":(temp>20)?"Warm":(temp>10)?"Cool":"Cold";
// console.log(res);


// 5)
// var age=22;
// var res=(age<=12)?"Child":(age<=19)?"Teen":(age<=64)?"Adult":"Senior";
// console.log(res);






// Task_4

// 1)
// var type="Standard membership";
// if(type=="Basic Membership"){
//     console.log("Access to only free books");

// }
// else if(type=="Standard membership"){
//     console.log("Access to free books and discounted paid books");
// }
// else if(type=="Premium Membership"){
//     console.log("Access to all books,including exclusive content");
// }
// else{
//     console.log("invalid access");
// }

// 2)
// var type="Vip Customers";
// var amount=499;
// var pay;
// if(type=="Regular Customers"){
//     if(amount<100){
//         console.log("no discount available");
//     }
//     else{
//         if((amount>100)&(amount<500)){
//             pay=amount-(amount*0.05)
//             console.log(pay);
//         }
//         else{
//             pay=amount-(amount*0.1);
//             console.log(pay);
//         }
//     }
// }
// else if(type=="Vip Customers"){
//     if(amount<100){
//         pay=amount-amount*0.1
//         console.log(pay);
//     }
//     else{
//         if((amount>100)&(amount<500)){
//             pay=amount-(amount*0.15)
//             console.log(pay);
//         }
//         else{
//             pay=amount-(amount*0.2);
//             console.log(pay);
//         }
//     }
// }
// else{
//     console.log("invalid user no discounts");
// }



// 3)
// var gpa=3.1;
// var activites=1;
// var ser_hours=80;
// var eligible=false;
// if(gpa>=3.5){
//     console.log("you are selected for merit-Based Scholarship");
//     eligible=true;
// }
// if((gpa>=3.0)&(activites>=2)){
//     console.log("you are selected fro leadership scholarship");
//     eligible=true;
// }
// if((gpa>=2.5)&(ser_hours>=100)){
//     console.log("you are selected fro Community service scholarship");
//     eligible=true;
// }
// if(!eligible){
//     console.log("not selected");
// }



// 4)


// var age=77;
// var day="sunday";
// var pay;
// if((day=="monday")||(day=="Tuesday")||(day=="wednesday")||(day=="thrusday")||(day=="friday")){
//     var amount=12;
//     if((age>12)&(age<65)){
//         pay=amount
//         console.log(pay);
//     }
//     else{
//         pay=amount-amount*0.5;
//         console.log(pay);
//     }
// }
// else if((day=="saturday")||(day=="sunday")){
//      var amount=15;
//     if((age>12)&(age<65)){
//         console.log(amount);
//     }
//     else{
//         pay=amount-amount*0.3;
//         console.log(pay);
//     }
// }
// else {
//     console.log("invalid user");
// }

// 5)


// var age=19;
// var count=95;
// var email="user@gmail.com";
// if(age<18){
//     console.log("unable to register");
// }
// else if(count>=100){
//     console.log("unable to register");
// }
// else if(email != null){
//     console.log("unable to register");
// }
// else{
//     console.log("you can register");
// }


// Task_5

// 1)---->
// for(var i=1;i<=50;i++){
//     if(i%5==0){
//         console.log(i);
//     }
// }

// 2)---->
// var sum=0;
// for(var i=1;i<=100;i++){
//     sum+=i;
// }
// console.log(sum);


// 3)---->

// var fact=1;
// var num=5
// for(var i=1;i<=num;i++){
//     fact*=i;
// }
// console.log(fact);

// 4)---->
// for(var i=10;i>0;i--){
//     console.log(i);
// }

// 5---->
// for(var i=65;i<=90;i++){
//     console.log(String.fromCharCode(i));
// }



// task--6

// 1---->//
// function greet(){
//     console.log("Hello!");
// }
// greet();

// 2--->
// function showMessage(){
//     console.log("This is a message!");
// }
// showMessage();

// 3-->
// function logInfo(){
//     console.log("Logging information...!");
// }
// logInfo();

// 4--->

// function startGame(){
//     console.log("Game Started...!");
//     endGame();
// }
// function endGame(){
//     console.log("Game Over...!");
// }
// startGame();

// 5--->
// function beginTask(){
//     console.log("Task Started...!");
//     finishTask();
// }
// function finishTask(){
//     console.log("Task Finished...!");
// }
// beginTask();









// task-7
// 1---->

// function greet(arg){
//     return arg;
// }
// var arg="hello there";
// console.log(greeting(arg));

// 2--->
// function add(a,b){
//     return a+b;
// }
// var a=add(20,30);
// console.log(a);

// 3--->
// function add(a){
//     return a*a;
// }
// var a=add(10);
// console.log(a);

// 4-->
// function avg(arr){
//     var sum=0;
//     var n=arr.length;
//     for(var i=0;i<arr.length;i++){
//             sum+=arr[i];
//     }
//     return sum/n;
// }
// var arr=[1,2,3,4];
// console.log(avg(arr));

// 5--->
// function vowel(str){
//     var str=str.toLowerCase();
//     var vow=0;
//     for(var i=0;i<str.length;i++){
//         var ch=str.charAt(i);
//         if(ch=='a'||ch=='e'||ch=='i'||ch=='o'||ch=='u'){
//             vow++;
//         }
//     }
//     if(vow>0){
//         return "it contains vowels";
//     }
//     else{
//         return "it doesn't contain any vowels";
//     }
// }
// var str="hll";
// console.log(vowel(str));

// 6--->
// function converter(a, b) {
//     if (b == "F") {
//         return (a * 9 / 5) + 32;
//     }
//     else
//         return (a-32)*5/9;
// }
// console.log(converter(98, "F"));




// task-8
// 1--->
// function sum(sum){
//     console.log(sum(10,20));
// }
// sum((a,b)=>{return a+b});

// 2--->
// var hel=(siddu)=>{
//     return "hello siddu";
// }
// console.log(hel());

// 3-->
// var res=(num)=>{
//     if(num%2==0)
//         return true;
//     else
//         return false;
// }
// console.log(res(4));

// 4-->

// var res=num=>{
//     if (num>10){
//         return false;
//     }
//     else 
//         return true;
// }
// console.log(res(2))

// 5--->
// var str=(s1,s2)=>{
//     if(s1.length==s2.length){
//         return true;
//     }
//     else
//         return false;
// }
// console.log(str("siddu","nithn"));


// callback functions
// function hello(callback){
//     console.log("hello there");
//    console.log( callback);
// }
// function sai(){
//     console.log("hii there");
// }
// hello(sai)







// console.log("start");
// setTimeout(()=>console.log("first callback"),3000);
// for(let i=0;i<50000;i++){
//     console.log("i");
// }
// setTimeout(()=>console.log("second callback"),1000);




// const a="https://dummyjson.com/quotes";
// fetch(a).then(res=>console.log(res));
// fetch(a)
// .then(res=>res.json())
// .then(data=>{
//     console.log(data.quotes)
// for(i=0;i<=data.quotes.length;i++){
//     console.log(data.quotes[i].quote);
// }
// })

// let prom1=new Promise((resolve,reject)=>{
//     if(false)
//     resolve("success")
// else
//     reject("hi there")
// });
// prom1.then(res=>console.log(res))
// .catch(res=>console.log(res));









// https://dummyjson.com/quotes

// https://dummyjson.com/todos

// https://jsonplaceholder.typicode.com/photos

// https://pokeapi.co/api/v2/pokemon/ditto

// var id=1;
// const URL="https://dummyjson.com/todos";
// fetch(URL)
// .then(res=>res.json())
// .then(data=>{
//     console.log(data)
//     console.log(data.limit);
//     console.log(data.skip);
//     console.log(data.total);
//     console.log(data.todos);
//     for(let i=0;i<data.todos.length;i++){
//     console.log(data.todos[i].userId)
//     }
    // // for(i=0;i<=data.todos.length;i++){
        // if(data.todos[i].id==id)
        // console.log(data.todos[i].id)
    // }
// })

// fetch("https://dummyjson.com/quotes")
// .then(res=>res.json())
// .then(data=>{
//     console.log(data)
//     for(let i=0;i<data.quotes.length;i++){
//         // console.log(data.quotes[i].author)
//     }
// });

// fetch("https://jsonplaceholder.typicode.com/photos")
// .then(res=>res.json())
// .then(data=>{
//     // console.log(data)
//     for(let i=0;i<data.length;i++){
//         console.log(data[i].albumId);
        
//     }
// })

// const URL="https://pokeapi.co/api/v2/pokemon/ditto";
// fetch(URL)
// .then(res=>res.json())
// .then(data=>{
//     console.log(data)
//     for(let i=0;i<data.held_items.length;i++){
        // console.log(data.held_items);
//     }
// })

// const URL="https://dummyjson.com/quotes"
// fetch(URL).then(res=>res.json()) 
// .then(data=>{console.log(data.quotes)
// for(let i=0;i<data.quotes.length;i++){
//     // if(i==0)
//     console.log(data.quotes[i].quote)
// }
// })

// const URL="https://pokeapi.co/api/v2/pokemon/ditto"
// fetch(URL)
// .then(res=>res.json())
// .then(data=>console.log(data.abilities))

let arr=["hi","bye","come"];
let arr1=[1,2,3,4,56,7,8,"bfiubf","fvb"];
let num=[32,56,12,3,6,3,56,2,1];
// num.copyWithin(1,4)
// num.sort((a,b)=>a-b);
// num.reverse();
// arr.pop()
// arr.push(2,"siddu","saii")
// arr.shift();
// arr.unshift("siddu","sai",23,21);
console.log(num.includes(560));
// let newarr=arr.concat(arr1);
// console.log(newarr);
// newarr.splice(2,5,"main","java");
// console.log(newarr);
// arr[2]="java";
// for(let i=0;i<arr.length;i++){
// console.log(arr[i]);
// }



















