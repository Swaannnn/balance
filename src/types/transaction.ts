export interface Transaction {
    profileId: string
    type: 'income' | 'expense'
    amount: number
    description: string
    category: string
    date: string
    // recurrence: string,
    id: string
    createdAt: string
}
