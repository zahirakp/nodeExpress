const express=require("express")
const router=express.Router()

const UserCntroller=require("../controlls/userController")
router.get("/",UserCntroller.GetUsers) 
router.get("/:id",UserCntroller.GetUser)
router.post("/",UserCntroller.PostnewUser)
router.put("/:id",UserCntroller.PutUser)
router.delete("/:id",UserCntroller.deleteUser)

module.exports=router


