import mongoose from "mongoose";
 const connectDb=()=>{
try {
  mongoose.connect(
  "mongodb+srv://SoniaSharma:r5LuCiLYhHSS7hUb@college.vie4xid.mongodb.net/?retryWrites=true&w=majority&appName=College");
    console.log("connection Done");

} catch (error) {
    console.log("Error in connection");
}
};
export default connectDb