//maps object prctice

const student1 = {
    id:1,
    firstName:"arish"
}
const student2 = {
    id:1,
    firstName:"minsa"
}

const extraInfo = new Map()
extraInfo.set(student1,{lastName:"umar",age:19,gender:"male"})
extraInfo.set(student2,{lastName:"khan",age:4,gender:"female"})
// console.log(extraInfo)
console.log(student1.id)
console.log(extraInfo.get(student1).lastName)
console.log(extraInfo.get(student2).lastName)