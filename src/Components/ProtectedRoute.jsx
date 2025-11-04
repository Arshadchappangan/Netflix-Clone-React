import React from 'react'
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from './Firebase/Firebase'
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const [user, loading] = useAuthState(auth)
    if (!user) return <Navigate to='/login' replace />
    return children
}

export default ProtectedRoute
