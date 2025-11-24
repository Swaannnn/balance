import type React from 'react'

type IconButtonProps = {
    icon: React.ReactNode
    onClick?: () => void
    contained?: boolean
    color?: string
}

const containedStyle = 'p-2 bg-main-white rounded-md hover:bg-main-black/10'

const inlineStyle = `text-main-black/60 hover:text-main-black transition-colors`

const IconButton = ({
    icon,
    onClick,
    contained = false,
    color,
}: IconButtonProps) => {
    const hoverBg = color ? `hover:bg-main-${color}/10` : ''
    const hoverText = color ? `hover:text-main-${color}` : ''

    return (
        <button
            onClick={onClick}
            className={`cursor-pointer ${contained ? containedStyle : inlineStyle} ${hoverBg} ${hoverText}`}
        >
            {icon}
        </button>
    )
}

export default IconButton
