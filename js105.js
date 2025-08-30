//clone using object assign 

const object1 = 
{
    key1:"value1",
    key2:"value2",

}

// const object2 = {...object1}   //ab same value nhi rehgi dono object me

const object2 = Object.assign({},object1)
object1.key3 = "value3"


console.log(object1)
console.log(object2)

//spread opeartor ka use krke ho jti h cloning lekin kuch log is trh se likhte h
//yeh purana tarike h cloning ka object ki js me