/*HTML-ში შექმენით 7 p თეგი, რომლებშიც ეწერება სხვადასხვა პროდუქტის ფასი.

მაგალითად: 25, 120, 45, 300, 80, 15, 200.

JavaScript-ში:
1. წამოიღეთ ყველა p თეგი getElementsByTagName()-ით.
2. გადააქციეთ Array-დ Array.from()-ის გამოყენებით.
3. გამოიყენეთ forEach() და შეამოწმეთ თითოეული ფასი:
    - თუ ფასი 100 ლარზე მეტია, ფონის ფერი გახადეთ ნარინჯისფერი.
    - თუ ფასი 100 ლარზე ნაკლებია, ფონის ფერი გახადეთ ღია მწვანე.
    - თუ ფასი 200 ლარზე მეტია, ტექსტის ფერი გახადეთ წითელი.
4. ყველა ელემენტს გაუწერეთ padding: 10px.
5. თუ ფასი 50 ლარზე ნაკლებია, ტექსტი გახადეთ სქელი (fontWeight).*/ 

let p = document.getElementsByTagName("p")

let realList = Array.from(p)

realList.forEach(i=>{
    if(i.textContent > 200){
        i.style.color = "red"
    }else if(i.textContent > 100){
        i.style.backgroundColor = "orange"
    }else{
        i.style.backgroundColor = "green"
    }

    i.style.padding = "10px"

    if(i.textContent < 50){
        i.style.fontWeight = "bald"
    }
})
