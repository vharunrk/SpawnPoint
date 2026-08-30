import mongoose from 'mongoose'

const jobSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },

        company: {
            type: String,
            required: true,
            trim: true,
        },

        position: {
            type: String,
            required: true,
            trim: true,
        },

        location: {
            type: String,
            default: '',
            trim: true,
        },

        jobUrl: {
            type: String,
            default: '',
            trim: true,
        },

        source: {
            type: String,
            enum: [
                'linkedin',
                'indeed',
                'naukri',
                'glassdoor',
                'internshala',
                'extension',
                'email',
                'manual',
                'other',
            ],
            default: 'manual',
        },

        externalId: {
            type: String,
            default: '',
            trim: true,
        },

        salary: {
            type: String,
            default: '',
            trim: true,
        },

        jobDescription: {
            type: String,
            default: '',
        },

        status: {
            type: String,
            enum: [
                'saved',
                'applied',
                'interview',
                'offer',
                'rejected',
            ],
            default: 'saved',
        },

        priority: {
            type: String,
            enum: [
                'High',
                'Medium',
                'Low',
            ],
            default: 'Medium',
        },

        workMode: {
            type: String,
            enum: [
                'Remote',
                'Hybrid',
                'Onsite',
                'Not specified',
            ],
            default: 'Not specified',
        },

        appliedDate: {
            type: Date,
            default: null,
        },

        notes: {
            type: String,
            default: '',
        },

        contactName: {
            type: String,
            default: '',
            trim: true,
        },

        contactEmail: {
            type: String,
            default: '',
            trim: true,
        },

        timeline: {
            type: [String],
            default: [],
        },

        interviewDates: {
            type: [String],
            default: [],
        },

        recruiter: {
            type: String,
            default: '',
            trim: true,
        },

        attachments: {
            type: [String],
            default: [],
        },
    },
    {
        timestamps: true,
    },
)

jobSchema.index(
    {
        user: 1,
        source: 1,
        externalId: 1,
    },
)

export default mongoose.model('Job', jobSchema)