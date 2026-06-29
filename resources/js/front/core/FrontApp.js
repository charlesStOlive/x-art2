import { createNotifications } from '../modules/notifications'
import { formatCurrency, formatDate } from '../modules/formatters'

export function createFrontApp({ animations }) {
    const notifications = createNotifications()

    return {
        loading: false,

        notifications: notifications.items,

        init() {
            animations.init()

            window.addEventListener('front:notify', (event) => {
                this.addNotification(
                    event.detail.message,
                    event.detail.type,
                    event.detail.duration
                )
            })
        },

        addNotification(message, type = 'success', duration = 5000) {
            notifications.add(message, type, duration)
        },

        removeNotification(id) {
            notifications.remove(id)
        },

        triggerAnimation(selector, animationType = 'fade-in-up', delay = 0) {
            animations.play(selector, animationType, delay)
        },

        scrollTo(elementId) {
            const element = document.getElementById(elementId)

            if (!element) {
                return
            }

            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            })
        },

        async copyToClipboard(text) {
            try {
                await navigator.clipboard.writeText(text)

                this.addNotification('Copié dans le presse-papier', 'success', 2000)
            } catch {
                this.addNotification('Erreur lors de la copie', 'error', 2000)
            }
        },

        formatDate,
        formatCurrency,
    }
}