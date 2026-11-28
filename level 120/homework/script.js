/*1)დავალება 1 — რიცხვების ანალიზი

შექმენი ფუნქცია analyzeNumbers, რომელსაც გადაეცემა ორი სავალდებულო პარამეტრი: name და ...numbers.

ფუნქციამ უნდა:
1. გამოიტანოს მოსწავლის სახელი.
2. გამოთვალოს გადაცემული რიცხვების ჯამი.
3. იპოვოს ყველაზე დიდი რიცხვი.
4. იპოვოს ყველაზე პატარა რიცხვი.
გამოიძახე ფუნქცია მინიმუმ 5 რიცხვით.

შემდეგ შექმენი ახალი მასივი და Spread-ის გამოყენებით მასში გადაიტანე არსებული რიცხვები და დაამატე კიდევ 2 რიცხვი.*/ 

// let sum = 0

// function analyzeNumbers(name, ...numbers) {
//     console.log(name)
//     for(let i in numbers){
//         sum += i
//     }
//     console.log(sum)
//     console.log(Math.max(...numbers))
//     console.log(Math.min(...numbers))
//     let newnumbers = [...numbers, 100, 91]
//     console.log(newnumbers)
// }

// analyzeNumbers("rezi", 99, 98, 87, 67, 77)

/*2)შექმენი ფუნქცია createCart, რომელსაც გადაეცემა:
- მომხმარებლის სახელი;
- ...products — პროდუქტების სახელები.
ფუნქციამ უნდა დააბრუნოს ობიექტი, რომელშიც იქნება მომხმარებლის სახელი და პროდუქტების მასივი.

შემდეგ:
1. შექმენი მეორე მასივი სხვა პროდუქტებით.
2. Spread-ის გამოყენებით გააერთიანე ორივე მასივი.
3. მიღებული მასივი გადასცი ფუნქციას და შექმენი ახალი კალათა.*/ 

// function createCart(name, ...products) {
//     return {
//         name,
//         products,
//     }
// }

// let products1 = ["apple", "milk"]
// let products2 = ["orange", "eggplant", "Banana"]

// let allProducts = [...products1, ...products2]
// let newcart = createCart("rezi", ...allProducts)

// console.log(newCart)

/*3)const scores = [95, 88, 76, 92, 65, 100, 81];


1. დესტრუქტურიზაციის გამოყენებით შეინახე პირველი ორი ქულა ცალკე ცვლადებში.
2. დანარჩენი ქულები შეინახე ...rest-ის გამოყენებით.
3. შექმენი ახალი მასივი, რომელშიც Spread-ის გამოყენებით გადაიტან პირველ ორ ქულას და დაამატებ 10-ს.
4. ახალ მასივში დაამატე Rest-ით მიღებული ყველა ქულა.
5. გამოთვალე ახალი მასივის ჯამი.*/ 

// const scores = [95, 88, 76, 92, 65, 100, 81]

// let [score1 , score2, ...rest] = scores


// let newl = [score1 , score2 , 10 , ...rest]
// let sum = 0
// for(let i = 0;i < newl.length; i++){
//     sum += newl[i]
// }

// console.log(sum)

/*4)onst players = ["Goga", "Nika", "Luka", "Gio", "Saba", "Davit"];


1. დესტრუქტურიზაციით შეინახე პირველი მოთამაშე captain ცვლადში.
2. მეორე მოთამაშე შეინახე viceCaptain ცვლადში.
3. დანარჩენი მოთამაშეები შეინახე Rest-ის გამოყენებით.
4. შექმენი ახალი მასივი, სადაც Spread-ის გამოყენებით გადაიტან ყველა მოთამაშეს და ბოლოში დაამატებ "Giorgi".
5. შექმენი კიდევ ერთი მასივი, სადაც პირველი მოთამაშე იქნება "New Captain", ხოლო დანარჩენი მოთამაშეები ძველი მასივიდან Spread-ის გამოყენებით გადაიტანე.*/ 

// const players = ["Goga", "Nika", "Luka", "Gio", "Saba", "Davit"]

// let [p1,p2,...otherp] = players

// let captain = p1
// let viceCaptain = p2

// let newplayers = [...players, "Giorgi"]

// let finalplayers = ["New Captain",...players]

// console.log(finalplayers)

/*5)const user = {
    name: "Goga",
    age: 22,
    city: "Tbilisi",
    profession: "Developer",
    experience: 3,
    salary: 2500
};


1. დესტრუქტურიზაციის გამოყენებით ცალკე ცვლადებში შეინახე name და age.
2. დანარჩენი თვისებები შეინახე Rest-ის გამოყენებით.
3. შექმენი ახალი ობიექტი Spread-ის გამოყენებით, რომელშიც ყველა ძველი ინფორმაცია იქნება, მაგრამ salary იქნება 3500.
4. ახალ ობიექტს დაამატე isEmployed: true.*/ 

// const user = {
//     name: "Goga",
//     age: 22,
//     city: "Tbilisi",
//     profession: "Developer",
//     experience: 3,
//     salary: 2500
// }

// let {name , age , ...Rest} = user

// let newobj = {...Rest , salary:3500 , isEmployed: true}

// console.log(newobj)


/*7)const phone = {
    brand: "Samsung",
    model: "S24",
    price: 2500,
    color: "Black",
    storage: 256,
    battery: 95
};


1. დესტრუქტურიზაციით შეინახე brand და model.
2. დანარჩენი თვისებები შეინახე Rest-ის გამოყენებით.
3. შექმენი ახალი ობიექტი Spread-ის გამოყენებით.
4. შეცვალე ტელეფონის ფასი 2200-ით.
5. შეცვალე ფერი "White"-ით.
6. დაამატე ახალი თვისება isAvailable: true.*/ 

// const phone = {
//     brand: "Samsung",
//     model: "S24",
//     price: 2500,
//     color: "Black",
//     storage: 256,
//     battery: 95
// }

// let {brand,model,...others} = phone

// let newobj = {
//     ...others,
//     price: 2200,
//     color: "White",
//     isAvailable: true
// }
// console.log(newobj)

/*8)const exam = {
    student: "Nika",
    subject: "JavaScript",
    scores: [90, 85, 95, 80, 100],
    teacher: "Goga",
    status: "Completed"
};


შეასრულე:
1. ობიექტის დესტრუქტურიზაციით შეინახე student და scores.
2. დანარჩენი თვისებები შეინახე Rest-ის გამოყენებით.
3. მასივის დესტრუქტურიზაციით შეინახე პირველი ორი ქულა, დანარჩენი კი Rest-ში.
4. Spread-ის გამოყენებით შექმენი ახალი ქულების მასივი და დაამატე მასში 100.
5. Spread-ის გამოყენებით შექმენი ახალი ობიექტი, რომელშიც განახლებული ქულები იქნება.
6. შეცვალე status მნიშვნელობით "Excellent".*/ 

// const exam = {
//     student: "Nika",
//     subject: "JavaScript",
//     scores: [90, 85, 95, 80, 100],
//     teacher: "Goga",
//     status: "Completed"
// }

// let {student , scores , ...Rest} = exam

// let [score1 , score2 , ...Rest2] = scores

// let newlist = [...scores , 100]

// let changed = {...exam,scores: newlist , status: "Excellent"}

// console.log(changed)


/*9)const employee = {
    name: "Giorgi",
    position: "Frontend Developer",
    salary: 3000,
    age: 25,
    skills: ["HTML", "CSS", "JavaScript", "React"],
    city: "Tbilisi"
};


შეასრულე:
1. ობიექტის დესტრუქტურიზაციით შეინახე name და skills.
2. დანარჩენი თვისებები შეინახე Rest-ში.
3. მასივის დესტრუქტურიზაციით შეინახე პირველი ორი უნარი, დანარჩენი კი Rest-ში.
4. Spread-ის გამოყენებით შექმენი ახალი უნარების მასივი და დაამატე "Node.js" და "MongoDB".
5. Spread-ის გამოყენებით შექმენი ახალი თანამშრომლის ობიექტი.
6. შეცვალე ხელფასი 4000-ით და დაამატე ახალი თვისება isSenior: true.*/ 

// const employee = {
//     name: "Giorgi",
//     position: "Frontend Developer",
//     salary: 3000,
//     age: 25,
//     skills: ["HTML", "CSS", "JavaScript", "React"],
//     city: "Tbilisi"
// }

// let {name,skills,...others} = employee

// let [skill1,skill2,...otherskills] = skills

// let newskills = [...skills, "Node.js", "MongoDB"]

// let newemployee = {
//     ...employee,
//     salary:4000,
//     isSenior: true
// }

// console.log(newemployee)

// 10)const order = {
//     orderId: 101,
//     customer: "Goga",
//     products: ["Laptop", "Mouse", "Keyboard", "Monitor"],
//     prices: [2500, 50, 120, 700],
//     city: "Tbilisi",
//     status: "Pending"
// };


// შეასრულე:
// 1. ობიექტის დესტრუქტურიზაციით შეინახე orderId, products და prices.
// 2. დანარჩენი თვისებები შეინახე Rest-ის გამოყენებით.
// 3. პროდუქტების მასივიდან დესტრუქტურიზაციით შეინახე პირველი ორი პროდუქტი, დანარჩენი კი Rest-ში.
// 4. Spread-ის გამოყენებით შექმენი ახალი პროდუქტების მასივი და დაამატე "Headphones".
// 5. ფასების მასივიდან შეინახე პირველი ორი ფასი, დანარჩენი კი Rest-ში.
// 6. Spread-ის გამოყენებით შექმენი ახალი ფასების მასივი და დაამატე 200.
// 7. შექმენი ახალი შეკვეთის ობიექტი Spread-ის გამოყენებით.
// 8. შეცვალე შეკვეთის სტატუსი "Completed"-ით.
// 9. გამოითვალე ახალი შეკვეთის პროდუქტების საერთო ღირებულება.

// const order = {
//     orderId: 101,
//     customer: "Goga",
//     products: ["Laptop", "Mouse", "Keyboard", "Monitor"],
//     prices: [2500, 50, 120, 700],
//     city: "Tbilisi",
//     status: "Pending"
// }

// let {orderId, products , prices , ...Rest} = order

// let [product1, product2, ...Rest2] = products

// let newproducts = [...products,"Headphones"]

// let [price1, price2 , ...Rest3] = prices

// let newprice = [...prices , 200]

// let neworder = {...order, status: "Completed"}

// let sum = 0

// for(let i = 0; i < newprice.length; i++){
//     sum+=newprice[i]
// }

// console.log(sum)

/*11)const character = {
    name: "Shadow",
    level: 10,
    health: 100,
    energy: 80,
    weapons: ["Sword", "Bow", "Dagger"],
    skills: ["Attack", "Defense", "Stealth"],
    country: "Georgia"
};


შეასრულე:
1. ობიექტის დესტრუქტურიზაციით შეინახე name, level და weapons.
2. დანარჩენი თვისებები შეინახე Rest-ის გამოყენებით.
3. იარაღების მასივიდან პირველი იარაღი შეინახე mainWeapon-ში, დანარჩენი კი Rest-ში.
4. უნარების მასივიდან პირველი ორი უნარი შეინახე ცალკე ცვლადებში, დანარჩენი კი Rest-ში.
5. Spread-ის გამოყენებით შექმენი ახალი იარაღების მასივი და დაამატე "Magic Staff".
6. Spread-ის გამოყენებით შექმენი ახალი უნარების მასივი და დაამატე "Healing".
7. შექმენი ახალი პერსონაჟის ობიექტი Spread-ის გამოყენებით.
8. ახალი პერსონაჟის დონე გაზარდე 15-მდე, ჯანმრთელობა შეცვალე 150-ით და ენერგია 100-ით.*/

// const character = {
//     name: "Shadow",
//     level: 10,
//     health: 100,
//     energy: 80,
//     weapons: ["Sword", "Bow", "Dagger"],
//     skills: ["Attack", "Defense", "Stealth"],
//     country: "Georgia"
// }

// let {name,level,weapons,...others} = character

// let [mainWeapon,...otherweapons] = weapons

// let [skill1,skill2,...otherskills] = character.skills

// let newweapons = [...weapons, "Magic Staff"]

// let newskills = [...character.skills, "Healing"]

// let newcharacter = {
//     ...character,
//     level:15,
//     health:150,
//     energy:100
// }

// console.log(newcharacter)

/*12)შექმენი კლასი Student, რომელსაც ექნება:
- firstName
- lastName
- age
- grade
შექმენი 3 მოსწავლის ობიექტი და გამოიტანე თითოეული მათგანი კონსოლში.*/ 

// class Student{
//     constructor(firstName,lastName,age,grade){
//         this.studentname = firstName
//         this.studenamelastname = lastName
//         this.studentage = age
//         this.studentgrade = grade
//     }
// }

// let student1 = new Student("rezi", "rezesidze", 15 , 10)
// let student2 = new Student("gega", "gabunia", 14 , 9)
// let student3 = new Student("dachi", "arkania", 14 , 7)

// console.log(student1)
// console.log(student2)
// console.log(student3)

/*13)შექმენი კლასი Car, რომელსაც ექნება:
- brand
- model
- year
- color
შექმენი 2 მანქანის ობიექტი განსხვავებული მონაცემებით.*/ 

// class Car{
//     constructor(brand , model , year , color){
//         this.Carbrand = brand
//         this.Carmodel = model
//         this.Caryear = year
//         this.Carcolor = color
//     }
// }

// let Car1 = new Car("BMW","M4",2022,"black")

// let Car2 = new Car("PORSCHE","911",2020,"white")

// console.log(Car1)
// console.log(Car2)

/*14)შექმენი კლასი University, რომელსაც ექნება:
- name
- city
- studentsCount
- faculties
- isPublic
შექმენი 3 უნივერსიტეტის ობიექტი.*/ 

// class University{
//     constructor(name,city,studentsCount,faculties,isPublic){
//         this.universityname = name
//         this.universitycity = city
//         this.universitystudents = studentsCount
//         this.universityfaculties = faculties
//         this.universitypublic = isPublic
//     }
// }

// let university1 = new University("Ivane Javakhishvili Tbilisi State University", "Tbilisi", 22000 , 7 , true)
// let university2 = new University("Georgian Technical University", "Tbilisi", 12000 , 12 , false)
// let university3 = new University("Kutaisi International University (KIU)", "Kutaisi", 1500 , 3 , true)

// console.log(university1)
// console.log(university2)
// console.log(university3)

/*15)შექმენი კლასი Superhero, რომელსაც ექნება:
- name
- realName
- age
- power
- city
შექმენი 3 სუპერგმირის ობიექტი.*/ 

// class Superhero{
//     constructor(name , realName , age , power, city){
//         this.Superheroname = name
//         this.Superherorealname = realName
//         this.Superheroage = age
//         this.Superheropower = power
//         this.Superherocity = city
//     }
// }

// let Superhero1 = new Superhero("TheChad","rezi",15,"mogging","Qutaisi")

// let Superhero2 = new Superhero("Thejoker","gega",14,"999IQ","Tbilisi")

// console.log(Superhero1)
// console.log(Superhero2)

