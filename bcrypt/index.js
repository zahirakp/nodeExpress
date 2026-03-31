const express=require("express")
const bcrypt=require("bcrypt")
const app=express()

const password = "12345";

async function HashingPassword() {

const hashedPass = await bcrypt.hash(password, 10)

console.log(`Password :${password}`);

console.log(`hashedd pass :${hashedPass}`);
    
}
HashingPassword()


//2.comparePass   Login => if --> password(1234) match(loggin) or (incorrect)


async function DecodePass() {
    const match=await bcrypt.compare(password,"$2b$10$6Y1RCdf0X13KZl5pdvJ2/uVdiMPpcrNU9fqEUMCizbcuThwrn1ewm")
    if (match){
        console.log("Loggin Successfully");
        
    }else{
        console.log("Incorrect password");
        
    }
}
DecodePass()





app.listen(3000,()=>{
    console.log("server running http://localhost:3000");
    
})

