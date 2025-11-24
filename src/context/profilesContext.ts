import { createContext } from 'react'
import type { Profile } from '../types/profile'

interface ProfilesContextType {
    profiles: Profile[]
    setProfiles: React.Dispatch<React.SetStateAction<Profile[]>>
    currentProfile: Profile | undefined
    currentProfileId: string | null
    setCurrentProfileId: (id: string) => void
    // setCurrentProfileId: React.Dispatch<React.SetStateAction<string | null>>
}

export const ProfilesContext = createContext<ProfilesContextType | undefined>(
    undefined
)
