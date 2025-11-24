import type React from 'react'
import { X } from 'lucide-react'
import Button from './Button'

type DialogProps = {
    open: boolean
    onClose: () => void
    title?: string
    subtitle?: string
    children?: React.ReactNode
    validButton?: string
    onValidButtonClick?: () => void
    cancelButton?: string
}

const Dialog = ({
    open = false,
    onClose,
    title,
    subtitle,
    children,
    validButton,
    onValidButtonClick,
    cancelButton,
}: DialogProps) => {
    if (!open) return null

    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            onClose()
        }
    }

    return (
        <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            onClick={handleBackdropClick}
        >
            <div className="bg-main-white rounded-md max-w-lg w-full">
                <div className="flex items-start justify-between p-4">
                    <div>
                        {title && (
                            <h2 className="text-xl font-semibold text-main-black">
                                {title}
                            </h2>
                        )}
                        {subtitle && (
                            <p className="text-md text-main-black/80">
                                {subtitle}
                            </p>
                        )}
                    </div>
                    <button
                        onClick={onClose}
                        className="text-main-black/60 hover:text-main-black transition-colors cursor-pointer"
                    >
                        <X size={20} />
                    </button>
                </div>

                {children && <div className="p-4">{children}</div>}

                {(validButton || cancelButton) && (
                    <div className="flex gap-2 justify-end p-4">
                        {cancelButton && (
                            <Button variant="outlined" onClick={onClose}>
                                {cancelButton}
                            </Button>
                        )}
                        {validButton && (
                            <Button onClick={onValidButtonClick}>
                                {validButton}
                            </Button>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Dialog
