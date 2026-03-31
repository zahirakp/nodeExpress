const express = require("express")

let users = [
    { id: 1, name: "zayy", age: 19 },
    { id: 2, name: "sapu", age: 29 },
    { id: 3, name: "shna", age: 30 },
    { id: 4, name: "hiba", age: 15 },
    { id: 5, name: "sana", age: 18 }
]

//get

exports.GetAllusers = () => users
exports.GetOneUser = (id) => {
    return users.find(u => u.id == id)
}

//post

exports.PostUser = ( name, age) => {
    const NewUser = {
        id: users.length + 1,
        name: name,
        age: age
    }
    users.push(NewUser) 
    return NewUser
}

//put

exports.UpdateUser=(id,body)=>{
    const UpUser=users.find(u=>u.id == id)
    if (!UpUser) return null;
    UpUser.name=body.name
    UpUser.age=body.age
    return UpUser
}

//delete
exports.deleteUser = (id) => {
    users = users.filter(user => user.id != id)
}

