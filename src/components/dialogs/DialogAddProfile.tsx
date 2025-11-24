import { useState } from 'react'
import { useProfiles } from '../../hooks/useProfiles'
import type { Profile } from '../../types/profile'
import { addProfile } from '../../lib/storage'
import Dialog from '../ui/Dialog'
import TextField from '../ui/TextField'

type DialogAddProfileProps = {
    open: boolean
    onClose: () => void
}

const DialogAddProfile = ({ open, onClose }: DialogAddProfileProps) => {
    const { setProfiles, setCurrentProfileId } = useProfiles()

    const [name, setName] = useState<string>('')

    const handleCreate = () => {
        const newProfile: Profile = {
            id: self.crypto.randomUUID(),
            name,
            createdAt: new Date().toISOString(),
        }
        addProfile(newProfile)

        setProfiles((prev) => [...prev, newProfile])
        setCurrentProfileId(newProfile.id)

        setName('')
        onClose()
    }

    return (
        <Dialog
            open={open}
            onClose={onClose}
            title="Nouveau profil"
            subtitle="Créez un nouveau profil pour gérer vos finances."
            validButton="Créer"
            onValidButtonClick={handleCreate}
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

export default DialogAddProfile
