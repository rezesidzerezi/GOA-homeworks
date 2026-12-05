/*1)შექმენი მშობელი კლასი Vehicle, რომელსაც ექნება შემდეგი თვისებები:
- brand — მწარმოებელი;
- model — მოდელი;
- year — გამოშვების წელი.
კლასში შექმენი ორი მეთოდი:
- start() — გამოიტანს, რომ კონკრეტული მანქანა დაიქოქა.
- stop() — გამოიტანს, რომ კონკრეტული მანქანა გაჩერდა.
შექმენი ორი შვილი კლასი:

Car
- დამატებითი თვისება: doors — კარების რაოდენობა.
- მეთოდი: drive() — გამოიტანს, რომ მანქანა მოძრაობს.
Motorcycle
- დამატებითი თვისება: engine — ძრავის მოცულობა.
- მეთოდი: wheelie() — გამოიტანს, რომ მოტოციკლი მოძრაობს უკანა ბორბლით.
დავალება:
1. ორივე შვილი კლასი უნდა მემკვიდრეობდეს Vehicle-ისგან.
2. გამოიყენე super() მშობელი კლასის თვისებების მისაღებად.
3. შექმენი მინიმუმ ერთი Car და ერთი Motorcycle ობიექტი.
4. გამოიტანე ორივე ობიექტი მთლიანად.
5. გამოიძახე როგორც მშობელი, ასევე შვილი კლასების მეთოდები.*/ 

// class Vehicle{
//     constructor(brand,model,year){
//         this.brand = brand
//         this.model = model
//         this.year = year
//     }

//     start(){
//         console.log(this.brand + " დაიქოქა")
//     }

//     stop(){
//         console.log(this.brand + " გაჩერდა")
//     }
// }

// class Car extends Vehicle{
//     constructor(brand,model,year,doors){
//         super(brand,model,year)
//         this.doors = doors
//     }


//     drive(){
//         console.log(this.brand + " მოძრაობს")
//     }
// }

// class Motorcycle extends Vehicle{
//     constructor(brand,model,year,engine){
//         super(brand,model,year)
//         this.engine = engine
//     }

//     wheelie(){
//         console.log(this.brand + " მოძრაობს უკანა ბორბლით")
//     }
// }

// let car1 = new Car("bmw","m4",2021,4)
// let motorcycle1 = new Motorcycle("Ninja ZX-6R","Kawasaki",2024,"636cc")

// console.log(car1)
// console.log(motorcycle1)

// car1.start()
// car1.stop()
// car1.drive()

// motorcycle1.start()
// motorcycle1.stop()
// motorcycle1.wheelie()



/*2)შექმენი მშობელი კლასი Person.

კონსტრუქტორს გადაეცემა:
- name
- surname
- age
შექმენი მეთოდი introduce(), რომელიც გამოიტანს ადამიანის სრულ სახელსა და ასაკს.

შექმენი ორი შვილი კლასი:

Student
- grade — კლასი, რომელშიც სწავლობს.
- subject — საყვარელი საგანი.
- მეთოდი study() — გამოიტანს, რომ მოსწავლე სწავლობს კონკრეტულ საგანს.
Teacher
- salary — ხელფასი.
- subject — საგანი, რომელსაც ასწავლის.
- მეთოდი teach() — გამოიტანს, რომ მასწავლებელი ასწავლის კონკრეტულ საგანს.
დავალება:
1. გამოიყენე extends და super.
2. ორივე კლასში დაამატე საკუთარი თვისებები.
3. შექმენი ორი მოსწავლე და ორი მასწავლებელი.
4. გამოიძახე ყველა ობიექტის introduce() მეთოდი.
5. გამოიძახე თითოეული შვილი კლასის საკუთარი მეთოდი.*/ 

// class Person{
//     constructor(name,surname,age){
//         this.name = name
//         this.surname = surname
//         this.age = age
//     }

//     introduce(){
//         return this.name + " " + this.surname + " " + this.age
//     }
// }

// class Student extends Person{
//     constructor(name,surname,age,grade,subject){
//         super(name,surname,age)
//         this.grade = grade
//         this.subject = subject
//     }

//     study(){
//         return this.name + " is learning " + this.subject
//     }
// }

// class Teacher extends Person{
//     constructor(name,surname,age,salary,subject){
//         super(name,surname,age)
//         this.salary = salary
//         this.subject = subject
//     }

//     teach(){
//         return this.name + " is teaching " + this.subject
//     }
// }

// let student1 = new Student("Rezi","Rezesidze",15,10,"Math")
// let student2 = new Student("Gega","Gabunia",14,9,"Geography")

// let Teacher1 = new Teacher("mayvala","sulaberidze",67,2500,"Math")
// let Teacher2 = new Teacher("maia","shamugia",65,3500,"Geography")


// console.log(student1.introduce())
// console.log(student2.introduce())
// console.log(Teacher1.introduce())
// console.log(Teacher2.introduce())

// console.log(student1.study())
// console.log(student2.study())
// console.log(Teacher1.teach())
// console.log(Teacher2.teach())

/*3)შექმენი მშობელი კლასი Character.

კონსტრუქტორის პარამეტრები:
- name
- health
- level
მეთოდები:
- introduce() — გამოიტანს პერსონაჟის სახელსა და დონეს.
- showHealth() — გამოიტანს პერსონაჟის ჯანმრთელობის რაოდენობას.
შექმენი სამი შვილი კლასი:

Warrior
- weapon — იარაღის სახელი.
- მეთოდი attack() — გამოიტანს, რომ მებრძოლი თავს ესხმის მოწინააღმდეგეს კონკრეტული იარაღით.
Mage
- magicType — მაგიის ტიპი.
- მეთოდი castSpell() — გამოიტანს, რომ ჯადოქარი იყენებს კონკრეტული ტიპის მაგიას.
Archer
- arrowCount — ისრების რაოდენობა.
- მეთოდი shoot() — გამოიტანს, რომ მშვილდოსანი ისვრის ისარს.
დავალება:
1. სამივე კლასი უნდა მემკვიდრეობდეს Character-ისგან.
2. თითოეულ კლასში გამოიყენე super().
3. შექმენი თითოეული პერსონაჟის მინიმუმ ორი ობიექტი.
4. გამოიძახე მშობელი კლასის ორივე მეთოდი.
5. გამოიძახე თითოეული პერსონაჟის საკუთარი მეთოდი.
6. თითოეული ობიექტი გამოიტანე მთლიანად.*/ 

// class Character{
//     constructor(name,health,level){
//         this.name = name
//         this.health = health
//         this.level = level
//     }

//     introduce(){
//         return this.name + " " + this.level
//     }

//     showHealth(){
//         return this.health
//     }
// }

// class Warrior extends Character{
//     constructor(name,health,level,weapon){
//         super(name,health,level)
//         this.weapon = weapon
//     }

//     attack(){
//         return this.name + " is Attacking with " + this.weapon
//     }
// }


// class Mage extends Character{
//     constructor(name,health,level,magicType){
//         super(name,health,level)
//         this.magicType = magicType
//     }

//     castSpell(){
//         return this.name + " is using " + this.magicType
//     }
// }

// class Archer extends Character{
//     constructor(name,health,level,arrowCount){
//         super(name,health,level)
//         this.arrowCount = arrowCount
//     }

//     shoot(){
//         return this.name + " is shooting " + this.arrowCount + " arrows"
//     }
// }

// let Warrior1 = new Warrior("Shadow Knight", 950, 85, "Dark Sword")
// let Warrior2 = new Warrior("Ragnar Bloodaxe", 1200, 90, "Battle Axe")

// let Mage1 = new Mage("Zephyr Frostwind", 600, 82, "Ice Magic")
// let Mage2 = new Mage("Aether Stormcaller", 900, 100, "Lightning Magic")

// let Archer1 = new Archer("Kael Windrunner", 750, 85, 120)
// let Archer2 = new Archer("Sylas Hawkeye", 900, 92, 150)

// console.log(Warrior1.introduce())
// console.log(Warrior1.showHealth())

// console.log(Warrior2.introduce())
// console.log(Warrior2.showHealth())

// console.log(Mage1.introduce())
// console.log(Mage1.showHealth())

// console.log(Mage2.introduce())
// console.log(Mage2.showHealth())

// console.log(Archer1.introduce())
// console.log(Archer1.showHealth())

// console.log(Archer2.introduce())
// console.log(Archer2.showHealth())

// console.log(Warrior1.attack())
// console.log(Warrior2.attack())

// console.log(Mage1.castSpell())
// console.log(Mage2.castSpell())

// console.log(Archer1.shoot())
// console.log(Archer2.shoot())

// console.log(Warrior1)
// console.log(Warrior2)

// console.log(Mage1)
// console.log(Mage2)

// console.log(Archer1)
// console.log(Archer2)

/*4)შექმენი მშობელი კლასი LibraryItem.

კონსტრუქტორი:
- title
- author
- year
მეთოდები:
- showInfo() — გამოიტანს წიგნის ან ჟურნალის ინფორმაციას.
- getAge() — დააბრუნებს, რამდენი წელი გავიდა გამოცემიდან. გამოიყენე return.
შექმენი ორი შვილი კლასი:

Book
- pages — გვერდების რაოდენობა.
- genre — ჟანრი.
- მეთოდი read() — გამოიტანს, რომ წიგნს კითხულობენ.
Magazine
- issueNumber — გამოცემის ნომერი.
- month — გამოცემის თვე.
- მეთოდი open() — გამოიტანს ჟურნალის გახსნის შეტყობინებას.
დავალება:
1. გამოიყენე მემკვიდრეობა.
2. ორივე შვილ კლასში დაამატე საკუთარი კონსტრუქტორი.
3. გამოიყენე super().
4. შექმენი მინიმუმ ორი წიგნი და ორი ჟურნალი.
5. ყველა ობიექტზე გამოიძახე showInfo().
6. გამოიძახე getAge() და მიღებული შედეგი გამოიტანე.
7. გამოიძახე შვილ კლასებში შექმნილი მეთოდები.*/ 

// class LibraryItem{
//     constructor(title,author,year){
//         this.title = title
//         this.author = author
//         this.year = year
//     }

//     showInfo(){
//         return this.title + " " + this.author + " " + this.year
//     }

//     getAge(){
//         return 2026 - this.year
//     }
// }

// class Book extends LibraryItem{
//     constructor(title,author,year,pages,genre){
//         super(title,author,year)
//         this.pages = pages
//         this.genre = genre
//     }

//     read(){
//         return "They are reading " + this.title
//     }

// }

// class Magazine extends LibraryItem{
//     constructor(title,author,year,issueNumber,month){
//         super(title,author,year)
//         this.issueNumber = issueNumber
//         this.month = month
//     }

//     open(){
//         return this.title + " is open"
//     }
// }

// let book1 = new Book("Harry Potter and the Philosopher's Stone","J. K. Rowling",1997,223,"Fantasy")
// let book2 = new Book("The Hobbit","J.R.R. Tolkien",1937,310,"Adventure")
// let Magazine1 = new Magazine("National Geographic","Various Authors",2024,125,"January")
// let Magazine2 = new Magazine("Vogue", "Anna Wintour", 2024, 8, "August")

// console.log(book1.showInfo())
// console.log(book2.showInfo())
// console.log(Magazine1.showInfo())
// console.log(Magazine2.showInfo())

// console.log(book1.getAge())
// console.log(book2.getAge())
// console.log(Magazine1.getAge())
// console.log(Magazine2.getAge())

// console.log(book1.read())
// console.log(book2.read())
// console.log(Magazine1.open())
// console.log(Magazine2.open())

/*5)შექმენი მშობელი კლასი Product.

კონსტრუქტორი:
- name
- price
- brand
მეთოდები:
- showInfo() — გამოიტანს პროდუქტის ინფორმაციას.
- showPrice() — გამოიტანს პროდუქტის ფასს.
შექმენი სამი შვილი კლასი:

Phone
- storage — მეხსიერება.
- camera — კამერის მონაცემი.
- მეთოდი takePhoto() — გამოიტანს, რომ ტელეფონი იღებს ფოტოს.
Laptop
- ram — ოპერატიული მეხსიერება.
- processor — პროცესორი.
- მეთოდი runProgram() — გამოიტანს, რომ ლეპტოპი პროგრამას უშვებს.
Headphones
- wireless — უსადენოა თუ სადენიანი.
- battery — ელემენტის ხანგრძლივობა.
- მეთოდი playMusic() — გამოიტანს, რომ ყურსასმენები უკრავს მუსიკას.
დავალება:
1. შექმენი მშობელი და სამი შვილი კლასი.
2. გამოიყენე extends, constructor, super და this.
3. თითოეულ კლასში დაამატე საკუთარი თვისებები და მეთოდები.
4. შექმენი თითოეული პროდუქტის მინიმუმ ორი ობიექტი.
5. ყველა ობიექტზე გამოიძახე მშობელი კლასის მეთოდები.
6. გამოიძახე თითოეული შვილი კლასის საკუთარი მეთოდი.
7. ყველა ობიექტი გამოიტანე კონსოლში.*/ 


// class Product{
//     constructor(name , price, brand){
//         this.name = name
//         this.price = price
//         this.brand = brand
//     }

//     showInfo(){
//         return this.name + " " + this.brand
//     }


//     showPrice(){
//         return this.price
//     }
// }


// class Phone extends Product{
//     constructor(name,price,brand,storage,camera){
//         super(name,price,brand)
//         this.storage = storage
//         this.camera = camera
//     }

//     takePhoto(){
//         return this.name + " იღებს ფოტოს"
//     }
// }

// class Laptop extends Product{
//     constructor(name,price,brand,ram,processor){
//         super(name,price,brand)
//         this.ram = ram
//         this.processor = processor
//     }

//     runProgram(){
//         return this.name + " უშვებს პროგრამას"
//     }
// }

// class Headphones extends Product{
//     constructor(name,price,brand,wireless,battery){
//         super(name,price,brand)
//         this.wireless = wireless
//         this.battery = battery
//     }

//     playMusic(){
//         return this.name + " უკრავს მუსიკას"
//     }
// }

// let Phone1 = new Product("iPhone 16 Pro Max",1199,"Apple","256GB","48MP")
// let Phone2 = new Product("Galaxy S25 Ultra",1299,"Samsung","512GB","200MP")

// let Laptop1 = new Product("MacBook Pro 16",2499,"Apple","18GB","M4 Pro")
// let Laptop2 = new Product("XPS 15",	1899,"Dell", "32GB","Intel Core i7")

// let Headphones1 = new Product("AirPods Max",549, "Apple",true,"20 hours")
// let Headphones2 = new Product("WH-1000XM5",399,"Sony",true,"30 hours")

// console.log(Phone1.showInfo())
// console.log(Phone1.showPrice())
// console.log(Phone2.showInfo())
// console.log(Phone2.showPrice())

// console.log(Laptop1.showInfo())
// console.log(Laptop1.showPrice())
// console.log(Laptop2.showInfo())
// console.log(Laptop2.showPrice())

// console.log(Headphones1.showInfo())
// console.log(Headphones1.showPrice())
// console.log(Headphones2.showInfo())
// console.log(Headphones2.showPrice())


// console.log(Phone1.takePhoto())
// console.log(Phone2.takePhoto())

// console.log(Laptop1.runProgram())
// console.log(Laptop2.runProgram())

// console.log(Headphones1.playMusic())
// console.log(Headphones2.playMusic())

// console.log(Phone1)
// console.log(Phone2)

// console.log(Laptop1)
// console.log(Laptop2)

// console.log(Headphones1)
// console.log(Headphones2)













