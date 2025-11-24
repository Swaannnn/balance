type ButtonProps = {
    variant?: 'contained' | 'outlined'
    startIcon?: React.ReactNode
    children?: React.ReactNode
    endIcon?: React.ReactNode
    onClick?: () => void
}

const Button = ({
    variant = 'contained',
    startIcon,
    children,
    endIcon,
    onClick,
}: ButtonProps) => {
    const bgColor = variant === 'outlined' ? 'white' : 'blue'
    const bgColorHover = variant === 'outlined' ? 'yellow' : 'blue'
    const color = variant === 'outlined' ? 'black' : 'white'
    const borderColor = variant === 'outlined' ? 'black/20' : 'blue'

    return (
        <div>
            <button
                className={`
                    flex items-center justify-center gap-2
                    bg-main-${bgColor}
                    text-main-${color}
                    font-medium text-sm
                    border border-main-${borderColor}
                    rounded-md
                    py-2 px-4
                    cursor-pointer

                    hover:bg-main-${bgColorHover}/80
                    active:bg-main-blue
                `}
                onClick={onClick}
            >
                {startIcon}
                {children}
                {endIcon}
            </button>
        </div>
    )
}

export default Button
