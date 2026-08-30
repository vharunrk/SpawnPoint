import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import authRoutes from './routes/authRoutes.js'
import userRoutes from './routes/userRoutes.js'
import resumeRoutes from './routes/resumeRoutes.js'
import jobRoutes from './routes/jobRoutes.js'

const app = express()

app.use(
    cors({
        origin: 'http://localhost:5173',
        credentials: true,
    }),
)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

app.use('/api/auth', authRoutes)
app.use('/api/user', userRoutes)
app.use('/api/resumes', resumeRoutes)
app.use('/api/jobs', jobRoutes)

app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'SpawnPoint API is running.',
    })
})

export default app