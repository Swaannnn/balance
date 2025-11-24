type NumberFieldProps = {
    value: number | ''
    onChange: (value: number | '') => void
    placeholder?: string
    error?: string
    label?: string
    disabled?: boolean
    min?: number
    max?: number
    step?: number
}

const NumberField = ({
    value,
    onChange,
    placeholder,
    error,
    label,
    disabled,
    min,
    max,
    step = 1,
}: NumberFieldProps) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value
        if (val === '') {
            onChange('')
        } else {
            const num = parseFloat(val)
            if (!isNaN(num)) {
                onChange(num)
            }
        }
    }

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
                type="number"
                value={value}
                onChange={handleChange}
                placeholder={placeholder}
                disabled={disabled}
                min={min}
                max={max}
                step={step}
            />
            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
        </div>
    )
}

export default NumberField
