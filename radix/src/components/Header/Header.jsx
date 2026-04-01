import { StatusToggle } from '../StatusToggle/StatusToggle'
import { NotificationButton } from '../NotificationButton/NotificationButton'
import { NotificationMenu } from '../NotificationMenu/NotificationMenu'
import { SettingsDialog } from '../SettingsDialog/SettingsDialog'
import styles from './Header.module.scss'

export function Header({
    isActive,
    onToggleActive,
    notificationCount,
    onAddNotification,
    onClearNotifications,
    dialogOpen,
    onDialogOpenChange,
    selectedTheme,
    onThemeChange,
    className,
}) {
    return (
        <header className={`${styles.header} ${className || ''}`}>
            <h1>Radix UI Demo</h1>

            <div className={styles.actions}>
                <StatusToggle isActive={isActive} onClick={onToggleActive} />

                <NotificationMenu onAdd={onAddNotification} onClear={onClearNotifications}>
                    <NotificationButton count={notificationCount} />
                </NotificationMenu>

                <SettingsDialog
                    open={dialogOpen}
                    onOpenChange={onDialogOpenChange}
                    selectedTheme={selectedTheme}
                    onThemeChange={onThemeChange}
                />
            </div>
        </header>
    )
}
