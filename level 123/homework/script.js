/*1)შექმენით კლასი Product, რომელსაც ექნება:
- constructor-ში მიიღოს name, price, category.
- შექმენით Private Property #stock, რომლის საწყისი მნიშვნელობა იქნება 10.
- შექმენით Getter stock, რომელიც დააბრუნებს პროდუქტის რაოდენობას.
- შექმენით Setter stock, რომელიც შეცვლის რაოდენობას, მაგრამ არ უნდა დაუშვას უარყოფითი მნიშვნელობის მინიჭება.
- შექმენით მეთოდი sell(quantity), რომელიც შეამცირებს პროდუქტის რაოდენობას.
- შექმენით მეთოდი restock(quantity), რომელიც გაზრდის პროდუქტის რაოდენობას.
- შექმენით მეთოდი showInfo(), რომელიც გამოიტანს პროდუქტის სრულ ინფორმაციას.
შექმენით მეორე კლასი DiscountProduct, რომელიც იქნება Product კლასის მემკვიდრე.
- გამოიყენეთ extends და super.
- დაამატეთ ახალი Property discount.
- შექმენით მეთოდი getFinalPrice(), რომელიც დააბრუნებს ფასს ფასდაკლების გათვალისწინებით.
- გადააწერეთ showInfo() მეთოდი ისე, რომ დამატებით ფასდაკლებაც გამოიტანოს.
შექმენით მინიმუმ 2 პროდუქტი და გამოიძახეთ ყველა მეთოდი.*/ 


// class Product{
//     #stock
//     constructor(name,price,category,stock){
//         this.name = name
//         this.price = price
//         this.category = category
//         this.#stock = stock
//     }

//     get stock(){
//         return this.#stock
//     }

//     set stock(item){
//         if(item > 0){
//             this.#stock = item
//         }
//     }

//     sell(quantity){
//         this.#stock -= quantity
//     }

//     restock(quantity){
//         this.#stock += quantity
//     }

//     showInfo(){
//         console.log(this.name,this.price,this.category,this.#stock)
//     }
// }


// class DiscountProduct extends Product{
//     constructor(name,price,category,stock,discount){
//         super(name,price,category,stock)
//         this.discount = discount
//     }

//     getFinalPrice(){
//         return this.price -= this.discount
//     }

//     showInfo(){
//         console.log(this.name,this.price,this.category,this.stock,this.discount)
//     }
// }


// let Product1 = new DiscountProduct("Apple", 10, "Fruit", 10, 3)
// let Product2 = new DiscountProduct("Potato", 15, "Vegetable", 10, 5)

// Product1.stock = 20
// console.log(Product1.stock)
// Product2.stock = 30
// console.log(Product2.stock)

// Product1.sell(4)
// Product2.sell(10)

// Product1.restock(20)
// Product2.restock(15)

// Product1.getFinalPrice()
// Product2.getFinalPrice()

// Product1.showInfo()
// Product2.showInfo()

/*2)შექმენით კლასი Person.

მას უნდა ჰქონდეს:
- constructor(name, age, city).
- Private Property #age, რომლის საწყისი მნიშვნელობა იქნება constructor-იდან მიღებული ასაკი.
- Getter age, რომელიც დააბრუნებს ასაკს.
- Setter age, რომელიც შეცვლის ასაკს, მაგრამ არ დაუშვებს 0-ზე ნაკლებ მნიშვნელობას.
- მეთოდი introduce(), რომელიც გამოიტანს ადამიანის ინფორმაციას.
შექმენით კლასი Student, რომელიც იქნება Person კლასის მემკვიდრე.
- გამოიყენეთ extends და super.
- დაამატეთ university და course.
- შექმენით Private Property #grade, რომლის საწყისი მნიშვნელობა იქნება 0.
- შექმენით Getter და Setter grade.
- Setter-მა უნდა დაუშვას მხოლოდ 0-დან 100-ის ჩათვლით ქულები.
- შექმენით მეთოდი addGrade(points), რომელიც გაზრდის სტუდენტის ქულას.
- შექმენით მეთოდი showStudentInfo(), რომელიც გამოიტანს სტუდენტის სრულ ინფორმაციას.
შექმენით 3 სტუდენტი, შეუცვალეთ ასაკი და ქულები, გამოიძახეთ მეთოდები და გამოიტანეთ მათი ინფორმაცია.*/ 

// class Person{
//     #age
//     constructor(name, age, city){
//         this.name = name
//         this.#age = age
//         this.city = city
//     }

//     get Age(){
//         return this.#age
//     }

//     set Age(newAge){
//         if(newAge > 0){
//             this.#age = newAge
//         }
//     }

//     introduce(){
//         console.log(this.name,this.#age,this.city)
//     }
// }


// class Student extends Person{
//     #grade = 0
//     constructor(name, age, city,university,course){
//         super(name,age,city)
//         this.university = university
//         this.course = course
//     }

//     get Grade(){
//         return this.#grade
//     }

//     set Grade(newGrade){
//         if(newGrade > 0 && newGrade <= 100){
//             this.#grade = newGrade
//         }
//     }

//     addGrade(points){
//         this.#grade += points
//     }

//     showStudentInfo(){
//         console.log(this.name,this.Age,this.city,this.university,this.course,this.#grade)
//     }
// }

// let student1 = new Student("Rezi", 15, "Qutaisi", "KIU", "web-development")

// let student2 = new Student("Gega", 14, "Tbilisi", "Tbilisi State University", "web-development")

// let student3 = new Student("Dachi", 15, "Qutaisi", "Ilia State University", "Computer Science")

// student1.Age = 16
// console.log(student1.Age)
// student1.introduce()
// student1.Grade = 100
// console.log(student1.Grade)
// student1.addGrade(10)
// student1.showStudentInfo()

// student2.Age = 15
// console.log(student2.Age)
// student2.introduce()
// student2.Grade = 98
// console.log(student2.Grade)
// student2.addGrade(2)
// student2.showStudentInfo()

// student3.Age = 16
// console.log(student3.Age)
// student3.introduce()
// student3.Grade = 99
// console.log(student3.Grade)
// student3.addGrade(1)
// student3.showStudentInfo()



/*3)შექმენით კლასი BankAccount.
- constructor(owner, accountNumber).
- Private Property #balance, საწყისი მნიშვნელობით 1000.
- Getter balance.
- Setter balance, რომელიც არ დაუშვებს უარყოფითი თანხის მინიჭებას.
- მეთოდი deposit(amount), რომელიც დაამატებს თანხას.
- მეთოდი withdraw(amount), რომელიც გამოიტანს თანხას, თუ საკმარისი ბალანსია.
- მეთოდი showAccountInfo(), რომელიც გამოიტანს ანგარიშის ინფორმაციას.
შექმენით კლასი PremiumAccount, რომელიც მემკვიდრეობით მიიღებს BankAccount კლასს.
- გამოიყენეთ extends და super.
- დაამატეთ cashbackPercent.
- შექმენით Private Property #bonusBalance, საწყისი მნიშვნელობით 0.
- შექმენით Getter და Setter bonusBalance.
- Setter-მა არ უნდა დაუშვას უარყოფითი ბონუსის მინიჭება.
- გადააწერეთ withdraw(amount) მეთოდი ისე, რომ ყოველი წარმატებული თანხის გამოტანის შემდეგ მომხმარებელს დაერიცხოს Cashback.
- შექმენით მეთოდი useBonus(amount), რომელიც გამოიყენებს დაგროვილ ბონუსს.
- გადააწერეთ showAccountInfo() მეთოდი და გამოიტანეთ როგორც ძირითადი ბალანსი, ასევე ბონუსი.
შექმენით მინიმუმ 2 ჩვეულებრივი ანგარიში და 2 Premium ანგარიში. შეასრულეთ თანხის შეტანა, გამოტანა და ბონუსების გამოყენება.*/ 

// class BankAccount{
//     #balance
//     constructor(owner, accountNumber,balance){
//         this.owner = owner
//         this.accountNumber = accountNumber
//         this.#balance = balance
//     }

//     get balance(){
//         return this.#balance
//     }

//     set balance(newbal){
//         if(newbal > 0){
//             this.#balance = newbal
//         }
//     }


//     deposit(amount){
//         this.#balance += amount
//     }

//     withdraw(amount){
//         if(this.#balance - amount >= 0){
//             this.#balance -= amount
//         }
//     }

//     showAccountInfo(){
//         console.log(this.owner,this.accountNumber,this.#balance)
//     }
// }

// class PremiumAccount extends BankAccount{
//     #bonusBalance = 0
//     constructor(owner, accountNumber,balance,cashbackPercent){
//         super(owner,accountNumber,balance)
//         this.cashbackPercent = cashbackPercent
//     }

//     get bonusBalance(){
//         return this.#bonusBalance
//     }

//     set bonusBalance(newbonusbal){
//         if(newbonusbal >= 0){
//             this.#bonusBalance = newbonusbal
//         }
//     }


//     withdraw(amount){
//         if(this.#bonusBalance - amount >= 0){
//             this.#bonusBalance -= amount
//             console.log("თქვენ წარმატებით გამოიტანეთ თანხა და დაგერიცხათ 15% Cashback")
//             this.#bonusBalance += (amount / 100) * 15
//         }
//     }

//     useBonus(amount){
//         this.#bonusBalance -= amount
//     }


//     showAccountInfo(){
//         console.log("ძირითადი ბალანსი: " + this.balance + " bonus ბალანსი: " + this.#bonusBalance)
//     }
// }


// let bankacc1 = new BankAccount("Gega","577351950",1000)
// let bankacc2 = new BankAccount("Rezi","571117497",1000)

// let Premiumbankacc1 = new PremiumAccount("Gio","571177002",1000,0)
// let Premiumbankacc2 = new PremiumAccount("Alexi","571807721",1000,0)


// bankacc1.balance = 2000
// console.log(bankacc1.balance)

// bankacc2.balance = 2500
// console.log(bankacc2.balance)

// bankacc1.deposit(200)
// bankacc2.deposit(50)

// bankacc1.withdraw(250)
// bankacc2.withdraw(500)

// bankacc1.showAccountInfo()
// bankacc2.showAccountInfo()


// Premiumbankacc1.bonusBalance = 500
// console.log(Premiumbankacc1.bonusBalance)

// Premiumbankacc2.bonusBalance = 750
// console.log(Premiumbankacc2.bonusBalance)

// Premiumbankacc1.withdraw(100)
// Premiumbankacc2.withdraw(50)

// Premiumbankacc1.useBonus(30)
// Premiumbankacc2.useBonus(20)

// Premiumbankacc1.showAccountInfo()
// Premiumbankacc2.showAccountInfo()

/*4)შექმენით კლასი BankAccount.

Properties:
- owner
- accountNumber
- #balance — საწყისი მნიშვნელობა 1000.
- #transactions — ცარიელი სია.
Getter / Setter:
- Getter balance — აბრუნებს ანგარიშზე არსებულ თანხას.
- Getter transactions — აბრუნებს შესრულებული ოპერაციების სიას.
- Setter balance — არ უნდა დაუშვას უარყოფითი თანხის მინიჭება.
Methods:

1. deposit(amount)
- შეამოწმოს, არის თუ არა თანხა 0-ზე მეტი.
- თუ სწორია, დაამატოს თანხა ბალანსზე.
- ოპერაცია დაამატოს #transactions სიაში.
- სხვა შემთხვევაში გამოიტანოს შეცდომის შეტყობინება.
2. withdraw(amount)
- შეამოწმოს, არის თუ არა თანხა დადებითი.
- შეამოწმოს, აქვს თუ არა მომხმარებელს საკმარისი თანხა.
- თუ თანხა 500-ზე მეტია, დამატებით შეამოწმოს, აქვს თუ არა ანგარიშს მინიმუმ 1000 ლარი.
- წარმატებული ოპერაციის შემთხვევაში შეამციროს ბალანსი და დაამატოს ოპერაცია სიაში.
3. transfer(otherAccount, amount)
- შეამოწმოს გადარიცხვის თანხა.
- შეამოწმოს, არის თუ არა საკმარისი ბალანსი.
- თუ ყველაფერი სწორია, ერთი ანგარიშიდან გამოიტანოს თანხა და მეორე ანგარიშზე დაამატოს.
- ორივე ანგარიშზე ჩაიწეროს შესაბამისი ოპერაცია.
4. showInfo() — გამოიტანოს მომხმარებლის ინფორმაცია, ბალანსი და ტრანზაქციები.

შექმენით კლასი PremiumAccount, რომელიც მემკვიდრეობით მიიღებს BankAccount კლასს.
- დაამატეთ cashbackPercent.
- დაამატეთ Private Property #bonusBalance, საწყისი მნიშვნელობით 0.
- შექმენით Getter და Setter bonusBalance.
- გამოიყენეთ super.
- შექმენით მეთოდი addCashback(amount), რომელიც დათვლის Cashback-ს და დაამატებს ბონუსის ბალანსს.
- შექმენით მეთოდი useBonus(amount), რომელიც შეამოწმებს ბონუსის რაოდენობას და თუ საკმარისია, შეამცირებს ბონუსს.
შესამოწმებელი მოქმედებები:
- შექმენით 2 ჩვეულებრივი ანგარიში და 2 Premium ანგარიში.
- შეიტანეთ თანხა.
- გამოიტანეთ თანხა.
- შეასრულეთ ანგარიშებს შორის გადარიცხვა.
- გამოიყენეთ ბონუსი.
- შეამოწმეთ ყველა ანგარიშის საბოლოო ბალანსი.*/ 

// class BankAccount{
//     #balance
//     #transactions
//     constructor(owner,accountNumber,balance,transactions){
//         this.owner = owner
//         this.accountNumber = accountNumber
//         this.#balance = balance
//         this.#transactions = transactions
//     }

//     get Balance(){
//         return this.#balance
//     }

//     get Transactions(){
//         return this.#transactions
//     }

//     set Balance(newbalance){
//         if(newbalance >= 0){
//             this.#balance = newbalance
//         }
//     }

//     deposit(amount){
//         if(amount > 0){
//             this.#balance += amount
//             this.#transactions.push("Deposit Transaction: " + amount)
//         }else{
//             return "ERROR"
//         }
//     }

//     withdraw(amount){
//         if(amount > 0){
//             if(this.#balance > amount){
//                 if(amount > 500 && this.#balance >= 1000){
//                     this.#balance -= amount
//                     this.#transactions.push("Withdraw Transaction: " + amount)
//                 }
//             }
//         }
//     }

//     transfer(otherAccount, amount){
//         if(amount > 0){
//             if(this.#balance > amount){
//                 otherAccount.balance += amount
//                 this.#balance -= amount
//                 this.#transactions.push("Transfer Transaction: " + amount)
//             }
//         }
//     }

//     showInfo(){
//         console.log(this.owner,this.accountNumber,this.#balance,this.#transactions)
//     }
// }

// let acc1 = new BankAccount("dachi", 577437990, 1000, [])
// let acc2 = new BankAccount("gio", 577389778, 1000, [])

// acc1.transfer(acc2,300)
// acc2.transfer(acc1,100)

// class PremiumAccount extends BankAccount{
//     #bonusBalance
//     constructor(owner,accountNumber,balance,transactions,cashbackPercent,bonusBalance){
//         super(owner,accountNumber,balance,transactions)
//         this.cashbackPercent = cashbackPercent
//         this.#bonusBalance = bonusBalance
//     }

//     get bonusBalance(){
//         return this.#bonusBalance
//     }

//     set bonusBalance(amount){
//         this.#bonusBalance = amount
//     }

//     addCashback(amount){
//         this.#bonusBalance += (amount / 100) * this.cashbackPercent
//     }

//     useBonus(amount){
//         if(this.#bonusBalance - amount >= 0){
//             this.#bonusBalance - amount
//         }
//     }
// }

// let prem1 = new PremiumAccount("rezi", 571189590, 1000000000, [], 15, 0)
// let prem2 = new PremiumAccount("gega", 579755231, 1000, [], 10, 0)

// prem1.deposit(1000)
// prem2.deposit(10000)
// prem1.withdraw(10000)
// prem2.withdraw(100)

// prem1.transfer(prem2,1000)
// prem2.transfer(prem1,1000)

// prem1.bonusBalance = 10000
// prem1.useBonus(9000)
// prem2.bonusBalance = 1000
// prem2.useBonus(900)

// console.log(acc1.Balance, acc2.Balance, prem1.Balance, prem2.Balance)

/*5)შექმენით კლასი Character.

Properties:
- name
- level
- #health — საწყისი მნიშვნელობა 100.
- #energy — საწყისი მნიშვნელობა 100.
Getter / Setter:
- Getter და Setter health.
- Getter და Setter energy.
- ორივე მნიშვნელობა უნდა იყოს 0-დან 100-ის ჩათვლით.
Methods:

1. takeDamage(damage)
- შეამოწმოს, არის თუ არა დაზიანება დადებითი.
- შეამციროს სიცოცხლე.
- თუ სიცოცხლე 0 გახდება, გამოიტანოს "Character defeated!".
2. heal(amount)
- შეამოწმოს, არის თუ არა რაოდენობა დადებითი.
- თუ სიცოცხლე უკვე 100-ია, მკურნალობა არ შესრულდეს.
- თუ დამატებული სიცოცხლე 100-ს აჭარბებს, სიცოცხლე მაქსიმუმ 100-მდე გაიზარდოს.
3. rest()
- ენერგია გაზარდოს 30-ით.
- არ დაუშვას ენერგიის 100-ზე მეტით გაზრდა.
4. showStats() — გამოიტანოს პერსონაჟის ყველა მონაცემი.

შექმენით კლასი Warrior, რომელიც მიიღებს Character კლასის თვისებებს.
- დაამატეთ weapon.
- დაამატეთ attackPower.
- გამოიყენეთ super.
- დაამატეთ Private Property #coins, საწყისი მნიშვნელობით 0.
- შექმენით Getter და Setter coins.
დამატებითი Methods:

1. attack(enemy)
- შეამოწმოს, აქვს თუ არა თავდამსხმელს საკმარისი ენერგია (20).
- შეამოწმოს, ცოცხალია თუ არა ორივე პერსონაჟი.
- თუ პირობები სრულდება, შეამციროს მოწინააღმდეგის სიცოცხლე attackPower-ის მიხედვით.
- თავდამსხმელს შეუმციროს ენერგია 20-ით.
- შეტევის წარმატებით შესრულების შემთხვევაში დაამატოს 10 მონეტა.
2. buyPotion(price)
- შეამოწმოს, აქვს თუ არა საკმარისი მონეტები.
- თუ აქვს, შეამციროს მონეტები და აღუდგინოს 30 სიცოცხლე.
- თუ სიცოცხლე უკვე 100-ია, ყიდვა არ შესრულდეს.
3. showWarriorInfo() — გამოიტანოს ყველა მონაცემი, მათ შორის იარაღი და მონეტები.

შესამოწმებელი მოქმედებები:

შექმენით 3 Warrior. ჩაატარეთ შეტევები ერთმანეთზე, აღადგინეთ ენერგია, შეიძინეთ Potion და შეამოწმეთ მონეტებისა და სიცოცხლის ცვლილებები.*/ 

// class Character{
//     #health
//     #energy
//     constructor(name , level, health, energy){
//         this.name = name
//         this.level = level
//         this.#health = health
//         this.#energy = energy
//     }

//     get health(){
//         return this.#health
//     }

//     set health(newhealth){
//         if(this.#health >= 0 && this.#health <= 100){
//             this.#health = newhealth
//         }
//     }

//     get energy(){
//         return this.#energy
//     }

//     set energy(newenergy){
//         if(this.#energy >= 0 && this.#energy <= 100){
//             this.#energy = newenergy
//         }
//     }

//     takeDamage(damage){
//         if(damage > 0){
//             this.#health - damage
//             if(this.#health == 0){
//                 console.log("Character defeated!")
//             }
//         }
//     }


//     heal(amount){
//         if(amount > 0 && this.#health != 100){
//             if(this.#health + amount > 100){
//                 this.#health += 100 - this.health
//             }else{
//                 this.#health += amount
//             }
//         }
//     }

//     rest(){
//         if(this.#energy + 30 > 100){
//             this.#energy += 100 - this.#energy
//         }else{
//             this.#energy += 30
//         }
//     }


//     showStats(){
//         console.log(this.#energy,this.#health,this.name,this.level)
//     }
// }

// class Warrior extends Character{
//     #coins
//     constructor(name , level, health, energy, weapon, attackPower, coins){
//         super(name,level,health,energy)
//         this.weapon = weapon
//         this.attackPower = attackPower
//         this.#coins = coins
//     }


//     get coins(){
//         return this.#coins
//     }

//     set energy(newcoins){
//         if(this.#coins >= 0 ){
//             this.#coins = newcoins
//         }
//     }


//     attack(enemy){
//         if(enemy.energy >= 20){
//             if(this.health > 0){
//                 this.health -= enemy.attackPower
//                 enemy.energy -= 20
//                 enemy.#coins += 10
//             }
//         }
//     }


//     buyPotion(price){
//         if(this.#coins - price >= 0 && this.health != 100){
//             this.#coins -= price
//             this.health += 30
//         }
//     }

//     showWarriorInfo(){
//         return this.name + " " + this.level + " " + this.energy + " " + this.weapon + " " + this.attackPower + " " + this.#coins
//     }
// }

// let Warrior1 = new Warrior("Gega", 10, 100, 100, "Dagger", 50, 0)
// let Warrior2 = new Warrior("Rezi", 5, 100, 100, "Wilkinson", 80, 0)
// let Warrior3 = new Warrior("Dachi", 8, 100, 100, "Shadow Sword", 30, 0)

// Warrior1.attack(Warrior2)
// Warrior2.attack(Warrior3)
// Warrior3.attack(Warrior1)

// Warrior1.rest()
// Warrior2.rest()
// Warrior3.rest()

// Warrior1.buyPotion(20)
// Warrior2.buyPotion(15)
// Warrior3.buyPotion(5)

// console.log(Warrior1.showWarriorInfo())
// console.log(Warrior2.showWarriorInfo())
// console.log(Warrior3.showWarriorInfo())




/*6)შექმენით კლასი Car.

Properties:
- brand
- model
- year
- #price
- #fuel — საწყისი მნიშვნელობა 50.
Getter / Setter:
- Getter და Setter price.
- Getter და Setter fuel.
- საწვავი უნდა იყოს 0-დან 100-მდე.
- ფასი უნდა იყოს 0-ზე მეტი.
Methods:

1. drive(kilometers)
- შეამოწმოს, არის თუ არა მანძილი დადებითი.
- ყოველ 10 კილომეტრზე დაიხარჯოს 2 ლიტრი საწვავი.
- თუ საწვავი საკმარისი არ არის, მგზავრობა არ შესრულდეს.
- წარმატების შემთხვევაში შეამციროს საწვავი.
2. refuel(amount)
- შეამოწმოს საწვავის რაოდენობა.
- არ დაუშვას 100 ლიტრზე მეტი საწვავი.
- თუ ჩასამატებელი საწვავი ავზში აღარ ეტევა, შესაბამისი შეტყობინება გამოიტანოს.
3. sellCar()
- თუ მანქანა 5 წელზე ძველია, ფასს დააკლოს 15%.
- თუ მანქანის საწვავი 10-ზე ნაკლებია, ფასს დამატებით დააკლოს 5%.
- დააბრუნოს საბოლოო გასაყიდი ფასი.
4. showInfo() — გამოიტანოს მანქანის სრული ინფორმაცია.

შექმენით კლასი ElectricCar, რომელიც მემკვიდრეობით მიიღებს Car კლასს.
- დაამატეთ batteryCapacity.
- დაამატეთ Private Property #battery, საწყისი მნიშვნელობით 100.
- გამოიყენეთ super.
- შექმენით Getter და Setter battery.
- ბატარეა უნდა იყოს 0-დან 100-მდე.
დამატებითი Methods:

1. charge(amount)
- შეამოწმოს დასამუხტი რაოდენობა.
- არ დაუშვას ბატარეის 100-ზე მეტი მნიშვნელობა.
- თუ ბატარეა უკვე სავსეა, დატენვა არ შესრულდეს.
2. driveElectric(kilometers)
- ყოველ 10 კილომეტრზე დაიხარჯოს ბატარეის 5%.
- შეამოწმოს, აქვს თუ არა მანქანას საკმარისი ბატარეა.
- თუ საკმარისია, შეამციროს ბატარეა.
3. calculateBatteryDistance()
- გამოთვალოს, რამდენი კილომეტრის გავლა შეუძლია დარჩენილი ბატარეით.
შესამოწმებელი მოქმედებები:

შექმენით 2 ჩვეულებრივი მანქანა და 2 ელექტრომობილი. შეამოწმეთ საწვავის შევსება, მგზავრობა, ბატარეის დატენვა, დარჩენილი მანძილის გამოთვლა და მანქანების გაყიდვის ფასი.*/ 

// class Car{
//     #price
//     #fuel = 50
//     constructor(brand , model , year, price){
//         this.brand = brand
//         this.model = model
//         this.year = year
//         this.#price = price
//     }

//     get price(){
//         return this.#price
//     }

//     set price(value){
//         if(value > 0){
//             this.#price = value
//         }else{
//             console.log("price must be positive")
//         }
//     }

//     get fuel(){
//         return this.#fuel
//     }

//     set fuel(value){
//         if(value >= 0 && value <= 100){
//             this.#fuel = value
//         }else{
//             console.log("fuel unda iyos 0 dan 100 mde")
//         }
//     }

//     drive(kilometers){
//         if(kilometers <= 0){
//             console.log("mandzili unda iyos 0 ze meti")
//             return 
//         }

//         let fuelneed = kilometers / 10 * 2

//         if(this.#fuel < fuelneed){
//             console.log("sakmarisi sawvavi ar gaq")
//             return
//         }

//         this.#fuel -= fuelneed

//         console.log("gaiare " + kilometers + " km")
//         console.log("sawvavis darchenili odenoba : " + this.#fuel)
//     }


//     refuel(amount){
//         if(amount <= 0){
//             return "amount be positive"
//         }

//         if(this.#fuel + amount > 100){
//             return "much fuel"
//         }

//         this.#fuel += amount
    
//         console.log("avzi sheivso | Fuel Level: " + this.#fuel) 
//     }


//     sellCar(){
//         let price = this.price
        
//         if(2026 - this.year > 5){
//             price -= price * 0.15
//         }

//         if(this.#fuel < 10){
//             price -= price * 0.05
//         }
//         return price
//     }

//     showInfo(){
//         console.log({
//         brand : this.brand,
//         model : this.model,
//         year : this.year,
//         price : this.sellCar(),
//         fuel : this.#fuel
//         })
//     }
// }

// let car1 = new Car("bmw" , "m5" , 2025 , 15000)

// car1.price = 45000
// car1.fuel = 100
// car1.drive(500)
// car1.refuel(-35)
// car1.sellCar()
// car1.showInfo()


