
import {
  useEffect,
  useState,
  type ReactNode,
} from 'react'

import { ThemeContext } from './theme-context.ts'

interface ThemeProviderProps {
  children: ReactNode
}

export const ThemeProvider = ({
  children,
}: ThemeProviderProps) => {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') {
      return true
    }

    return localStorage.getItem('theme') !== 'light'
  })

  useEffect(() => {
    document.body.classList.remove(
      'dark-theme',
      'light-theme',
    )

    document.body.classList.add(
      darkMode ? 'dark-theme' : 'light-theme',
    )

    localStorage.setItem(
      'theme',
      darkMode ? 'dark' : 'light',
    )
  }, [darkMode])

  const toggleTheme = () => {
    setDarkMode((prev) => !prev)
  }

  return (
    <ThemeContext.Provider
      value={{
        darkMode,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}
