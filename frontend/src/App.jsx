import { Route, Routes } from 'react-router-dom'
import AppLayout from './layouts/AppLayout.jsx'
import AuthLayout from './layouts/AuthLayout.jsx'
import Landing from './pages/Landing.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ResumeBuilder from './pages/ResumeBuilder.jsx'
import ResumePreview from './pages/ResumePreview.jsx'
import CoverLetterStudio from './pages/CoverLetterStudio.jsx'
import AiAssistant from './pages/AiAssistant.jsx'
import JobTracker from './pages/JobTracker.jsx'
import Settings from './pages/Settings.jsx'
import NotFound from './pages/NotFound.jsx'
import ATSAnalyzer from './pages/ATSAnalyzer.jsx'
import ProtectedRoute from './components/common/ProtectedRoute.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/resume-builder" element={<ResumeBuilder />} />
          <Route path="/resume-preview" element={<ResumePreview />} />
          <Route path="/cover-letter-studio" element={<CoverLetterStudio />} />
          <Route path="/ai-assistant" element={<AiAssistant />} />
          <Route path="/job-tracker" element={<JobTracker />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/ats-analyzer" element={<ATSAnalyzer />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App