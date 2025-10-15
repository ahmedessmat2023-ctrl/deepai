import { useState, useEffect } from 'react'

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check authentication status
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      // Add your auth check logic here
      setIsAuthenticated(true)
      setIsLoading(false)
    } catch (error) {
      setIsAuthenticated(false)
      setIsLoading(false)
    }
  }

  return { isAuthenticated, isLoading }
}
