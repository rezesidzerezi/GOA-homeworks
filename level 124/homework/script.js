/*1)შექმენით კლასი Airplane.

Properties:
- brand
- model
- productionYear
- #fuel — საწყისი მნიშვნელობა 500.
- #ticketPrice
Getter / Setter:
- Getter და Setter fuel.
- Getter და Setter ticketPrice.
- საწვავი უნდა იყოს 0-დან 1000-მდე.
- ბილეთის ფასი უნდა იყოს 0-ზე მეტი.
Methods:

1. fly(kilometers)
- შეამოწმოს, არის თუ არა მანძილი დადებითი.
- ყოველ 100 კილომეტრზე დაიხარჯოს 40 ლიტრი საწვავი.
- თუ საწვავი საკმარისი არ არის, ფრენა არ შესრულდეს.
- წარმატების შემთხვევაში შეამციროს საწვავი.
2. refuel(amount)
- შეამოწმოს საწვავის რაოდენობა.
- არ დაუშვას ავზში 1000 ლიტრზე მეტი საწვავი.
- თუ საწვავი აღარ ეტევა, გამოიტანოს შესაბამისი შეტყობინება.
3. calculateFlightCost(passengers)
- გამოთვალოს ფრენის სრული ღირებულება.
- გაითვალისწინოს მგზავრების რაოდენობა და ბილეთის ფასი.
- თუ თვითმფრინავი 10 წელზე ძველია, საბოლოო შემოსავალს დააკლოს 10%.
4. showInfo()
- გამოიტანოს თვითმფრინავის სრული ინფორმაცია.

შექმენით კლასი CargoAirplane, რომელიც მემკვიდრეობით მიიღებს Airplane კლასს.
დამატებითი Properties:
- cargoCapacity
- #currentCargo — საწყისი მნიშვნელობა 0.
Getter / Setter:
- Getter და Setter currentCargo.
- ტვირთის რაოდენობა არ უნდა აღემატებოდეს cargoCapacity-ს.
დამატებითი Methods:

1. loadCargo(weight)
- შეამოწმოს ტვირთის წონა.
- არ დაუშვას მაქსიმალურ ტევადობაზე მეტი ტვირთის დამატება.
2. unloadCargo(weight)
- შეამციროს არსებული ტვირთის რაოდენობა.
- არ დაუშვას იმაზე მეტი ტვირთის ჩამოტვირთვა, ვიდრე თვითმფრინავშია.
3. calculateCargoIncome(pricePerKg)
- გამოთვალოს ტვირთის გადაზიდვით მიღებული შემოსავალი.*/ 

// class Airplane{
//     #fuel = 500
//     #ticketPrice = 0
//     constructor(brand,model,productionYear){
//         this.brand = brand
//         this.model = model
//         this.productionYear = productionYear
//     }

//     get Fuel(){
//         return this.#fuel
//     }

//     set Fuel(newfuel){
//         if(newfuel >= 0 && newfuel <= 1000){
//             this.#fuel = newfuel
//         }
//     }

//     get TicketPrice(){
//         return this.#ticketPrice
//     }

//     set TicketPrice(newTiketprice){
//         if(newTiketprice > 0){
//             this.#ticketPrice = newTiketprice
//         }
//     }

//     fly(kilometers){
//         if(kilometers <= 0){
//             console.log("მანძილი უნდა იყოს 0-ზე მეტი")
//             return
//         }

//         let fuelneed = kilometers / 100 * 40

//         if(this.#fuel < fuelneed){
//             console.log("საკმარისი საწვავი არ გაქვს")
//             return
//         }

//         this.#fuel -= fuelneed
//     }

//     refuel(amount){
//         if(amount <= 0){
//             return "amount be positive"
//         }

//         if(this.#fuel + amount > 1000){
//             return "much fuel"
//         }

//         this.#fuel += amount

//         console.log("avzi sheivso | Fuel Level: " + this.#fuel) 
//     }

//     calculateFlightCost(passengers){
//         let fullprice = passengers * this.#ticketPrice
//         if(this.productionYear < 10){
//             fullprice -= (fullprice / 100) * 10
//         }
//     }

//     showInfo(){
//         console.log(this.brand,this.model,this.productionYear,this.#fuel,this.#ticketPrice,fullprice)
//     }
// }

// class CargoAirplane extends Airplane{
//     #currentCargo = 0
//     constructor(brand,model,productionYear,cargoCapacity){
//         super(brand,model,productionYear)
//         this.cargoCapacity = cargoCapacity
//     }

//     get CurrentCargo(){
//         return this.#currentCargo
//     }

//     set CurrentCargo(cargo){
//         if(cargo < this.cargoCapacity){
//             this.#currentCargo = cargo
//         }
//     }

//     loadCargo(weight){
//         if(weight + this.#currentCargo < this.cargoCapacity){
//             this.#currentCargo += weight
//         }
//     }

//     unloadCargo(weight){
//         if(weight < this.#currentCargo){
//             this.#currentCargo -= weight
//         }
//     }

//     calculateCargoIncome(pricePerKg){
//         let CargoIncome = this.#currentCargo * pricePerKg
//         return CargoIncome
//     }
// }

/*2)შექმენით კლასი HotelRoom.

Properties:
- roomNumber
- roomType
- floor
- #pricePerNight
- #isBooked — საწყისი მნიშვნელობა false.
Getter / Setter:
- Getter და Setter pricePerNight.
- Getter და Setter isBooked.
- ფასი უნდა იყოს 0-ზე მეტი.
- isBooked უნდა იღებდეს მხოლოდ true ან false მნიშვნელობას.
Methods:

1. bookRoom(nights)
- შეამოწმოს ღამეების რაოდენობა.
- თუ ნომერი უკვე დაჯავშნილია, დაჯავშნა არ შესრულდეს.
- წარმატებული დაჯავშნის შემთხვევაში შეცვალოს isBooked.
- გამოითვალოს ჯავშნის სრული ღირებულება.
2. cancelBooking()
- თუ ნომერი დაჯავშნილი არ არის, გამოიტანოს შეტყობინება.
- წინააღმდეგ შემთხვევაში გააუქმოს ჯავშანი.
3. calculateDiscount(nights)
- თუ მომხმარებელი 5 ან მეტ ღამეს რჩება, ფასს დააკლოს 10%.
- თუ 10 ან მეტ ღამეს რჩება, ფასს დააკლოს 20%.
- დააბრუნოს საბოლოო თანხა.
4. showInfo()
- გამოიტანოს ნომრის სრული ინფორმაცია.
შექმენით კლასი LuxuryRoom, რომელიც მემკვიდრეობით მიიღებს HotelRoom კლასს.

დამატებითი Properties:
- hasJacuzzi
- hasBalcony
- #serviceFee — საწყისი მნიშვნელობა 50.
Getter / Setter:
- Getter და Setter serviceFee.
- მომსახურების საფასური არ უნდა იყოს უარყოფითი.
დამატებითი Methods:

1. addLuxuryService(serviceName, price)
- მიიღოს მომსახურების სახელი და ფასი.
- დაამატოს მომსახურების ღირებულება.
2. calculateTotalPrice(nights)
- დაითვალოს ღამეების ღირებულება.
- გაითვალისწინოს მომსახურების საფასური.
- გამოიყენოს ფასდაკლების წესები.
3. showLuxuryInfo()
- გამოიტანოს სრული ინფორმაცია ნომრისა და დამატებითი მომსახურებების შესახებ.
შესამოწმებელი მოქმედებები:

შექმენით 3 ჩვეულებრივი ნომერი და 2 Luxury ნომერი. შეამოწმეთ დაჯავშნა, ჯავშნის გაუქმება, ფასდაკლება, დამატებითი მომსახურებების დამატება და საბოლოო თანხის გამოთვლა.*/ 

// class HotelRoom{
//     #pricePerNight = 0
//     #isBooked = false
//     constructor(roomNumber,roomType,floor){
//         this.roomNumber = roomNumber
//         this.roomType = roomType
//         this.floor = floor
//     }

//     get pricePerNight(){
//         return this.#pricePerNight
//     }

//     set pricePerNight(newprice){
//         if(newprice > 0){
//             this.#pricePerNight = newprice
//         }
//     }

//     get isBooked(){
//         return this.#isBooked
//     }

//     set isBooked(value){
//         if(typeof value == "boolean"){
//             this.#isBooked = value
//         }
//     }

//     bookRoom(nights){
//         if(nights > 0){
//             if(this.#isBooked == false){
//                 console.log("დაჯავშნა არ შესრულდა")
//             }else{
//                 this.#isBooked == false
//                 console.log("დაჯავშნა წარმატებით შესრულდა")
//             }
//         }

//         let costs = this.#pricePerNight * nights

//         console.log(costs)
//     }


//     cancelBooking(){
//         if(this.#isBooked == true){
//             console.log("ეს ნომერი დაჯავშნილი არ არის")
//         }else{
//             console.log("თქვენი ჯავშანი გაუქმებულია")
//         }
//     }

//     calculateDiscount(nights){
//         if(nights >= 5 && nights < 10){
//             costs -= (costs / 100) * 10
//         }else if(nights >= 10){
//             costs -= (costs / 100) * 20
//         }

//         console.log(costs)
//     }


//     showInfo(){
//         console.log(this.roomNumber,this.roomType,this.floor,this.#pricePerNight,this.#isBooked)
//     }
// }


// class LuxuryRoom extends HotelRoom{
//     #serviceFee = 50
//     constructor(roomNumber,roomType,floor,hasJacuzzi,hasBalcony){
//         super(roomNumber,roomType,floor)
//         this.hasJacuzzi = hasJacuzzi
//         this.hasBalcony = hasBalcony
//     }

//     get serviceFee(){
//         return this.#serviceFee
//     }

//     set serviceFee(value){
//         if(value > 0){
//             this.#serviceFee = value
//         }
//     }

//     addLuxuryService(serviceName, price){
//         this.#serviceFee += price
//         return serviceName + " " + this.#serviceFee
//     }



//     calculateTotalPrice(nights){
//         return costs
//     }


//     showLuxuryInfo(){
//         console.log(this.roomNumber,this.roomType,this.floor,this.hasJacuzzi,this.hasBalcony)
//     }
// }

// let normal1 = new HotelRoom(7,"Double",1)
// let normal2 = new HotelRoom(20,"twin",2)
// let normal3 = new HotelRoom(50,"Deluxe",5)

// normal1.pricePerNight = 30
// console.log(normal1.pricePerNight)

// normal2.pricePerNight = 50
// console.log(normal2.pricePerNight)

// normal3.pricePerNight = 20
// console.log(normal3.pricePerNight)

// normal1.isBooked = true
// console.log(normal1.isBooked)

// normal2.isBooked = false
// console.log(normal2.isBooked)

// normal3.isBooked = true
// console.log(normal3.isBooked)

// normal1.bookRoom(30)
// normal2.bookRoom(10)
// normal3.bookRoom(20)

// let luxury1 = new LuxuryRoom(501, "Presidential Suite", 5, true, true)
// let luxury2 = new LuxuryRoom(502, "Deluxe Suite", 6, true, true)

// luxury1.calculateDiscount(10)
// luxury2.calculateDiscount(15)



