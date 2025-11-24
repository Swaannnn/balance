type TextFieldProps = {
    value: string
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    placeholder?: string
    error?: string
    label?: string
    disabled?: boolean
}

const TextField = ({
    value,
    onChange,
    placeholder,
    error,
    label,
    disabled,
}: TextFieldProps) => {
    return (
        <div className="w-full">
            {label && (
                <label className="text-sm font-medium text-main-black mb-1">
                    {label}
                </label>
            )}
            <input
                className={`w-full px-4 py-2 border rounded-md transition-colors ${
                    error
                        ? 'border-main-red focus:ring-main-red'
                        : 'border-main-black/10'
                } ${disabled ? 'bg-main-black/10 cursor-default' : ''}`}
                type="text"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                disabled={disabled}
            />
            {error && <p className="mt-1 text-sm text-main-red">{error}</p>}
        </div>
    )
}

export default TextField
