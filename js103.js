//maps object realistic example

const person = new Map([["firstName","arish"],["age",7]])   //ese bhi key value pair add kr skte h
console.log(person)

//realLife example of map object

const student = {
    id:1,
    firstName:"arish"
}

const extraInfo = new Map()
extraInfo.set(student,{lastName:"umar",age:19,gender:"male"})
// console.log(extraInfo)
console.log(student.id)
console.log(extraInfo.get(student).lastName)