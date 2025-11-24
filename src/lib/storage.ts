import type { Profile } from '../types/profile'
import type { Transaction } from '../types/transaction'
// import { type Transaction } from '../types/transaction'

const KEY_PROFILES = 'profiles'

/**
 * Récupère tous les profils stockés.
 */
export const getProfiles = async (): Promise<Profile[]> => {
    try {
        const storedProfiles = localStorage.getItem(KEY_PROFILES)
        return storedProfiles ? JSON.parse(storedProfiles) : []
    } catch (error) {
        console.error('Erreur lors de la récupération des profils :', error)
        return []
    }
}

/**
 * Recherche un profil par id.
 * @param {string} id - L'id du profil recherché.
 */
export const findProfile = async (id: string): Promise<Profile | undefined> => {
    try {
        const profiles = await getProfiles()
        return profiles.find((profile) => id === profile.id)
    } catch (error) {
        console.error('Erreur lors de la recherche du profil :', error)
        return undefined
    }
}

/**
 * Ajoute un profil à la liste des profils stockés.
 * @param {Profile} newProfile - Le profil à ajouter.
 */
export const addProfile = async (newProfile: Profile): Promise<void> => {
    try {
        const existingProfiles = await getProfiles()
        const existingProfil = await findProfile(newProfile.id)

        if (existingProfil) {
            const updatedProfiles = existingProfiles.map((profile) =>
                profile.id === profile.id ? newProfile : profile
            )
            localStorage.setItem(KEY_PROFILES, JSON.stringify(updatedProfiles))
            console.log('Profil mis à jour.')
        } else {
            existingProfiles.push(newProfile)
            localStorage.setItem(KEY_PROFILES, JSON.stringify(existingProfiles))
            console.log('Nouveau profil ajouté.')
        }
    } catch (error) {
        console.error('Erreur lors de la sauvegarde du profil :', error)
    }
}

/**
 * Modifie un profil selon son id.
 * @param {string} id - L'id du profil à modifier.
 * @param {Profile} updatedProfile - Le nouveau profil.
 */
export const updateProfile = async (
    id: string,
    updatedProfile: Profile
): Promise<void> => {
    try {
        const existingProfiles = await getProfiles()
        const updatedProfiles = existingProfiles.map((profile) =>
            profile.id === id ? updatedProfile : profile
        )
        localStorage.setItem(KEY_PROFILES, JSON.stringify(updatedProfiles))
        console.log(`Profil ${id} mis à jour avec succès.`)
    } catch (error) {
        console.error('Erreur lors de la mise à jour du profil :', error)
    }
}

/**
 * Supprime un profil de la liste des profils stockées.
 * @param {string} id - L'id du profil à supprimer
 */
export const deleteProfile = async (id: string): Promise<void> => {
    try {
        const existingProfiles = await getProfiles()
        const updatedProfiles = existingProfiles.filter(
            (profile) => profile.id !== id
        )
        localStorage.setItem(KEY_PROFILES, JSON.stringify(updatedProfiles))
        console.log(`Profil ${id} supprimée= avec succès.`)
    } catch (error) {
        console.error('Erreur lors de la suppression du profil :', error)
    }
}

const KEY_SELECTED_PROFILE_ID = 'selectedProfileId'

/**
 * Stocke l'ID du profil actif dans le localStorage.
 * @param {string} id - L'id du profil à stocker.
 */
export const setActiveProfileId = (id: string): void => {
    try {
        localStorage.setItem(KEY_SELECTED_PROFILE_ID, id)
    } catch (error) {
        console.error('Erreur lors de la sauvegarde du profil actif :', error)
    }
}

/**
 * Récupère l'ID du profil actif depuis le localStorage.
 */
export const getActiveProfileId = (): string | null => {
    try {
        return localStorage.getItem(KEY_SELECTED_PROFILE_ID)
    } catch (error) {
        console.error('Erreur lors de la récupération du profil actif :', error)
        return null
    }
}

const KEY_TRANSACTIONS = 'transactions'

/**
 * Récupère toutes les transactions stockés.
 */
export const getTransactions = async (): Promise<Transaction[]> => {
    try {
        const storedTransactions = localStorage.getItem(KEY_TRANSACTIONS)
        return storedTransactions ? JSON.parse(storedTransactions) : []
    } catch (error) {
        console.error(
            'Erreur lors de la récupération des transactions :',
            error
        )
        return []
    }
}

/**
 * Recherche une transaction par id.
 * @param {string} id - L'id de la transaction recherchée.
 */
export const findTransaction = async (
    id: string
): Promise<Transaction | undefined> => {
    try {
        const transactions = await getTransactions()
        return transactions.find((transaction) => id === transaction.id)
    } catch (error) {
        console.error('Erreur lors de la recherche de la transaction :', error)
        return undefined
    }
}

/**
 * Récupère toutes les transactions d'un profil.
 * @param {string} id - L'id du profil souhaité.
 */
export const getTransactionsByProfileId = async (
    id: string
): Promise<Transaction[]> => {
    try {
        const transactions = await getTransactions()
        return transactions.filter(
            (transaction) => id === transaction.profileId
        )
    } catch (error) {
        console.error(
            'Erreur lors de la récupération des transactions :',
            error
        )
        return []
    }
}

/**
 * Ajoute une transaction à la liste des transactions stockées.
 * @param {Transaction} newTransaction - La transaction à ajouter.
 */
export const addTransaction = async (
    newTransaction: Transaction
): Promise<void> => {
    try {
        const existingTransactions = await getTransactions()
        existingTransactions.push(newTransaction)
        localStorage.setItem(
            KEY_TRANSACTIONS,
            JSON.stringify(existingTransactions)
        )
        console.log('Nouvelle transaction ajoutée.')
    } catch (error) {
        console.error('Erreur lors de la sauvegarde de la transaction :', error)
    }
}

/**
 * Modifie une transaction selon son id.
 * @param {string} id - L'id de la transaction à modifier.
 * @param {Transaction} updatedTransaction - Les nouvelles données de la transaction.
 */
export const updateTransaction = async (
    id: string,
    updatedTransaction: Transaction
): Promise<void> => {
    try {
        const existingTransactions = await getTransactions()
        const updatedTransactions = existingTransactions.map((transaction) =>
            transaction.id === id ? updatedTransaction : transaction
        )
        localStorage.setItem(
            KEY_TRANSACTIONS,
            JSON.stringify(updatedTransactions)
        )
        console.log(`Transaction ${id} mise à jour avec succès.`)
    } catch (error) {
        console.error(
            'Erreur lors de la mise à jour de la transaction :',
            error
        )
    }
}

/**
 * Supprime une transaction de la liste des transactions stockées.
 * @param {string} id - L'id de la transaction à supprimer
 */
export const deleteTransaction = async (id: string): Promise<void> => {
    try {
        const existingTransactions = await getTransactions()
        const updatedTransactions = existingTransactions.filter(
            (transaction) => transaction.id !== id
        )
        localStorage.setItem(
            KEY_TRANSACTIONS,
            JSON.stringify(updatedTransactions)
        )
        console.log(`Transaction ${id} supprimée avec succès.`)
    } catch (error) {
        console.error(
            'Erreur lors de la suppression de la transaction :',
            error
        )
    }
}

export const getIncomeByProfileId = async (
    profileId: string
): Promise<number> => {
    const transactions = await getTransactionsByProfileId(profileId)
    let result = 0
    transactions
        .filter((t) => t.type === 'income')
        .forEach((transaction) => (result += transaction.amount))
    return result
}

export const getExpenseByProfileId = async (
    profileId: string
): Promise<number> => {
    const transactions = await getTransactionsByProfileId(profileId)
    let result = 0
    transactions
        .filter((t) => t.type === 'expense')
        .forEach((transaction) => (result += transaction.amount))
    return result
}
