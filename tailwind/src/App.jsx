import React, { useState } from 'react'
import { Bell, Activity } from 'lucide-react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from './components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from './components/ui/accordion'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from './components/ui/dropdown-menu'
import { Button } from './components/ui/button'
import { cn } from './lib/utils'

function App() {
    const [selectedTheme, setSelectedTheme] = useState('light')
    const [notificationCount, setNotificationCount] = useState(3)
    const [isActive, setIsActive] = useState(false)
    const [dialogOpen, setDialogOpen] = useState(false)

    const handleClearNotifications = () => {
        setNotificationCount(0)
    }

    const handleAddNotification = () => {
        setNotificationCount((prev) => prev + 1)
    }

    React.useEffect(() => {
        document.documentElement.className = selectedTheme
    }, [selectedTheme])

    return (
        <div className="min-h-screen p-8">
            <div
                className={cn(
                    'max-w-4xl mx-auto rounded-xl p-8 shadow-2xl transition-all duration-300',
                    'bg-background text-foreground',
                    isActive && 'scale-105 shadow-primary/40 shadow-[0_25px_80px_-15px]'
                )}
            >
                {/* Header */}
                <header className="border-b pb-6 mb-8">
                    <div className="flex items-center justify-between">
                        <h1 className="text-4xl font-bold">Tailwind + shadcn/ui Demo</h1>

                        <div className="flex items-center gap-3">
                            {/* Active Status Toggle */}
                            <Button
                                variant={isActive ? 'default' : 'outline'}
                                onClick={() => setIsActive(!isActive)}
                                className={cn(
                                    'rounded-full transition-all duration-300',
                                    isActive &&
                                        'shadow-lg shadow-green-500/50 bg-green-500 hover:bg-green-600'
                                )}
                            >
                                <Activity className="w-4 h-4 mr-2" />
                                {isActive ? 'Active' : 'Inactive'}
                            </Button>

                            {/* Notifications Dropdown */}
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="outline"
                                        className={cn(
                                            'relative transition-all duration-300',
                                            notificationCount > 0 && 'animate-shake'
                                        )}
                                    >
                                        <Bell className="w-4 h-4 mr-2" />
                                        Notifications
                                        {notificationCount > 0 && (
                                            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold animate-bounce-scale">
                                                {notificationCount}
                                            </span>
                                        )}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuItem onClick={handleAddNotification}>
                                        Add Notification
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={handleClearNotifications}>
                                        Clear All
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem>Settings</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>

                            {/* Settings Dialog */}
                            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                                <DialogTrigger asChild>
                                    <Button>Open Settings</Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Settings</DialogTitle>
                                        <DialogDescription>
                                            Customize your experience
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-2">
                                                Theme
                                            </label>
                                            <select
                                                value={selectedTheme}
                                                onChange={(e) => setSelectedTheme(e.target.value)}
                                                className="w-full p-2 rounded-md border bg-background text-foreground"
                                            >
                                                <option value="light">Light</option>
                                                <option value="dark">Dark</option>
                                                <option value="purple">Purple</option>
                                            </select>
                                        </div>
                                    </div>
                                </DialogContent>
                            </Dialog>
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main>
                    <Tabs defaultValue="tab1" className="w-full">
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="tab1">Overview</TabsTrigger>
                            <TabsTrigger value="tab2">Details</TabsTrigger>
                            <TabsTrigger value="tab3">Advanced</TabsTrigger>
                        </TabsList>

                        <TabsContent value="tab1" className="space-y-4">
                            <h2 className="text-2xl font-semibold mb-4">Overview</h2>
                            <p className="text-muted-foreground mb-4">
                                This is a demo showcasing shadcn/ui components with Tailwind CSS
                                styling.
                            </p>
                            <div
                                className={cn(
                                    'p-6 rounded-lg border-2 bg-secondary/50 transition-all duration-300',
                                    isActive && 'border-green-500 animate-pulse-border shadow-lg'
                                )}
                            >
                                <p className="mb-2">
                                    <strong>Status:</strong>{' '}
                                    {isActive ? 'System is active' : 'System is inactive'}
                                </p>
                                <p className="mb-2">
                                    <strong>Theme:</strong> {selectedTheme}
                                </p>
                                <p>
                                    <strong>Notifications:</strong> {notificationCount}
                                </p>
                            </div>
                        </TabsContent>

                        <TabsContent value="tab2" className="space-y-4">
                            <h2 className="text-2xl font-semibold mb-4">Details</h2>
                            <Accordion type="single" collapsible className="w-full">
                                <AccordionItem value="item1">
                                    <AccordionTrigger>Feature 1</AccordionTrigger>
                                    <AccordionContent>
                                        This demonstrates shadcn/ui's Accordion component with
                                        smooth animations powered by Tailwind CSS.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="item2">
                                    <AccordionTrigger>Feature 2</AccordionTrigger>
                                    <AccordionContent>
                                        Styles change dynamically based on the selected theme and
                                        active state, using Tailwind's utility classes and CSS
                                        variables.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="item3">
                                    <AccordionTrigger>Feature 3</AccordionTrigger>
                                    <AccordionContent>
                                        Tailwind CSS makes it easy to manage complex,
                                        state-dependent styles with conditional class names and the
                                        cn() utility function.
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        </TabsContent>

                        <TabsContent value="tab3" className="space-y-4">
                            <h2 className="text-2xl font-semibold mb-4">Advanced Options</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div
                                    className={cn(
                                        'p-6 rounded-lg border-2 bg-card transition-all duration-300',
                                        isActive &&
                                            'hover:-translate-y-2 hover:scale-105 hover:shadow-xl cursor-pointer'
                                    )}
                                >
                                    <h3 className="text-xl font-semibold mb-2">Performance</h3>
                                    <p className="text-muted-foreground">Optimized rendering</p>
                                </div>
                                <div
                                    className={cn(
                                        'p-6 rounded-lg border-2 bg-card transition-all duration-300',
                                        isActive &&
                                            'hover:-translate-y-2 hover:scale-105 hover:shadow-xl cursor-pointer'
                                    )}
                                >
                                    <h3 className="text-xl font-semibold mb-2">Security</h3>
                                    <p className="text-muted-foreground">Enhanced protection</p>
                                </div>
                                <div
                                    className={cn(
                                        'p-6 rounded-lg border-2 bg-card transition-all duration-300',
                                        isActive &&
                                            'hover:-translate-y-2 hover:scale-105 hover:shadow-xl cursor-pointer'
                                    )}
                                >
                                    <h3 className="text-xl font-semibold mb-2">Analytics</h3>
                                    <p className="text-muted-foreground">Real-time insights</p>
                                </div>
                            </div>
                        </TabsContent>
                    </Tabs>
                </main>
            </div>
        </div>
    )
}

export default App
