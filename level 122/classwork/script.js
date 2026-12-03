/*- შექმენი Car კლასი.
- constructor-ში მიიღე 4 პარამეტრი: brand, model, year, color.
- თითოეული პარამეტრი შეინახე ობიექტის შესაბამის თვისებაში.

კლასში დაამატე შემდეგი მეთოდები:
- getInfo() — დააბრუნოს მანქანის სრული ინფორმაცია ერთი წინადადების სახით.
- changeColor(newColor) — შეცვალოს მანქანის ფერი.
- getAge() — დააბრუნოს მანქანის ასაკი (მიმდინარე წლიდან გამომდინარე).
- startEngine() — გამოიტანოს კონსოლში შეტყობინება, რომ მანქანის ძრავა ჩაირთო.

ამ შექმნილ მანქანის ობიექტზე:
1. გამოიძახე getInfo() და გამოიტანე შედეგი.
2. შეცვალე მანქანის ფერი changeColor() მეთოდით.
3. ცვლილების შემდეგ კვლავ გამოიძახე getInfo().
4. გამოიძახე getAge() და გამოიტანე მანქანის ასაკი.
5. გამოიძახე startEngine().*/ 

class Car{
    constructor(brand, model, year, color){
        this.brand = brand
        this.model = model
        this.year = year
        this.color = color
    }

    getInfo(){
        return this.brand + this.model + this.year + this.color
    }

    changeColor(newColor){
        return this.color = newColor
    }

    getAge(number1){
        return number1 - this.year
    }

    startEngine(){
        return "car engine is started"
    }
}

let Car1 = new Car("BMW","M4",2022,"black")

let Car2 = new Car("PORSCHE","911",2020,"white")

console.log(Car1.getInfo())
console.log(Car2.getInfo())

console.log(Car1.changeColor("blue"))
console.log(Car2.changeColor("green"))

console.log(Car1.getInfo())
console.log(Car2.getInfo())

console.log(Car1.getAge(2026))
console.log(Car2.getAge(2026))







