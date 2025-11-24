import { Wallet } from 'lucide-react'
import Divider from '../components/ui/Divider'
import ImportExport from '../components/ImportExport'
import Profiles from '../components/Profiles'

type MenuProps = {
    open: boolean
}

const Menu = ({ open }: MenuProps) =>
    open && (
        <div className="w-96 h-screen bg-main-blue flex flex-col">
            <p className="flex items-center gap-2 text-main-white text-2xl font-bold p-4">
                <Wallet size={20} />
                Balance
            </p>
            <Divider />
            <div className="h-full p-4">
                <Profiles />
            </div>
            <Divider />
            <div className="p-4">
                <ImportExport />
            </div>
        </div>
    )

export default Menu
