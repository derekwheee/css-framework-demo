import clsx from 'clsx'
import styles from './NotificationButton.module.scss'

export function NotificationButton({ count, className, ...props }) {
    return (
        <button className={clsx(styles.button, count > 0 && styles.hasItems, className)} {...props}>
            Notifications
            {count > 0 && <span className={styles.badge}>{count}</span>}
        </button>
    )
}
