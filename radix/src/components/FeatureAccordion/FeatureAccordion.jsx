import * as Accordion from '@radix-ui/react-accordion'
import styles from './FeatureAccordion.module.scss'

const features = [
    {
        id: 'item1',
        title: 'Feature 1',
        content: "This demonstrates Radix UI's Accordion component with smooth animations.",
    },
    {
        id: 'item2',
        title: 'Feature 2',
        content: 'Styles change dynamically based on the selected theme and active state.',
    },
    {
        id: 'item3',
        title: 'Feature 3',
        content: 'SCSS makes it easy to manage complex, state-dependent styles.',
    },
]

export function FeatureAccordion({ className }) {
    return (
        <Accordion.Root className={className} type="single" collapsible>
            {features.map((feature) => (
                <Accordion.Item key={feature.id} className={styles.item} value={feature.id}>
                    <Accordion.Trigger className={styles.trigger}>
                        {feature.title}
                        <span className={styles.icon}>▼</span>
                    </Accordion.Trigger>
                    <Accordion.Content className={styles.content}>
                        <div className={styles.contentInner}>{feature.content}</div>
                    </Accordion.Content>
                </Accordion.Item>
            ))}
        </Accordion.Root>
    )
}
