import express from 'express'
import authMiddleware from '../middleware/authMiddleware.js'

import {
  createResume,
  getResumes,
  getResume,
  updateResume,
  deleteResume,
} from '../controllers/resumeController.js'

const router = express.Router()

router.use(authMiddleware)

router.post('/', createResume)
router.get('/', getResumes)
router.get('/:id', getResume)
router.put('/:id', updateResume)
router.delete('/:id', deleteResume)

export default router