import { useProfiles } from '../../hooks/useProfiles'
import Dialog from '../ui/Dialog'
import { deleteProfile } from '../../lib/storage'

type DialogDeleteProfileProps = {
    open: boolean
    onClose: () => void
}

const DialogDeleteProfile = ({ open, onClose }: DialogDeleteProfileProps) => {
    const { currentProfile, setProfiles, setCurrentProfileId } = useProfiles()

    if (!currentProfile) return

    const handleDelete = () => {
        const currentProfileId = currentProfile.id
        deleteProfile(currentProfileId)
        setProfiles((prev) => {
            const updated = prev.filter((p) => p.id !== currentProfileId)
            if (updated.length > 0) {
                setCurrentProfileId(updated[0].id)
            } else {
                setCurrentProfileId('')
            }
            return updated
        })
        onClose()
    }

    return (
        <Dialog
            open={open}
            onClose={onClose}
            title="Supprimer ce profil"
            subtitle={`Voulez-vous vraiment supprimer le profil "${currentProfile.name}" ?`}
            validButton="Supprimer"
            onValidButtonClick={handleDelete}
            cancelButton="Annuler"
        />
    )
}

export default DialogDeleteProfile
