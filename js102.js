//maps object
//it is an iterable
//order is guaranteed
//store key value pair(like object)
//duplicate keys are not allowed like objects

//diffn bw objects and maps
//object me key sirf string me hogi ya symbol me
//maps me key koi si bhi trh ki ho skti h array,string,number

//object literal
//key always in:- string(99.9%) , symbol(0.1%)

const person = {
    firstName: "arish",
    age:19,
    1:"one"
}
// console.log(person.firstName)
// console.log(person.age)
// console.log(person[1])
for(let key in person)
{
    // console.log(key)
    console.log(typeof key)
}


//key value pair

const human = new Map()
human.set("firstName","arish")
human.set("age",7)
human.set(1,"one")

human.set([1,2,3],"onetwothree")        //array or object bhi bna skte h isme
human.set({1:"one"},"onetwothree")

console.log(human)
console.log(human.get("firstName"))         // map me agr koi si value cahiye hogi to ese lenge


for(let [key,value] of human){
    console.log(typeof key)
    // console.log(key)       isme ki k sth vlue bhi ayegi
    console.log(key,value)
}