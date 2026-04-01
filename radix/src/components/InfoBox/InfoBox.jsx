import clsx from 'clsx'
import styles from './InfoBox.module.scss'

export function InfoBox({ isActive, theme, notificationCount, className }) {
    return (
        <div className={clsx(styles.box, isActive && styles.active, className)}>
            <p>Status: {isActive ? 'System is active' : 'System is inactive'}</p>
            <p>Theme: {theme}</p>
            <p>Notifications: {notificationCount}</p>
        </div>
    )
}
