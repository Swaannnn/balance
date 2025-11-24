import Dialog from '../ui/Dialog'

type DialogImportProfileProps = {
    open: boolean
    onClose: () => void
}

const DialogImportProfile = ({ open, onClose }: DialogImportProfileProps) => {
    const handleImport = () => {
        // todo
        onClose()
    }

    return (
        <Dialog
            open={open}
            onClose={onClose}
            title="Importer un profil"
            subtitle="Sélectionnez un fichier à importer"
            validButton="Importer"
            onValidButtonClick={handleImport}
            cancelButton="Annuler"
        >
            <p className="text-main-black">TODO</p>
        </Dialog>
    )
}

export default DialogImportProfile
