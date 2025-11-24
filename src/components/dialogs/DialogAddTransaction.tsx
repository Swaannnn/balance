import { useState } from 'react'
import { useProfiles } from '../../hooks/useProfiles'
import type { Transaction } from '../../types/transaction'
import { addTransaction } from '../../lib/storage'
import Dialog from '../ui/Dialog'
import { RadioButton } from '../ui/RadioButton'
import NumberField from '../ui/NumberField'
import TextField from '../ui/TextField'
import DateField from '../ui/DateField'

type DialogAddTransactionProps = {
    open: boolean
    onClose: () => void
}

const DialogAddTransaction = ({ open, onClose }: DialogAddTransactionProps) => {
    const { currentProfile } = useProfiles()

    const [type, setType] = useState<'income' | 'expense'>('income')
    const [amount, setAmout] = useState<number | ''>('')
    const [description, setDescription] = useState('')
    const [category, setCategory] = useState('')
    const [date, setDate] = useState(new Date())
    const [dateISO, setDateISO] = useState<string | null>(null)
    // const [recurrence ...]

    if (!currentProfile) return

    const handleCreate = () => {
        const newTransaction: Transaction = {
            id: self.crypto.randomUUID(),
            type,
            amount: amount || 0,
            description,
            category,
            date: date.toISOString(),
            createdAt: new Date().toISOString(),
            profileId: currentProfile.id,
        }
        addTransaction(newTransaction)

        setType('income')
        setAmout('')
        setDescription('')
        setCategory('')
        setDate(new Date())
        onClose()
    }

    return (
        <Dialog
            open={open}
            onClose={onClose}
            title="Nouvelle transaction"
            subtitle="Ajoutez une entrée ou une dépense à votre budget."
            validButton="Ajouter"
            onValidButtonClick={handleCreate}
            cancelButton="Annuler"
        >
            <p>Type</p>
            <RadioButton
                name="type"
                value="income"
                label="Entrée"
                checked={type === 'income'}
                onChange={(s) => setType(s as 'income' | 'expense')}
            />
            <RadioButton
                name="type"
                value="expense"
                label="Dépense"
                checked={type === 'expense'}
                onChange={(s) => setType(s as 'income' | 'expense')}
            />
            <p>Montant (€)</p>
            <NumberField
                value={amount}
                onChange={setAmout}
                placeholder="0.00€"
                step={0.01}
            />
            <p>Description</p>
            <TextField
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ex: Courses, Salaire..."
            />
            <p>Catégorie</p>
            <TextField
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Ex: Sortie, factures... (Optionnel)"
            />
            <p>Date</p>
            <input
                type="date"
                placeholder="Date de la transaction"
                value={date.toISOString()}
                onChange={(e) => setDate(new Date(e.target.value))}
            />
            <DateField
                placeholder="Date de la transaction"
                value={dateISO}
                onChange={setDateISO}
            />
        </Dialog>
    )
}

export default DialogAddTransaction
