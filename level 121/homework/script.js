/* codewars 1

https://www.codewars.com/kata/54ff3102c1bad923760001f3/train/javascript

function getCount(str) {
    let count = 0
    for(let i of str){
        if("aeiou".includes(i.toLowerCase())){
            count++
        }
    }
    return count
}*/ 

/*codewars 2

https://www.codewars.com/kata/52fba66badcd10859f00097e/train/javascript

function disemvowel(str) {
    let vowel = "aeiouAEIOU"
    let result = ""
    for(let i of str)
        if(!vowel.includes(i)){
            result += i
        }
    return result
}
*/ 


/*codewars 3

https://www.codewars.com/kata/546e2562b03326a88e000020/train/javascript

function squareDigits(num){
    let num1 = ""

    for(let i of String(num)){
        num1 += String(Number(i) * Number(i))
    }

    return Number(num1)
}*/ 


/*codewars 4

https://www.codewars.com/kata/53dbd5315a3c69eed20002dd/train/javascript

function filter_list(l) {
    return l.filter(item => typeof item == "number")
}
*/

/*codewars 5

https://www.codewars.com/kata/55f8a9c06c018a0d6e000132/train/javascript

function validatePIN (pin) {
    if(pin.length !== 4 && pin.length !== 6){
        return false
    }

    for(let i = 0; i < pin.length;i++){
        if(pin[i] < "0" || pin[i] > "9"){
            return false
        }
    }

    return true
}
*/ 

