import { CircleArrowDown, CircleArrowUp, Pencil, Trash2 } from 'lucide-react'
import Card from './ui/Card'
import IconButton from './ui/IconButton'
import { deleteTransaction } from '../lib/storage'

type CardTransacProps = {
    name: string
    cat: string
    date: string
    value: number
    type: string
    id: string
}

const CardTransaction = ({
    name,
    cat,
    date,
    value,
    type,
    id,
}: CardTransacProps) => {
    const positive = type === 'income'

    const handleEdit = async () => {
        // await updateTransaction(id, {})
        console.log('TODO: edit transaction')
    }

    const handleDelete = async () => {
        await deleteTransaction(id)
    }

    return (
        <Card className="flex gap-2 items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="p-2 rounded-full bg-main-green/10">
                    {positive ? (
                        <CircleArrowDown color="var(--color-main-green)" />
                    ) : (
                        <CircleArrowUp color="var(--color-main-red)" />
                    )}
                </div>
                <div>
                    <p className="text-lg font-medium">{name}</p>
                    <p className="text-md text-main-black/70">
                        {cat} • {date}
                    </p>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <p
                    className={`text-lg font-semibold text-main-${positive ? 'green' : 'red'}`}
                >
                    {positive ? '+' : '-'}
                    {value}€
                </p>
                <IconButton
                    contained
                    icon={<Pencil size={18} />}
                    onClick={handleEdit}
                />
                <IconButton
                    icon={<Trash2 size={18} />}
                    contained
                    color="red"
                    onClick={handleDelete}
                />
            </div>
        </Card>
    )
}

const CardNoTransaction = () => (
    <Card>
        <p>Aucune transaction</p>
    </Card>
)

export default CardTransaction
export { CardNoTransaction }
