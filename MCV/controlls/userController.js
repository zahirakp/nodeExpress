const express=require("express")

const userModel=require("../models/userModel")

//get

function GetUsers(req,res){
     res.json(userModel.GetAllusers())
}

function GetUser(req,res){
    let user=userModel.GetOneUser(req.params.id)
    if(!user){
        res.send("user not found")
    }else{
           res.json(user)
    }
}

//post

function PostnewUser(req,res){

    let NewUser=userModel.PostUser(req.body.name,req.body.age)
    res.json(NewUser)

}

//put

function PutUser(req,res){

   const updatedUser=userModel.UpdateUser(req.params.id,req.body)

   if(!updatedUser){
    res.send("user not found")
   }else{
    res.json(updatedUser)
   }
}

// Delete


function deleteUser(req, res) {
    userModel.deleteUser(req.params.id)
    res.send("user deleted")
}



module.exports={GetUser,GetUsers,PostnewUser,PutUser,deleteUser}


