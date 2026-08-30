import mongoose from 'mongoose'

const resumeSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },

        title: {
            type: String,
            required: true,
            trim: true,
        },

        personalInfo: {
            fullName: {
                type: String,
                default: '',
            },
            professionalTitle: {
                type: String,
                default: '',
            },
            email: {
                type: String,
                default: '',
            },
            phone: {
                type: String,
                default: '',
            },
            location: {
                type: String,
                default: '',
            },
            website: {
                type: String,
                default: '',
            },
            linkedin: {
                type: String,
                default: '',
            },
            github: {
                type: String,
                default: '',
            },
        },

        summary: {
            type: String,
            default: '',
        },

        experience: {
            type: Array,
            default: [],
        },

        education: {
            type: Array,
            default: [],
        },

        skills: {
            technical: {
                type: [String],
                default: [],
            },
            soft: {
                type: [String],
                default: [],
            },
        },

        languages: {
            type: [String],
            default: [],
        },

        projects: {
            type: Array,
            default: [],
        },

        certifications: {
            type: Array,
            default: [],
        },
    },
    {
        timestamps: true,
    },
)

export default mongoose.model('Resume', resumeSchema)