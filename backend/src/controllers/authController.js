import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export async function register(req, res) {
    try {
        const { fullName, email, password } = req.body

        if (!fullName || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required.',
            })
        }

        const existingUser = await User.findOne({ email })

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'Email already exists.',
            })
        }

        const hashedPassword = await bcrypt.hash(password, 12)

        const user = await User.create({
            fullName,
            email,
            password: hashedPassword,
        })

        return res.status(201).json({
            success: true,
            message: 'Account created successfully.',
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
            },
        })
    } catch (error) {
        console.error(error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error.',
        })
    }
}

export async function login(req, res) {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required.',
            })
        }

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.',
            })
        }

        const passwordMatches = await bcrypt.compare(password, user.password)

        if (!passwordMatches) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.',
            })
        }

        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES,
            },
        )

        return res.status(200).json({
            success: true,
            message: 'Login successful.',
            token,
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
            },
        })
    } catch (error) {
        console.error(error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error.',
        })
    }
}
export async function logout(req, res) {
    return res.status(200).json({
        success: true,
        message: 'Logged out successfully.',
    })
}