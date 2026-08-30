import express from 'express'
import {
    createJob,
    importJob,
    getJobs,
    getJob,
    updateJob,
    deleteJob,
} from '../controllers/jobController.js'
import authMiddleware from '../middleware/authMiddleware.js'

const router = express.Router()

router.use(authMiddleware)

router.post('/', createJob)
router.post('/import', importJob)

router.get('/', getJobs)
router.get('/:id', getJob)

router.put('/:id', updateJob)
router.delete('/:id', deleteJob)

export default router