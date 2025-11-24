import { useEffect, useState } from 'react'
import { type Profile } from '../types/profile'
import {
    getActiveProfileId,
    getProfiles,
    setActiveProfileId,
} from '../lib/storage'
import { ProfilesContext } from './profilesContext'

type ProfilesProviderProps = {
    children: React.ReactNode
}

export const ProfilesProvider = ({ children }: ProfilesProviderProps) => {
    const [profiles, setProfiles] = useState<Profile[]>([])
    const [currentProfileId, setCurrentProfileIdState] = useState<
        string | null
    >(null)

    useEffect(() => {
        const fetchProfiles = async () => {
            const data = await getProfiles()
            setProfiles(data)
        }

        fetchProfiles()
    }, [])

    useEffect(() => {
        const storedId = getActiveProfileId()
        if (storedId) {
            setCurrentProfileIdState(storedId)
        } else if (profiles.length > 0) {
            setCurrentProfileIdState(profiles[0].id)
        }
    }, [profiles])

    const setCurrentProfileId = (id: string) => {
        setCurrentProfileIdState(id)
        setActiveProfileId(id)
    }

    return (
        <ProfilesContext.Provider
            value={{
                profiles,
                setProfiles,
                currentProfile: profiles.find((p) => p.id === currentProfileId),
                currentProfileId,
                setCurrentProfileId,
            }}
        >
            {children}
        </ProfilesContext.Provider>
    )
}
