/*1)შექმენით HTML-ში:
- ერთი h1 ტექსტით: "Hello World"
- ერთი p ტექსტით: "I am learning JavaScript"
- ერთი h2 ტექსტით: "DOM"
თითოეულ ელემენტს მიანიჭეთ განსხვავებული id.

JavaScript-ში:
1. წამოიღეთ სამივე ელემენტი getElementById()-ის გამოყენებით.
2. თითოეული ელემენტი შეინახეთ ცალკე ცვლადში.
3. სამივე ელემენტი დაბეჭდეთ console.log()-ით.*/ 

let h1 = document.getElementById("greet")
let p = document.getElementById("greet2")
let h2 = document.getElementById("greet3")

console.log(h1)
console.log(p)
console.log(h2)

/*2)HTML-ში შექმენით:
- h1 — My Profile
- p — Name: Goga
- p — Age: 17
- p — City: Tbilisi
თითოეულ ელემენტს მიანიჭეთ id.

JavaScript-ში:
1. წამოიღეთ თითოეული ელემენტი getElementById()-ის გამოყენებით.
2. თითოეული შეინახეთ ცალკე ცვლადში.
3. დაბეჭდეთ თითოეული ცვლადი console.log()-ით.*/ 

let profile1 = document.getElementById("profile")
let name1 = document.getElementById("name")
let age1 = document.getElementById("age")
let city1 = document.getElementById("city")

console.log(profile1)
console.log(name1)
console.log(age1)
console.log(city1)

/*3)HTML-ში შექმენით:
- h1 — Online Shop
- h2 — Laptop
- p — Price: 1500$
- p — Brand: Lenovo
- p — Color: Black
- p — Quantity: 10
JavaScript-ში წამოიღეთ ყველა ელემენტი და დაბეჭდეთ კონსოლში.*/ 

let shop = document.getElementById("shop")
let laptop = document.getElementById("laptop")
let price = document.getElementById("price")
let brand = document.getElementById("brand")
let color = document.getElementById("color")
let quantity = document.getElementById("quantity")

console.log(shop)
console.log(laptop)
console.log(price)
console.log(brand)
console.log(color)
console.log(quantity)

/*4)HTML-ში შექმენით:
- h1 — Cinema
- h2 — Interstellar
- p — Duration: 169 minutes
- p — Genre: Sci-Fi
- p — Rating: 8.7
- p — Ticket Price: 15$
JavaScript-ში:
1. წამოიღეთ ყველა ელემენტი.
2. შეინახეთ ცალკე ცვლადებში.
3. დაბეჭდეთ მხოლოდ ფილმის სახელი, ხანგრძლივობა და ბილეთის ფასი.*/ 

let cinema = document.getElementById("ci")
let interstellar = document.getElementById("inter")
let duration = document.getElementById("duration")
let genre = document.getElementById("genre")
let rating = document.getElementById("rating")
let price2 = document.getElementById("price")

console.log(cinema)
console.log(duration)
console.log(price2)

/*5)HTML-ში შექმენით:
- h1 — Football Club
- h2 — Real Madrid
- p — Coach: Carlo Ancelotti
- p — Stadium: Santiago Bernabeu
- p — Players: 25
- p — Founded: 1902
JavaScript-ში:
1. წამოიღეთ ყველა ელემენტი.
2. თითოეული ცალკე ცვლადში შეინახეთ.
3. დაბეჭდეთ მხოლოდ მწვრთნელი, სტადიონი და დაარსების წელი.*/ 

let club = document.getElementById("club")
let clubname = document.getElementById("clubname")
let coach = document.getElementById("coach")
let stadium = document.getElementById("stadium")
let players = document.getElementById("players")
let founded = document.getElementById("founded")

console.log(coach)
console.log(stadium)
console.log(founded)

/*6)HTML-ში შექმენით:
- h1 — Restaurant
- h2 — Menu
- p — Burger: 20$
- p — Pizza: 25$
- p — Salad: 15$
- p — Cola: 5$
- p — Address: Tbilisi
JavaScript-ში:
1. წამოიღეთ ყველა ელემენტი getElementById()-ით.
2. ყველა ელემენტი შეინახეთ ცალკე ცვლადში.
3. კონსოლში გამოიტანეთ მხოლოდ პროდუქტების სახელები და ფასები.*/ 

let resta = document.getElementById("res")
let menu = document.getElementById("men")
let burger = document.getElementById("burg")
let pizza = document.getElementById("pizz")
let salad = document.getElementById("salad")
let Cola = document.getElementById("cola")
let Address = document.getElementById("address")

console.log(burger)
console.log(pizza)
console.log(salad)
console.log(Cola)
