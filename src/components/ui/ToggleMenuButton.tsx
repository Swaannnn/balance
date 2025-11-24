type ToggleMenuButtonProps = {
    startIcon?: React.ReactNode
    children?: React.ReactNode
    endIcon?: React.ReactNode
    selected?: boolean
    onClick?: () => void
}

const ToggleMenuButton = ({
    startIcon,
    children,
    endIcon,
    selected = false,
    onClick,
}: ToggleMenuButtonProps) => {
    return (
        <button
            className={`
                flex items-center gap-2
                w-full
                ${selected && 'font-semibold'} text-sm
                ${!selected ? 'bg-main-blue' : 'bg-main-black/30'}
                text-main-white
                rounded-md
                p-2
                cursor-pointer

                hover:bg-main-black/30
                active:bg-main-black/50
            `}
            onClick={onClick}
        >
            {startIcon}
            {children}
            {endIcon}
        </button>
    )
}

export default ToggleMenuButton
