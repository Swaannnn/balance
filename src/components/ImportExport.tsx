import { Download, Upload } from 'lucide-react'
import MenuButton from './ui/MenuButton'
import { useState } from 'react'
import DialogImportProfile from './dialogs/DialogImportProfile'

const ImportExport = () => {
    const [dialogImportOpen, setDialogImportOpen] = useState(false)
    return (
        <div className="text-main-white">
            <MenuButton
                startIcon={<Download size={18} />}
                onClick={() => setDialogImportOpen(true)}
            >
                Importer
            </MenuButton>
            <MenuButton startIcon={<Upload size={18} />}>Exporter</MenuButton>

            <DialogImportProfile
                open={dialogImportOpen}
                onClose={() => setDialogImportOpen(false)}
            />
        </div>
    )
}

export default ImportExport
