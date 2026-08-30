import User from '../models/User.js'

export async function getProfile(req, res) {
    try {
        const user = await User.findById(req.user.id).select('-password')

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found.',
            })
        }

        return res.status(200).json({
            success: true,
            user,
        })
    } catch (error) {
        console.error(error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error.',
        })
    }
}