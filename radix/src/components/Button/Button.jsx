import clsx from 'clsx'
import styles from './Button.module.scss'

export function Button({ children, variant = 'primary', className, ...props }) {
    return (
        <button className={clsx(styles.btn, styles[variant], className)} {...props}>
            {children}
        </button>
    )
}
