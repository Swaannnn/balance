import { useContext } from 'react'
import { ProfilesContext } from '../context/profilesContext'

export const useProfiles = () => {
    const context = useContext(ProfilesContext)
    if (!context) {
        throw new Error('useProfiles must be used within ProfilesProvider')
    }
    return context
}
