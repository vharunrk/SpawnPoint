import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { routes } from '../../utils/routes.js'

function ProtectedRoute() {
    const { user, isAuthenticated, loading } = useAuth()

    console.log('PROTECTED ROUTE:', {
        user,
        isAuthenticated,
        loading,
    })

    if (loading) {
        return <div>Loading authentication...</div>
    }

    if (!isAuthenticated) {
        console.log('NOT AUTHENTICATED - REDIRECTING')
        return <Navigate to={routes.login} replace />
    }

    console.log('AUTHENTICATED - ALLOWING ROUTE')

    return <Outlet />
}

export default ProtectedRoute