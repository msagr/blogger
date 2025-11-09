import mongoose from 'mongoose'

const connectDB = async () => {
    try {
        mongoose.connect(process.env.MONGO_URI as string)
        console.log("Connected to mongoDB")
    } catch (err) {
        console.log(`Err connecting to mongoDB: ${err}`)
    }
}

export default connectDB