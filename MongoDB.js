import mongoose from "mongoose";

const MongoDB = async () => {
    try {
        const connectionStream = await mongoose.connect('mongodb+srv://popovaviiktoriia_db_user:fW5oHdkyWotySRs1@cluster0.mjiywxx.mongodb.net/')
        console.log(`MongoDB connected: ${connectionStream.connection.host}`)
    } catch (error) {
        console.error(error)
        process.exit(1)
    }

}
export default MongoDB;

