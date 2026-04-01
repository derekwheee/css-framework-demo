import clsx from 'clsx'
import styles from './FeatureCard.module.scss'

export function FeatureCard({ title, description, isActive, className }) {
    return (
        <div className={clsx(styles.card, isActive && styles.active, className)}>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    )
}
