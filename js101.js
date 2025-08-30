//sets

const myArray = [1,2,3,3,5,6,5,6]
const uniqueElements = new Set(myArray)
let length = 0
for(let element of uniqueElements)
{
    length++
}
console.log(length)