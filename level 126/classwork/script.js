/*1)
1. ერთი h1 სათაური სკოლის სახელით.
2. სამი h2 სათაური სხვადასხვა საგნის სახელებით.
3. სამი p პარაგრაფი მოსწავლეების სახელებით, რომლებსაც ექნებათ კლასი student.
4. ორი div ელემენტი, რომლებსაც ექნებათ კლასი teacher.
5. ერთი ელემენტი ID-ით director.

JavaScript-ში გამოიყენეთ ოთხივე მეთოდი:
- getElementsByTagName() — წამოიღეთ ყველა h2 სათაური.
- getElementsByClassName() — წამოიღეთ ყველა student კლასის მქონე ელემენტი.
- querySelector() — წამოიღეთ director ID-ის მქონე ელემენტი.
- querySelectorAll() — წამოიღეთ ყველა teacher კლასის მქონე ელემენტი.

ყველა ელემენტი დაბეჭდეთ კონსოლში.*/ 

// let h2 = document.getElementsByTagName("h2")
// let students = document.getElementsByTagName("student")
// let director = document.querySelector("#director")
// let teachers = document.querySelectorAll(".teacher")


// console.log(h2)
// console.log(students)
// console.log(director)
// console.log(teachers)

/*2)შექმენით HTML გვერდი, რომელზეც იქნება:
- h1 — „ჩემი მაღაზია“
- h2 — „პროდუქტების სია“
- სამი p თეგი, რომლებშიც ეწერება სხვადასხვა პროდუქტის ინფორმაცია.
- ერთი div, რომელშიც იქნება დამატებითი ინფორმაცია პროდუქტზე.
JavaScript-ში შეასრულეთ:
1. innerText-ის გამოყენებით გამოიტანეთ პირველი p თეგის ტექსტი კონსოლში.
2. textContent-ის გამოყენებით გამოიტანეთ მეორე p თეგის სრული ტექსტური შიგთავსი.
3. innerHTML-ის გამოყენებით გამოიტანეთ div-ის HTML შიგთავსი კონსოლში.*/ 

let first = document.querySelector("p")
let second = document.getElementById("second")
let third = document.getElementsByTagName("div")

console.log(first.innerText)
console.log(second.textContent)
console.log(third[0].innerHTML)







