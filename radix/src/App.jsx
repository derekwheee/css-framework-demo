import React, { useState } from 'react'
import clsx from 'clsx'
import { Header } from './components/Header/Header'
import { MainContent } from './components/MainContent/MainContent'
import styles from './App.module.scss'

function App() {
    const [selectedTheme, setSelectedTheme] = useState('dark')
    const [notificationCount, setNotificationCount] = useState(3)
    const [isActive, setIsActive] = useState(false)
    const [dialogOpen, setDialogOpen] = useState(false)

    const handleClearNotifications = () => {
        setNotificationCount(0)
    }

    const handleAddNotification = () => {
        setNotificationCount((prev) => prev + 1)
    }

    const handleThemeChange = (e) => {
        setSelectedTheme(e.target.value)
    }

    // Apply theme class to document root so CSS variables are available everywhere (including portals)
    React.useEffect(() => {
        document.documentElement.className = `theme-${selectedTheme}`
    }, [selectedTheme])

    return (
        <div className={clsx(styles.app, isActive && styles.active)}>
            <Header
                isActive={isActive}
                onToggleActive={() => setIsActive(!isActive)}
                notificationCount={notificationCount}
                onAddNotification={handleAddNotification}
                onClearNotifications={handleClearNotifications}
                dialogOpen={dialogOpen}
                onDialogOpenChange={setDialogOpen}
                selectedTheme={selectedTheme}
                onThemeChange={handleThemeChange}
            />

            <MainContent
                isActive={isActive}
                selectedTheme={selectedTheme}
                notificationCount={notificationCount}
            />
        </div>
    )
}

export default App
