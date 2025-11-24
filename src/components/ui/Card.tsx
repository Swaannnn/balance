type CardProps = {
    children: React.ReactNode
    className?: string
}

const Card = ({ children, className }: CardProps) => (
    <div className={`p-4 border border-main-black/10 rounded-md ${className}`}>
        {children}
    </div>
)

export default Card
