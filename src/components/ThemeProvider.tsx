'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

export function ThemeProvider({ storeTheme, adminTheme }: { storeTheme: string, adminTheme: string }) {
    const pathname = usePathname()

    useEffect(() => {
        const isAdmin = pathname.startsWith('/admin')
        document.documentElement.setAttribute('data-theme', isAdmin ? adminTheme : storeTheme)
    }, [pathname, storeTheme, adminTheme])

    return null
}
