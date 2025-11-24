interface RadioButtonProps {
    name: string
    value: string
    label: string
    checked: boolean
    onChange: (value: string) => void
    disabled?: boolean
    className?: string
}

export const RadioButton = ({
    name,
    value,
    label,
    checked,
    onChange,
    disabled = false,
    className = '',
}: RadioButtonProps) => {
    const handleChange = () => {
        if (!disabled) {
            onChange(value)
        }
    }

    return (
        <label
            className={`flex items-center gap-2 cursor-pointer ${
                disabled ? 'opacity-50 cursor-default' : ''
            } ${className}`}
        >
            <div className="relative">
                <input
                    type="radio"
                    name={name}
                    value={value}
                    checked={checked}
                    onChange={handleChange}
                    disabled={disabled}
                    className="sr-only"
                />
                <div
                    className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center transition-all ${
                        checked
                            ? 'border-main-blue bg-main-white'
                            : 'border-gray-300 bg-white hover:border-blue-300'
                    } ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
                    onClick={handleChange}
                    role="radio"
                    aria-checked={checked}
                    tabIndex={disabled ? -1 : 0}
                >
                    {checked && (
                        <div className="w-2 h-2 rounded-full bg-main-blue" />
                    )}
                </div>
            </div>
            <span
                className={`text-sm ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
            >
                {label}
            </span>
        </label>
    )
}
