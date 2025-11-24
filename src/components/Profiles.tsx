import { Plus, Wallet } from 'lucide-react'
import MenuButton from './ui/MenuButton'
import ToggleMenuButton from './ui/ToggleMenuButton'
import { useProfiles } from '../hooks/useProfiles'
import { useEffect, useState } from 'react'
import { getProfiles } from '../lib/storage'
import DialogAddProfile from './dialogs/DialogAddProfile'

const Profiles = () => {
    const { profiles, setProfiles, currentProfileId, setCurrentProfileId } =
        useProfiles()

    const [dialogAddOpen, setDialogAddOpen] = useState(false)

    const handleClick = (id: string) => {
        setCurrentProfileId(id)
    }

    useEffect(() => {
        const fetchProfiles = async () => {
            setProfiles(await getProfiles())
        }

        fetchProfiles()
    }, [setProfiles])

    return (
        <div className="flex flex-col gap-1">
            <p className="text-xs font-medium text-main-white/80 ml-1">
                Profils
            </p>
            {profiles === undefined ? (
                <p>test</p>
            ) : (
                profiles.map((profile) => (
                    <ToggleMenuButton
                        key={profile.id}
                        startIcon={<Wallet size={18} />}
                        selected={currentProfileId === profile.id}
                        onClick={() => handleClick(profile.id)}
                    >
                        {profile.name}
                    </ToggleMenuButton>
                ))
            )}
            <MenuButton
                startIcon={<Plus size={18} />}
                onClick={() => setDialogAddOpen(true)}
            >
                Nouveau profil
            </MenuButton>

            <DialogAddProfile
                open={dialogAddOpen}
                onClose={() => setDialogAddOpen(false)}
            />
        </div>
    )
}

export default Profiles
