import Resume from '../models/Resume.js'

export async function createResume(req, res) {
  try {
    const resume = await Resume.create({
      user: req.user.id,
      ...req.body,
    })

    return res.status(201).json({
      success: true,
      message: 'Resume created successfully.',
      resume,
    })
  } catch (error) {
    console.error(error)

    return res.status(500).json({
      success: false,
      message: 'Internal server error.',
    })
  }
}

export async function getResumes(req, res) {
  try {
    const resumes = await Resume.find({
      user: req.user.id,
    }).sort({
      updatedAt: -1,
    })

    return res.json({
      success: true,
      resumes,
    })
  } catch (error) {
    console.error(error)

    return res.status(500).json({
      success: false,
      message: 'Internal server error.',
    })
  }
}

export async function getResume(req, res) {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      user: req.user.id,
    })

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found.',
      })
    }

    return res.json({
      success: true,
      resume,
    })
  } catch (error) {
    console.error(error)

    return res.status(500).json({
      success: false,
      message: 'Internal server error.',
    })
  }
}

export async function updateResume(req, res) {
  try {
    const resume = await Resume.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      req.body,
      {
        new: true,
      },
    )

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found.',
      })
    }

    return res.json({
      success: true,
      message: 'Resume updated successfully.',
      resume,
    })
  } catch (error) {
    console.error(error)

    return res.status(500).json({
      success: false,
      message: 'Internal server error.',
    })
  }
}

export async function deleteResume(req, res) {
  try {
    const resume = await Resume.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    })

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found.',
      })
    }

    return res.json({
      success: true,
      message: 'Resume deleted successfully.',
    })
  } catch (error) {
    console.error(error)

    return res.status(500).json({
      success: false,
      message: 'Internal server error.',
    })
  }
}