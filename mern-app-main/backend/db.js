import mongoose from 'mongoose';
async function dbConnect() {
    try {
        const db = await mongoose.connect(process.env.MONGO_URI)
        console.log('Database connected')
    } catch (error) {
        console.log('The database connection failed')
        process.exit(1)
    }
}
export  {dbConnect};
