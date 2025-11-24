import {
    PanelLeft,
    Pencil,
    Plus,
    Trash2,
    TrendingDown,
    TrendingUp,
    Wallet,
} from 'lucide-react'
import Divider from './ui/Divider'
import { useProfiles } from '../hooks/useProfiles'
import IconButton from './ui/IconButton'
import Button from './ui/Button'
import CardStat from './CardStat'
import {
    getExpenseByProfileId,
    getIncomeByProfileId,
    getTransactionsByProfileId,
} from '../lib/storage'
import { useEffect, useState } from 'react'
import type { Transaction } from '../types/transaction'
import CardTransaction, { CardNoTransaction } from './CardTransaction'
import DialogAddTransaction from './dialogs/DialogAddTransaction'
import DialogUpdateProfile from './dialogs/DialogUpdateProfile'
import DialogDeleteProfile from './dialogs/DialogDeleteProfile'

type DashboardProps = {
    setOpenMenu: React.Dispatch<React.SetStateAction<boolean>>
}

const Dashboard = ({ setOpenMenu }: DashboardProps) => {
    const { currentProfile } = useProfiles()

    const [dialogAddTransactionOpen, setDialogAddTransactionOpen] =
        useState(false)
    const [dialogUpdateProfileOpen, setDialogUpdateProfileOpen] =
        useState(false)
    const [dialogDeleteProfileOpen, setDialogDeleteProfileOpen] =
        useState(false)

    const [transactions, setTransactions] = useState<Transaction[]>()
    const [incomes, setIncomes] = useState(0)
    const [expenses, setExpenses] = useState(0)

    useEffect(() => {
        const fetchTransactions = async () => {
            if (!currentProfile) return
            const data = await getTransactionsByProfileId(currentProfile.id)
            setTransactions(data)
        }

        fetchTransactions()
    }, [currentProfile])

    useEffect(() => {
        const fetchIn = async () => {
            if (!currentProfile) return
            const data2 = await getIncomeByProfileId(currentProfile.id)
            setIncomes(data2)
            const data3 = await getExpenseByProfileId(currentProfile.id)
            setExpenses(data3)
        }

        fetchIn()
    }, [currentProfile])

    const handleUpdate = () => {
        setDialogUpdateProfileOpen(true)
    }

    const handleDelete = () => {
        setDialogDeleteProfileOpen(true)
    }

    return !currentProfile ? (
        <div className="h-screen w-full bg-main-white">
            <div className="flex justify-between p-4">
                <p className="flex items-center gap-4 text-2xl font-semibold">
                    <IconButton
                        icon={<PanelLeft />}
                        onClick={() => setOpenMenu((prev) => !prev)}
                        contained
                    />
                    Aucun profil
                </p>
            </div>
            <Divider dark />
        </div>
    ) : (
        <div className="h-screen w-full bg-main-white">
            <div className="flex justify-between p-4">
                <p className="flex items-center gap-4 text-2xl font-semibold">
                    <IconButton
                        icon={<PanelLeft />}
                        onClick={() => setOpenMenu((prev) => !prev)}
                        contained
                    />
                    {currentProfile.name}
                </p>
                <div className="flex gap-2">
                    <IconButton
                        contained
                        icon={<Pencil />}
                        onClick={handleUpdate}
                    />
                    <IconButton
                        contained
                        icon={<Trash2 />}
                        onClick={handleDelete}
                    />
                </div>
            </div>
            <Divider dark />
            <div className="flex flex-col p-4 gap-4">
                <div className="flex gap-2 w-full">
                    <CardStat
                        title="Entrées"
                        value={`+${incomes}€`}
                        icon={<TrendingUp color="var(--color-main-green)" />}
                        color="green"
                    />
                    <CardStat
                        title="Dépenses"
                        value={`-${expenses}€`}
                        icon={<TrendingDown color="var(--color-main-red)" />}
                        color="red"
                    />
                    <CardStat
                        title="Solde"
                        value={`${incomes - expenses}€`}
                        icon={<Wallet color="var(--color-main-blue)" />}
                        color="blue"
                    />
                </div>
                <div className="flex justify-between items-center">
                    <p className="text-2xl font-semibold">Transactions</p>
                    <Button
                        startIcon={<Plus size={18} />}
                        onClick={() => setDialogAddTransactionOpen(true)}
                    >
                        Ajouter une transaction
                    </Button>
                </div>
                {!transactions?.length ? (
                    <CardNoTransaction />
                ) : (
                    transactions.map((transaction) => (
                        <CardTransaction
                            key={transaction.id}
                            name={transaction.description}
                            cat={transaction.category}
                            date={transaction.date}
                            value={transaction.amount}
                            type={transaction.type}
                            id={transaction.id}
                        />
                    ))
                )}
            </div>
            <DialogAddTransaction
                open={dialogAddTransactionOpen}
                onClose={() => setDialogAddTransactionOpen(false)}
            />
            <DialogUpdateProfile
                open={dialogUpdateProfileOpen}
                onClose={() => setDialogUpdateProfileOpen(false)}
            />
            <DialogDeleteProfile
                open={dialogDeleteProfileOpen}
                onClose={() => setDialogDeleteProfileOpen(false)}
            />
        </div>
    )
}

export default Dashboard
