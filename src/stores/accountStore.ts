import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

interface Tag {
  text: string
}

interface Account {
  id: number
  tags: string
  type: string
  login: string
  password: string
  showPassword: boolean
  errors: {
    tags: boolean
    login: boolean
    password: boolean
  }
}

interface StoredAccount {
  id: number
  tags: Tag[]
  type: string
  login: string
  password: string
}

const STORAGE_KEY = 'account_records'

const parseTagsToArray = (tags: string): Tag[] => {
  if (!tags || tags.trim() === '') return []
  return tags.split(';').map(tag => ({ text: tag.trim() })).filter(tag => tag.text !== '')
}

const parseTagsToString = (tags: Tag[]): string => {
  return tags.map(tag => tag.text).join('; ')
}

const loadFromLocalStorage = (): Account[] => {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) return []

  try {
    const parsed: StoredAccount[] = JSON.parse(stored)
    return parsed.map(account => ({
      id: account.id,
      tags: parseTagsToString(account.tags),
      type: account.type,
      login: account.login,
      password: account.password,
      showPassword: false,
      errors: { tags: false, login: false, password: false }
    }))
  } catch {
    return []
  }
}

const saveToLocalStorage = (accounts: Account[]) => {
  const toStore: StoredAccount[] = accounts.map(account => ({
    id: account.id,
    tags: parseTagsToArray(account.tags),
    type: account.type,
    login: account.login,
    password: account.password
  }))
  localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore))
}

export const useAccountStore = defineStore('account', () => {
  const accounts = ref<Account[]>(loadFromLocalStorage())

  watch(
    () => accounts.value,
    (newAccounts) => {
      saveToLocalStorage(newAccounts)
    },
    { deep: true }
  )

  const validateField = (account: Account, field: 'tags' | 'login' | 'password') => {
    switch (field) {
      case 'tags':
        account.errors.tags = account.tags.length > 50
        break
      case 'login':
        account.errors.login = account.login.trim() === '' || account.login.length > 100
        break
      case 'password':
        if (account.type !== 'LDAP') {
          account.errors.password = account.password.trim() === '' || account.password.length > 100
        } else {
          account.errors.password = false
        }
        break
    }
  }

  const addAccount = () => {
    const newId = Math.max(...accounts.value.map(r => r.id), 0) + 1
    accounts.value.push({
      id: newId,
      tags: '',
      type: 'Локальная',
      login: '',
      password: '',
      showPassword: false,
      errors: { tags: false, login: false, password: false }
    })
  }

  const deleteAccount = (id: number) => {
    const index = accounts.value.findIndex(r => r.id === id)
    if (index !== -1) {
      accounts.value.splice(index, 1)
    }
  }

  const togglePasswordVisibility = (id: number) => {
    const account = accounts.value.find(r => r.id === id)
    if (account) {
      account.showPassword = !account.showPassword
    }
  }

  return {
    accounts,
    validateField,
    addAccount,
    deleteAccount,
    togglePasswordVisibility
  }
})
