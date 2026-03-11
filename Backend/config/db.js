import mongoose from "mongoose";


 export const connectDB = async ()=> {
    await mongoose.connect('mongodb+srv://mernproject:u18ak21s0069@cluster0.k5rirue.mongodb.net/food-del').then(()=>console.log("DB connected"));
}