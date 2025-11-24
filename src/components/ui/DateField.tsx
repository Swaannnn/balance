import { useEffect, useState } from 'react'

type DateFieldProps = {
    value: string | null // format JJ/MM/AAAA (facultatif grâce à la date par défaut)
    onChange: (iso: string | null) => void
    placeholder?: string
    error?: string
    label?: string
    disabled?: boolean
}

const formatDateFR = (date: Date) => {
    const dd = String(date.getDate()).padStart(2, '0')
    const mm = String(date.getMonth() + 1).padStart(2, '0')
    const yyyy = date.getFullYear()
    return `${dd}/${mm}/${yyyy}`
}

const parseToISO = (value: string): string | null => {
    const parts = value.split('/')
    if (parts.length !== 3) return null

    const [jj, mm, yyyy] = parts.map(Number)

    if (!yyyy || !mm || !jj) return null
    if (mm < 1 || mm > 12) return null
    if (jj < 1 || jj > 31) return null

    const date = new Date(yyyy, mm - 1, jj)
    if (isNaN(date.getTime())) return null

    return date.toISOString()
}

const normalize = (val: string) => {
    // On enlève tout ce qui n’est pas chiffre
    const numbers = val.replace(/\D/g, '')

    if (numbers.length <= 2) return numbers
    if (numbers.length <= 4) return numbers.slice(0, 2) + '/' + numbers.slice(2)
    return (
        numbers.slice(0, 2) +
        '/' +
        numbers.slice(2, 4) +
        '/' +
        numbers.slice(4, 8)
    )
}

const DateField = ({
    value,
    onChange,
    placeholder = 'JJ/MM/AAAA',
    error,
    label,
    disabled,
}: DateFieldProps) => {
    // Valeur par défaut = aujourd’hui
    const todayFR = formatDateFR(new Date())
    const [internal, setInternal] = useState(value ?? todayFR)

    // Sync externe -> interne
    useEffect(() => {
        if (value) setInternal(value)
    }, [value])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value
        const normalized = normalize(raw)
        setInternal(normalized)
        onChange(parseToISO(normalized))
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
                type="text"
                value={internal}
                onChange={handleChange}
                placeholder={placeholder}
                disabled={disabled}
            />

            {error && <p className="mt-1 text-sm text-main-red">{error}</p>}
        </div>
    )
}

export default DateField
