import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect("mongodb+srv://carsanab_db_user:coder123@cluster0.2cwbfc4.mongodb.net/ecommerce?retryWrites=true&w=majority&appName=Cluster0");
        console.log("MongoDB conectado");
    } catch (error) {
        console.log(error);
    }
};