type DividerProps = {
    dark?: boolean
}

const Divider = ({ dark }: DividerProps) => {
    const borderColor = dark ? 'black/10' : 'white/20'
    return <div className={`w-full border-b border-main-${borderColor}`} />
}

export default Divider
