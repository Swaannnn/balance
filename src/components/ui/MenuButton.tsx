type MenuButtonProps = {
    startIcon?: React.ReactNode
    children?: React.ReactNode
    endIcon?: React.ReactNode
    onClick?: () => void
}

const MenuButton = ({
    startIcon,
    children,
    endIcon,
    onClick,
}: MenuButtonProps) => {
    return (
        <button
            className={`
                flex items-center justify-center gap-4
                w-full
                font-medium text-sm
                bg-main-blue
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

export default MenuButton
