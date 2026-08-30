import Job from '../models/Job.js'

export async function createJob(req, res) {
    try {
        const job = await Job.create({
            user: req.user.id,
            ...req.body,
        })

        return res.status(201).json({
            success: true,
            message: 'Job created successfully.',
            job,
        })
    } catch (error) {
        console.error(error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error.',
        })
    }
}

export async function importJob(req, res) {
    try {
        const {
            company,
            position,
            location,
            jobUrl,
            source,
            externalId,
            salary,
            jobDescription,
            appliedDate,
            notes,
            priority,
            workMode,
        } = req.body

        if (!company?.trim() || !position?.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Company and position are required.',
            })
        }

        const normalizedSource =
            source?.trim().toLowerCase() || 'extension'

        const normalizedExternalId =
            externalId?.trim() || ''

        const normalizedJobUrl =
            jobUrl?.trim() || ''

        // Primary duplicate check: source + external ID
        if (normalizedExternalId) {
            const existingJob = await Job.findOne({
                user: req.user.id,
                source: normalizedSource,
                externalId: normalizedExternalId,
            })

            if (existingJob) {
                return res.status(200).json({
                    success: true,
                    message: 'Job already exists.',
                    duplicate: true,
                    job: existingJob,
                })
            }
        }

        // Fallback duplicate check: exact job URL
        if (normalizedJobUrl) {
            const existingJob = await Job.findOne({
                user: req.user.id,
                jobUrl: normalizedJobUrl,
            })

            if (existingJob) {
                return res.status(200).json({
                    success: true,
                    message: 'Job already exists.',
                    duplicate: true,
                    job: existingJob,
                })
            }
        }

        const job = await Job.create({
            user: req.user.id,

            company: company.trim(),
            position: position.trim(),

            location: location || '',
            jobUrl: normalizedJobUrl,

            source: normalizedSource,
            externalId: normalizedExternalId,

            salary: salary || '',
            jobDescription: jobDescription || '',

            status: 'saved',

            priority: priority || 'Medium',
            workMode: workMode || 'Not specified',

            appliedDate: appliedDate || null,
            notes: notes || '',

            timeline: [
                `Imported from ${normalizedSource}`,
            ],

            interviewDates: [],
            recruiter: '',
            contactName: '',
            contactEmail: '',
            attachments: [],
        })

        return res.status(201).json({
            success: true,
            message: 'Job imported successfully.',
            duplicate: false,
            job,
        })
    } catch (error) {
        console.error('Failed to import job:', error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error.',
        })
    }
}

export async function getJobs(req, res) {
    try {
        const jobs = await Job.find({
            user: req.user.id,
        }).sort({
            updatedAt: -1,
        })

        return res.json({
            success: true,
            jobs,
        })
    } catch (error) {
        console.error(error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error.',
        })
    }
}

export async function getJob(req, res) {
    try {
        const job = await Job.findOne({
            _id: req.params.id,
            user: req.user.id,
        })

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found.',
            })
        }

        return res.json({
            success: true,
            job,
        })
    } catch (error) {
        console.error(error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error.',
        })
    }
}

export async function updateJob(req, res) {
    try {
        const job = await Job.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id,
            },
            req.body,
            {
                new: true,
            },
        )

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found.',
            })
        }

        return res.json({
            success: true,
            message: 'Job updated successfully.',
            job,
        })
    } catch (error) {
        console.error(error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error.',
        })
    }
}

export async function deleteJob(req, res) {
    try {
        const job = await Job.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id,
        })

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found.',
            })
        }

        return res.json({
            success: true,
            message: 'Job deleted successfully.',
        })
    } catch (error) {
        console.error(error)

        return res.status(500).json({
            success: false,
            message: 'Job deleted successfully.',
        })
    }
}