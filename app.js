/*==================================== Question No 1 =========================================
promise = new Promise()===>{promise is used to handle asynchronous operations , in new Promise parameter 
we pass an executed function and in executed functions's parameter we pass resolve and reject if promise succeed ans is stroed in resolve and 
if promise failed answer is stroed in reject we get out put of promise in .then and .catch}
======================================= Answer =====================================*/
//  const learningPromise = new Promise((resolve,reject)=>{
//     const userInput = prompt('enter any number');
//     if(userInput % 2 === 0)resolve('promise resolved');
//     else reject('promise rejected')
// });
// // console.log(learningPromise)
// learningPromise
// .then((success)=>{console.log('promise success : ',success)})
// .catch((err)=>{console.log('promise err : ',err)})

// const learningPromise = new Promise((resolve,reject)=>{
//     const userInput = prompt('enter any number');
//     if(userInput % 2 === 0){resolve('promise resolved')}
//     else{reject('promise rejected')}
// })
// .then((resolve)=>{console.log(resolve)})
// .catch((error)=>{console.log(error)})

// const promise = new Promise((success,failure)=>{
//     const age = 28;
//     if(age < 20){success('promise succeeded')}
//     else{failure('promise failed')}
// })

// .then((ok)=>{
//     console.log(ok)
// })
// .catch((error)=>{console.log(error)})


/*==================================== Question No 2 =========================================
handling of promise with async await
======================================= Answer =====================================*/
//  async function handlePromise() {
//   const promisee = new Promise((resolve, reject) => {
//     let num = prompt('Enter number');
//     if (num % 2 === 0) {
//       resolve('promise resolved');
//     } else {
//       reject('promise rejected');
//     }
//   });

//   try {
//     const result = await promisee;
//     console.log(result);
//   } catch (error) {
//     console.log(error);
//   }
// }

// handlePromise();






/*==================================== Question No 3 =========================================
Recursion function ( it calls iteslf inside it  until a base condition not fulfilled)
======================================= Answer =====================================*/
// function countdown(n) {
//   if (n === 0) {   // base case (stop condition)
//     console.log("Done!");
//     return;
//   }
//   console.log(n);
//   countdown(n - 1); // recursive call
// }

// countdown(5);

// function countdown(n){
//     if(n === 0){
//         // base condiion
//         console.log('done');
//         return;
//     }
//     console.log(n);
//     countdown(n - 1)
// }
// countdown(10)

// function recursive(n){
//     if(n === 0){
//         console.log('done');
//         return;
//     }
//     console.log(n);
//     recursive(n - 2)

// }
// recursive(20)

/*==================================== Question No 4 =========================================
closure function ( in closure function we make a parent function and inside parent function we return a 
child function the child function uses the parameter and variable that we define inside parent funtion block can use child 
funtion )
======================================= Answer =====================================*/
// function closure(a,b){
//     return function(){
//         console.log(a + b)
//     }

    
// }
// let ans = closure(4,5);
// ans()

// function addition(m){
//     let n = 20;
//     return function(){
//         console.log(m + n)
//     }

// }
// let ans = addition(10);
// ans()


/*==================================== Question No 5 =========================================

======================================= Answer =====================================*/

// function addition(a,b,callback)
// {console.log(a + b);
//     callback()
//  }

// function iamcallback(){
//     console.log('thank you for calling me i am call back function')
// }
// addition(10,30, iamcallback())
/*==================================== Question No 6 =========================================
Hoisting
======================================= Answer =====================================*/
// console.log(a);
// const a = 3;
// add(3,2)

// function add(a,b){
//     console.log(a+b)

// }




/*==================================== Question No 7 =========================================
Math.pow( ) is js built in method it is used to find exponentiation of any number it demands two thing in 
its parameter one number and second powre
======================================= Answer =====================================*/
// let num = 2; 
// let ans = Math.pow(num,3);
// console.log(ans)




/*==================================== Question No 8 =========================================
Exponentiation operator is advance of Math.pow( ), It is also used to find exponent or power of any number.
======================================= Answer =====================================*/
// let num = 2; 
// console.log(num ** 2);




/*==================================== Question No 9 =========================================
backtic is called template literals 
======================================= Answer =====================================*/
// let name = 'Aziz';
// let ans = `My name is ${name} and i am learning js`;
// console.log(ans)




/*==================================== Question No 10 =========================================
variable scoping means where can we use our variable in code. 
the variable that we decalare outside of function or { } is called global variable and it is use every where in js file. 
if we created a varible in function it is called function scope variable and we only used it in function 
if we create a variabl in { } like in if/else statement it is called block scope variable let and const are block scope but var is not block scope
======================================= Answer =====================================*/
// let a = 5;
// let name = 'abc'
// function add(){
//     console.log(a);
//     console.log(name)
// }
// add()
// // block scope 
// {const b = 54;
//     // console.log(b)
// }
// // console.log(b)


// function xy(){
//     var m = 'ali';
//     // console.log(m)

// }
// xy()

// console.log('m: ',m)
/*==================================== Question No 11 =========================================
var is old way of declaring variable . var can be redeclared. var can b overwrite . var is hoisted . var is not block scoped . 
let is advance way of declaring variable. let is overwrite but not redeclared in same scope but we can not 
redeclared it in out of scope. var is not hoisted. var is block scoped. 
const is not redeclared. 
const in not overwrite. 
======================================= Answer =====================================*/
// var a = 5;
// var a = 10;

// {let m = 4;
//   m = 10;
//     console.log(m)
// }

// const b = 4;
// //  b = 5


// let m = 'Aziz';
// console.log(m)

/*==================================== Question No 12 =========================================
Itrator of is used to get the values of element of an array and itrator in is used to get the index number of elements of an array
======================================= Answer =====================================*/
// let fruits = ['apple','mango','orange'];
// // for(let k of fruits){console.log(k)}
// for(let key in fruits){console.log(key)}

// let obj = {name : 'Aziz'
//     , 
//     age : 22,
//     designation : 'developer'
// }

// // for (let key of obj){console.log(key)}


// const arr = ['apple','mango','banana','orange'];
// for(let key in arr){console.log(key + ": " + arr[key])}


/*==================================== Question No 13 =========================================
if we are creating an object by variable saving than if variable name and the key name that we are giving 
to a property in object are same than write only key name not write variable name, it is enhanced object literals
======================================= Answer =====================================*/
// let name  = 'Aziz';
// let age = 30;
// let designation = 'Developer';
// let obj = {
//     name,
//     age,
//     designation
// }
// console.log(obj)



/*==================================== Question No 14 =========================================
smart way of advance js for creating multiple variables is called array destructuring 
smart way of getting key values of an object is called object destructuring. 

======================================= Answer =====================================*/
// let [name,age,designation] = ['Aziz',30,'developer'];
// console.log(name);
// console.log(designation)

// let obj = {name : 'Aziz',
//     age : 30,
//     designation : 'developer'
// }
// // console.log(obj.designation)
// let {name,age,designation} = obj;
// console.log(name);
// console.log(designation)

/*==================================== Question No 15 =========================================

======================================= Answer =====================================*/
//  let user = {
//   name: "Ali",
//   address: {
//     city: "Karachi"
//   }
// };

// // ✅ Safe way with optional chaining
// console.log(user.address?.city);     // Karachi
// console.log(user.address?.street);   // undefined

// // ❌ Without optional chaining (would give error if address is missing)
// console.log(user.contact?.phone);    // undefined (no error)


// let user = {
//     name :'Ali',
//     address : {
//         city : 'karchi'
//     }
// }
// console.log(user.address.city);
// console.log(user.address.street);
// console.log('ok')
// console.log(user?.contact?.phone)
// console.log(name.age)



/*==================================== Question No 16 =========================================
ternary operator is short of if/else condition
======================================= Answer =====================================*/
// let age = 20;
// let ans = (age >20)?('eligible'):('not eligible');
// console.log(ans)
// let name = 'Aziz'
// console.log(name && name)




/*==================================== Question No 17 =========================================
default parameter . when we create a function we pass argumnents and recive argument in parameter and than use them in 
function , we set a parameter, now if we pass argument than function use our passed argument after receiving paramete and if we dont pass 
argument our function use our default parameter
======================================= Answer =====================================*/
// const add = (a,b = 5)=>{
//     console.log(a +b)
// }

// add(2,10)



/*==================================== Question No 18 =========================================
take multiple arguments of function in ...rest and show them in an array is called rest paramter 
======================================= Answer =====================================*/
// function greeting(a,b,...re){console.log(a);
//     console.log(b)
//     console.log(re)
//     console.log(re[college])

// }

// greeting('aziz','saqib','ali','mubin',{username : 'sannia',age : 32},[{school: 'gove'},{college: 'pvt'}])




/*==================================== Question No 18 =========================================
spread operator is js feature use for copy array,merge two or more arrays or  add data in array. 
it is used to copy object,add data to object or copy object.
======================================= Answer =====================================*/
// let a = ['mango','apple'];
// let b = ['orange'];
// let c = [...a,'guavea',...b];
// console.log(c);
// let n = [...c];
// console.log(n);

// let obj1 = {name :'Aziz'};
// let obj2 = {age : 23};
// let obj = {...obj1,designation: 'developer',...obj2};
// console.log(obj)

// let objcopy = {...obj,city:'Mianwali',town :'kamr',...{isok:true}};
// console.log(objcopy)

/*==================================== Question No 1 =========================================

======================================= Answer =====================================*/





/*==================================== Question No 19 =========================================
filter is an array method, filter takes an arrow function in its parameter in paramet of function we can get item of array and index of array elements 
and in funtion scope we return our requird condition and all the items that fulfill our condtion return us filter method if not any item fullfill our condition filter returns us empty array
======================================= Answer =====================================*/
// let fruits = ['apple','mango','apple','banana','grapes','apple','orange'];
// let result =fruits.filter((item,index)=>{
//     return( item == 'appleu')
// })
// console.log(result)


// const user  = [
//     {id : 1,
//         name : 'ahmed',
//         title : 'Mern Eng'
//     },
//     {id : 2,
//         name : 'Obaid',
//         title : 'Admin Exec'
//     },

//     {id : 3,
//         name : 'Aizaz',
//         title : 'Ui ux designer'
//     },

//     {id : 4,
//         name : 'Bilal',
//         title : 'Mern Eng'
//     }
// ]
// let ans = user.filter((item)=>{
//     return(item.title == 'Mern Eng')
// })
// console.log(ans)


/*==================================== Question No 20 =========================================
find returns us only first element of array that satisfies our condtion it pick first and not go ahead but filter returns 
us all elements of array that satisfies our condition. 
if no item is available in array it returns us undefined but filter returns us empty array
======================================= Answer =====================================*/
// let fruits = ['apple','mango','apple','banana','grapes','apple','orange'];
// let ans = fruits.find((item)=>{
//     return(
//         (item == 'apple')
       
//     )
// })
// console.log(ans)

// const user  = [
//     {id : 1,
//         name : 'ahmed',
//         title : 'Mern Eng'
//     },
//     {id : 2,
//         name : 'Obaid',
//         title : 'Admin Exec'
//     },

//     {id : 3,
//         name : 'Aizaz',
//         title : 'Ui ux designer'
//     },

//     {id : 4,
//         name : 'Bilal',
//         title : 'Mern Eng'
//     }
// ]
// let result = user.find((item)=>{
//     return(item.title == 'Mern Engi')
// })
// console.log(result)


/*==================================== Question No 21 =========================================
forEach is used to show data on console or dom, we can not store forEach in variable
======================================= Answer =====================================*/
//   const fruits = ['apple','mango','orange','mango','grapes','banana','mango'];
//  fruits.forEach((item,index)=>{console.log(item,index)});

// const fruits = ['apple','mango','grapes'];
// fruits.forEach((item,index)=>{
//     console.log(item,index)
// })


//   const students = ['abid','sndleeb','saqi','rohail'];
// let list = document.getElementById('display');

// students.forEach((item)=>{let li = document.createElement('li');
//     let liContent = document.createTextNode('item');
//     li.appendChild(liContent);
//     list.appendChild(li)
// });

// const students = ['abid','sania','arreb','klsoom'];
// let list = document.getElementById('display');
// students.forEach((item)=>{
//     let li = document.createElement('li');
//     let liContent = document.createTextNode(item);
//     li.appendChild(liContent);
//     list.appendChild(li)
// })


/*==================================== Question No 23 =========================================
some( ) is used to check in array or object that minimun one item required our condition if fullfill 
condition it returns true else false
======================================= Answer =====================================*/
// let num = [1,21,3,41,5,61,7];
// let ans = num.some((item)=>{
//     return(item % 2 == 0)
// })

// console.log(ans)

// let obj = [{name : 'Aziz',
//     age : 30
// },
// {name : 'hadi',
//     age : 30
// }]
// let ans = obj.some((item)=>{
//     return(item.age == 302)
// })
// console.log(ans)
/*==================================== Question No 24 =========================================
map( ) is used to add or apply a condition on all the elements of an array or object
======================================= Answer =====================================*/
// let num = [2, 4, 6, 8];
// let ul = document.getElementById('ul');
// let need = num.map((item)=>{return item + item;

// });
// console.log(need);
// ul.innerHTML = need.map((value)=>{return `<li>${value}</li>`}).join('  ')

// let num = [2,4,,6,8];
// let ul = document.getElementById('ul');
// let need = num.map((item)=>{
//     return(item + item)
// })
// console.log(need);
// ul.innerHTML = need.map((value)=>{
//     return(`<li>${value}</li>`)
// }).join('')
// let fruits = ['apple','mango','orange'];
// let need = fruits.map((item)=>{
//     return(item + 'sweet')
// })
// console.log(need)

// let obj = [
//     {name : 'Aziz',
//         age : 30
//     },
//     {name : 'Abid',
//         age : 22
//     }
// ]
// let need = obj.map((item)=>{
//     return(
//         item.name + ' ' + 'Khan'
//     )
// })
// console.log(need)
/*==================================== Question No 25 =========================================
Map( ) is a method of js to save data in an object, we can give any key like js keywords also keep as key name,
======================================= Answer =====================================*/
// const map = new Map();
// map.set('name','Aziz');
// map.set('Age',33);
// map.set('designation','developer');
// map.set('()=>{}','acha');
// map.set('ok',true)
// console.log(map.delete('ok'))
// map.clear()
// console.log(map)
// console.log(map.get('name'));
// console.log(map.has('name'));
// console.log(map.size)
// console.log(map.keys());
// console.log(map.values());
// console.log(map.entries())

/*==================================== Question No 26 =========================================

======================================= Answer =====================================*/
// console.log('bring milk');
// console.log('bring tea');
// setTimeout(()=>{
//     console.log('bring meat')

// },3000)
// console.log('bring sweet')




// let stop = setInterval(()=>{
//     console.log('i am setinterval')
// },2000)
// const stopinng = ()=>{
//     clearInterval(stop)
// }

/*==================================== Question No 27 =========================================
Promise is js object it is used to handle asynchronous operation in js , it has three states pending , fulfilled or rejectd , 
we pass an executor function in promis parameter in executor function parameter we pass two  states resolve,reject  we get ans of promiese
 in then catch if promise succedded then is run else catch
======================================= Answer =====================================*/
//  const learningPromise = new Promise((resolve,reject)=>{
//     const userInput = prompt('enter any number');
//     if(userInput % 2 === 0)resolve('promise resolved');
//     else reject('promise rejected')
// });
// // console.log(learningPromise)
// learningPromise
// .then((success)=>{console.log('promise success : ',success)})
// .catch((err)=>{console.log('promise err : ',err)})

// const learningPromise = new Promise((resolve,reject)=>{
//     const userInput = prompt('enter any number');
//     if(userInput % 2 == 0) {resolve('promise resolved')}
//     else{reject('promise rejected')}
// })
// .then((success)=>{
//     console.log('promise success ',success)
// })
// .catch((error)=>{
//     console.log('promise errror: ',error)
// })

// const promise = new Promise((success,failure)=>{
//     let num = prompt('ente number');
//     if(num % 2 == 0){success('promise succeded')}
//     else{failure('sorry promise failed')}
// })
// .then((success)=>{console.log(success)})
// .catch((error)=>{
//     console.log(error)
// })
/*==================================== Question No 28 =========================================
if i am writing a code and chances of error than i write this code in try and catch if any error 
is occurred than our js file not disturb but we are shown error
======================================= Answer =====================================*/
// try {
//   let num = 5;
//   if (num < 10) {
//     throw "Number is too small";  // Manually throwing an error
//   }
//   console.log(num);
// } 
// catch(err) {
//   console.log("Error caught:", err); // Catching thrown error
// }

// console.log(3 + 7); // Runs normally
// try{
//     let num = 51;
//     if(num <10){throw('number is less than 10')}
//     console.log(num)
// }

// catch(err){console.log(err)}
// console.log('helelo')


// try{
//     let num = 4;
//     console.log(num.toUpperCase())
// }
// catch(err){console.log(err.message)}
// console.log('ok')

// try{let num = 3;
// console.log(num.toLowerCase());}
// catch(error){console.log(error)}
// console.log('no tension')
/*==================================== Question No 29 =========================================
async await
======================================= Answer =====================================*/
//   let result = document.getElementById('display');
// function showData(showApi){if(Array.isArray(showApi) && showApi.length >0)
// {result.innerHTML = showApi.map((item)=>{return `
    
// ${item.id} ${item.firstName} ${item.lastName}
// `}).join('')}
// }

// const showApi = async()=>{const apiUrl = "https://dummyjson.com/users";
//     try{let response = await fetch(apiUrl);
//         let realData = await response.json();
//         console.log(realData);
//         showData(realData.users)
//     }
//     catch(err){console.log('error : ', err);
//         result.innerHTML = `
// Failed to load users
// `
//     }
// }
// showApi()
// const showApi = async ()=>{const apiUrl = "https://dummyjson.com/users";
//     let response = await fetch(apiUrl);
//     let realData = await response.json()
//     showData(realData.users)
//  }
//  showApi()
// let result = document.getElementById('display');
// function showData(showApi){
//     if(Array.isArray(showApi) && showApi.length > 0){
//        result.innerHTML = showApi.map((item)=>{
//         return(`${item.id} ' ' ${item.firstName}`)
//        }).join('')
//     }

// }
/*==================================== Question No 30 =========================================
shallow and deep copy
======================================= Answer =====================================*/
//  const student = {name : 'Aziz',
//     teacherName : {name  : 'Ahmed'}
// }
// const shallow = {...student};
// shallow.name = 'Hanif';
// shallow.teacherName.name = 'shahzadd';
// console.log(shallow)
// console.log(student)
// 
// Object.assign({},obj)

// const student = {name : 'Aziz',
//     teacherName : {name :'Shahzada'}
// }
// console.log(student)
            
// // const copy = {...student};
// const copy = Object.assign({},student)
// copy.name = 'Saleem';
// copy.teacherName.name = 'Shakeel';
// console.log(copy)
// Json.parse(Json.stringify(obj))
// 2. structurClone(obj)

// const student = {name : 'Aziz',
//     teacherName : {name :'shahzada'}
// }
// console.log(student);
// // const copy = JSON.parse(JSON.stringify(student))
// const copy = structuredClone(student)
// copy.name = 'Amir';
// copy.teacherName.name = 'Sqeeb';
// console.log(copy)
/*==================================== Question No 31 =========================================

======================================= Answer =====================================*/
// function api(){const apiUrl = 'https://dummyjson.com/users';
//   fetch(apiUrl)
//   .then((sucees)=>{return sucees.json()})
//   .then((realData)=>{console.log(realData);
//     show(realData.users)
//   })
//   .catch((err)=>{console.log(err)})
// }
// api()
// function show(api){let ul = document.getElementById('ul');
//   ul.innerHTML = api.map((item)=>{return `
//     <li>${item.id}: ${item.firstName}: ${item.lastName}</li>`}).join('')
// }
// show()
// function api(){const apiUrl = 'https://dummyjson.com/users';
//     fetch(apiUrl)
//     .then((success)=>{return success.json()})
//     .then((realData)=>{console.log(realData);
//         show(realData.users)
//     })
//     .catch((error)=>{console.log(error)})
//  }


// api()
// function show(api){let ul = document.getElementById('ul');
//     ul.innerHTML = api.map((item)=>{
//         return(`<li>${item.id} : ${item.firstName}</li>`)
//     }).join('')
// }
// show()

/*==================================== Question No32 =========================================
class oop
======================================= Answer =====================================*/
//        class Student {
// constructor(name,age,designation){this.name = name;
//   this.age = age;
//   this.designation = designation;
// }
// details(){return `My name is ${this.name} and my age is ${this.age} and my designation is ${this.designation}`}
// }
// const newStudent = new Student('Aziz',30,'Designer')
// console.log(newStudent);
// let ans = newStudent.details();
// console.log(ans)
// class Student {
//     constructor(name,age,designation){
//         this.name = name;
//         this.age = age;
//         this.designation = designation
//     }
//     details(){return `My name is ${this.name} and my age is ${this.age} and my designation is ${this.designation}`}
// }


// const newStudent = new Student('Aziz',23,'developer');
// console.log(newStudent)
// let ans = newStudent.details();
// console.log(ans)


//  class Student {
//     constructor(age,name,designation){
//         this.age = age;
//         this.name = name;
//         this.designation = designation
//     }
//      details() {
//         return(` My name is ${this.name}, My age is ${this.age} and My designation is ${this.designation}`)
        
//     }

// }

// const newStudent = new Student(22,'Aziz','developer'
// )
// console.log(newStudent)
// let ans = newStudent.details();
// console.log(ans)
/*==================================== Question No 33 =========================================
we fix number after point
======================================= Answer =====================================*/
// let num = 23.478;
// console.log(num.toFixed(1));
// console.log(Math.PI);
// let number = 23;
// // let ans = number.toString();
// // let ans = number + '';
// // let ans = JSON.stringify(number)
// let ans = String(number)
// console.log(ans,typeof ans)


// let num = '23.546';
// // let ans = +(num);
// // let ans = Number(num)
// // let ans = parseFloat(num);
// let ans = parseInt(num)
// console.log(ans,typeof ans)
// console.log(num.length)

// let str = 'Hello';
// // console.log(str.charAt(-1))
// // console.log(str[-1])
// let ans = str.charAt(str.length-2);
// console.log(ans)



/*==================================== Question No 34 =========================================
Math.round()
======================================= Answer =====================================*/
// let name = 'aziz';
// console.log(name.toUpperCase())

// let num = 323.956;
// console.log(Math.round(num))

// let num = 9;
// console.log(Math.sqrt(num))
// let num2 = -23.76;
// console.log(Math.abs(num2))

/*==================================== Question No 35 =========================================
Math.ceil, math.floor, math.max
======================================= Answer =====================================*/
// let num = 23.868;
// // console.log(Math.ceil(num))
// console.log(Math.floor(num))

// let arr = [0,-1,-33,3,1,44,5];
// console.log(Math.max(...arr));
// console.log(Math.min(...arr))


/*==================================== Question No 36 =========================================
math.random()
======================================= Answer =====================================*/
// let num = Math.random();
// num = num + 5
// num = Math.floor(num)
// console.log(num)

/*==================================== Question No 37 =========================================
ternary operator
======================================= Answer =====================================*/

// ()?():()
// let age = prompt('enter age');
// let ans = (age > 20)?('eligible'):('not eligible');
// console.log(ans)

/*==================================== Question No 38 =========================================
for loop
======================================= Answer =====================================*/
// for(let i = 1 ;i <=10;i++){console.log(i)}
// let fruits = ['apple','orange','banana'];
// for(let i = 0;i < fruits.length;i++){console.log(fruits[i])};



/*==================================== Question No 39 =========================================
replace()
======================================= Answer =====================================*/
// let str = 'Aziz';
// // let ans = str.replace('z','b');
// // let ans = str.replaceAll('z','b')
// let ans = str.replace(/z/g,'m')
// console.log(ans)

/*==================================== Question No 40  =========================================
array method
======================================= Answer =====================================*/
// let fruits = ['orange','banana','grape','mango'];
// console.log(fruits,fruits.length);
// // let arr = fruits.push('guava');
// // let arr = fruits.pop();
// // let arr = fruits.shift()
// let arr = fruits.unshift('carrot')
// console.log(fruits)
// console.log(fruits.length)


/*==================================== Question No 42 =========================================
indexof,lastindexof
======================================= Answer =====================================*/
// let str = 'loveoj';
// console.log(str.indexOf('o'))
// console.log(str.lastIndexOf('z'))
// let arr = ['mango','banana','grapes','mango'];
// console.log(arr.indexOf('mango'));
// console.log(arr.lastIndexOf('mango'))



/*==================================== Question No 43 =========================================
reverse
======================================= Answer =====================================*/
// let arr = [1,20,3,40,5,6,7];
// console.log(arr.reverse())

// let fruits =['mango','apple','grapes'];
// console.log(fruits.reverse())

// let str = 'hello';
// let spl = str.split('');
// console.log(spl)
// let rev = spl.reverse();
// console.log(rev);
// let join = rev.join('');
// console.log(join)

/*==================================== Question No 44 =========================================
splice()
======================================= Answer =====================================*/
// let fruits = ['apple','orange','mango','banana'];
// console.log(fruits)
// let ans = fruits.splice(1,1,'ok');
// console.log(fruits);
// console.log(ans)






/*==================================== Question No 45 =========================================
.concat()
======================================= Answer =====================================*/
// let a = ['apple','mango'];
// let b = ['grpaes','banana'];
// let c = ['carrot'];
// let mix = a.concat(...a,...b);
// console.log(mix)





/*==================================== Question No 46 =========================================
.slice()
======================================= Answer =====================================*/
// let arr= ['apple','banana','mango','orange','grapes'];
// let copy = arr.slice(0,2);
// console.log(copy)

/*==================================== Question No 47 =========================================
&& and ||
======================================= Answer =====================================*/
// let age = prompt('enter age');
// let weight = prompt('enter weight');
// if(age < 20 && weight <50){console.log('eligible')}
// else{console.log('not eligible')}

// let age = prompt('enter age');
// let weight = prompt('enter weight');
// if(age < 20 || weight <50){console.log('eligible')}
// else{console.log('not eligible')}



/*==================================== Question No 48 =========================================
! falsy operator 
======================================= Answer =====================================*/
// console.log(!true)
// console.log(!false)



/*==================================== Question No 49 =========================================
nested if statement
======================================= Answer =====================================*/
let age = prompt('enter age');
if(age <20){
    let education = prompt('enter education like 10,12,14')
    if(education == 14){
        let domicile = prompt('enter domicile province');
        if(domicile === 'pb'){console.log('you are selected')}
        else{console.log('your province has not quota'
        )}
    }
    else{console.log('you have not required qualification')}
}
else{console.log('you are enough old')}



/*==================================== Question No 50 =========================================
!= and !== and ==,===
======================================= Answer =====================================*/
// let num = '12'
// if(num !== 12){console.log('ok')}
// else{console.log('not ok')}




/*==================================== Question No 51 =========================================
escape sequence character
======================================= Answer =====================================*/
// console.log('i am going \n to school \n daily')




