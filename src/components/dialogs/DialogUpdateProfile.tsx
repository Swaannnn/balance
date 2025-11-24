import { useEffect, useState } from 'react'
import { useProfiles } from '../../hooks/useProfiles'
import type { Profile } from '../../types/profile'
import { updateProfile } from '../../lib/storage'
import Dialog from '../ui/Dialog'
import TextField from '../ui/TextField'

type DialogUpdateProfileProps = {
    open: boolean
    onClose: () => void
}

const DialogUpdateProfile = ({ open, onClose }: DialogUpdateProfileProps) => {
    const { currentProfile, setProfiles, setCurrentProfileId } = useProfiles()

    const [name, setName] = useState<string>('')

    useEffect(() => {
        if (currentProfile) {
            setName(currentProfile.name)
        }
    }, [currentProfile])

    if (!currentProfile) return

    const handleUpdate = () => {
        const currentProfileId = currentProfile.id

        const updatedProfile: Profile = {
            id: currentProfileId,
            name,
            createdAt: new Date().toISOString(),
        }
        updateProfile(currentProfileId, updatedProfile)

        setProfiles((prev) => [
            ...prev.filter((p) => p.id !== currentProfileId),
            updatedProfile,
        ])
        setCurrentProfileId(updatedProfile.id)

        setName('')
        onClose()
    }

    return (
        <Dialog
            open={open}
            onClose={onClose}
            title="Modifier le profil"
            // subtitle="Modifier le nom de ce profil."
            validButton="Modifier"
            onValidButtonClick={handleUpdate}
            cancelButton="Annuler"
        >
            <p>Nom du profil</p>
            <TextField
                placeholder="Budget Septembre"
                value={name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setName(e.target.value)
                }
            />
        </Dialog>
    )
}

export default DialogUpdateProfile
