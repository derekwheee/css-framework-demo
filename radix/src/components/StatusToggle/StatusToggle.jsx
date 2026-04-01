import clsx from 'clsx'
import styles from './StatusToggle.module.scss'

export function StatusToggle({ isActive, onClick, className }) {
    return (
        <button
            className={clsx(styles.toggle, isActive && styles.active, className)}
            onClick={onClick}
        >
            {isActive ? '● Active' : '○ Inactive'}
        </button>
    )
}
