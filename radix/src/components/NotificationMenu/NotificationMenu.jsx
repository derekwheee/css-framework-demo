import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import styles from './NotificationMenu.module.scss'

export function NotificationMenu({ children, onAdd, onClear }) {
    return (
        <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>{children}</DropdownMenu.Trigger>

            <DropdownMenu.Portal>
                <DropdownMenu.Content className={styles.content} sideOffset={5}>
                    <DropdownMenu.Item className={styles.item} onClick={onAdd}>
                        Add Notification
                    </DropdownMenu.Item>
                    <DropdownMenu.Item className={styles.item} onClick={onClear}>
                        Clear All
                    </DropdownMenu.Item>
                    <DropdownMenu.Separator className={styles.separator} />
                    <DropdownMenu.Item className={styles.item}>Settings</DropdownMenu.Item>
                </DropdownMenu.Content>
            </DropdownMenu.Portal>
        </DropdownMenu.Root>
    )
}
