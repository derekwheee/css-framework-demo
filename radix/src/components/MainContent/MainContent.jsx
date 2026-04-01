import * as Tabs from '@radix-ui/react-tabs'
import { InfoBox } from '../InfoBox/InfoBox'
import { FeatureAccordion } from '../FeatureAccordion/FeatureAccordion'
import { FeatureCard } from '../FeatureCard/FeatureCard'
import styles from './MainContent.module.scss'

export function MainContent({ isActive, selectedTheme, notificationCount, className }) {
    return (
        <main className={`${styles.main} ${className || ''}`}>
            <Tabs.Root className={styles.tabs} defaultValue="tab1">
                <Tabs.List className={styles.tabsList}>
                    <Tabs.Trigger className={styles.tabsTrigger} value="tab1">
                        Overview
                    </Tabs.Trigger>
                    <Tabs.Trigger className={styles.tabsTrigger} value="tab2">
                        Details
                    </Tabs.Trigger>
                    <Tabs.Trigger className={styles.tabsTrigger} value="tab3">
                        Advanced
                    </Tabs.Trigger>
                </Tabs.List>

                <Tabs.Content className={styles.tabsContent} value="tab1">
                    <h2>Overview</h2>
                    <p>This is a demo showcasing Radix UI with SCSS styling.</p>
                    <InfoBox
                        isActive={isActive}
                        theme={selectedTheme}
                        notificationCount={notificationCount}
                    />
                </Tabs.Content>

                <Tabs.Content className={styles.tabsContent} value="tab2">
                    <h2>Details</h2>
                    <FeatureAccordion className={styles.accordion} />
                </Tabs.Content>

                <Tabs.Content className={styles.tabsContent} value="tab3">
                    <h2>Advanced Options</h2>
                    <div className={styles.grid}>
                        <FeatureCard
                            title="Performance"
                            description="Optimized rendering"
                            isActive={isActive}
                        />
                        <FeatureCard
                            title="Security"
                            description="Enhanced protection"
                            isActive={isActive}
                        />
                        <FeatureCard
                            title="Analytics"
                            description="Real-time insights"
                            isActive={isActive}
                        />
                    </div>
                </Tabs.Content>
            </Tabs.Root>
        </main>
    )
}
