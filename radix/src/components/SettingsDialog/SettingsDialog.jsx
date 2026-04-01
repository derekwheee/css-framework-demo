import * as Dialog from '@radix-ui/react-dialog'
import { Button } from '../Button/Button'
import styles from './SettingsDialog.module.scss'

export function SettingsDialog({ open, onOpenChange, selectedTheme, onThemeChange }) {
    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Trigger asChild>
                <Button variant="primary">Open Settings</Button>
            </Dialog.Trigger>

            <Dialog.Portal>
                <Dialog.Overlay className={styles.overlay} />
                <Dialog.Content className={styles.content}>
                    <Dialog.Title className={styles.title}>Settings</Dialog.Title>
                    <Dialog.Description className={styles.description}>
                        Customize your experience
                    </Dialog.Description>

                    <div className={styles.form}>
                        <label>
                            Theme:
                            <select
                                value={selectedTheme}
                                onChange={onThemeChange}
                                className={styles.select}
                            >
                                <option value="light">Light</option>
                                <option value="dark">Dark</option>
                                <option value="purple">Purple</option>
                            </select>
                        </label>
                    </div>

                    <Dialog.Close asChild>
                        <Button variant="secondary">Close</Button>
                    </Dialog.Close>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}
