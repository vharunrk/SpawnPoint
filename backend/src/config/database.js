import mongoose from 'mongoose'

async function connectDatabase() {
    try {
        await mongoose.connect(process.env.MONGODB_URI)

        console.log('✅ Connected to MongoDB')
    } catch (error) {
        console.error('❌ MongoDB connection failed')
        console.error(error.message)
        process.exit(1)
    }
}

export default connectDatabase