export function createNotifications() {
    return {
        items: [],

        add(message, type = 'success', duration = 5000) {
            const id = Date.now() + Math.random()

            const notification = {
                id,
                message,
                type,
                show: true,
            }

            this.items.push(notification)

            setTimeout(() => {
                this.remove(id)
            }, duration)
        },

        remove(id) {
            const index = this.items.findIndex(notification => notification.id === id)

            if (index === -1) {
                return
            }

            this.items[index].show = false

            setTimeout(() => {
                this.items.splice(index, 1)
            }, 300)
        },
    }
}