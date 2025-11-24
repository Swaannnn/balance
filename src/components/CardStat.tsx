import Card from './ui/Card'

type CardStatProps = {
    title: string
    value: string
    icon: React.ReactNode
    color: 'green' | 'red' | 'blue'
}

const CardStat = ({ title, value, icon, color }: CardStatProps) => {
    const colorClasses = {
        blue: {
            bg: 'bg-main-blue/10',
            text: 'text-main-blue',
        },
        green: {
            bg: 'bg-main-green/10',
            text: 'text-main-green',
        },
        red: {
            bg: 'bg-main-red/10',
            text: 'text-main-red',
        },
    }

    return (
        <Card className="w-full flex items-center justify-between">
            <div>
                <p className="text-main-black/70">{title}</p>
                <p className={`text-2xl font-bold ${colorClasses[color].text}`}>
                    {value}
                </p>
            </div>
            <div
                className={`p-3 rounded-full bg-main-blue/20 ${colorClasses[color].bg}`}
            >
                {icon}
            </div>
        </Card>
    )
}

export default CardStat
