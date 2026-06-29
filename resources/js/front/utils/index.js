export function debounce(callback, wait = 300) {
    let timeout = null

    return (...args) => {
        clearTimeout(timeout)

        timeout = setTimeout(() => {
            callback(...args)
        }, wait)
    }
}

export function throttle(callback, limit = 100) {
    let waiting = false

    return (...args) => {
        if (waiting) {
            return
        }

        callback(...args)

        waiting = true

        setTimeout(() => {
            waiting = false
        }, limit)
    }
}

export function generateId(prefix = '_') {
    return prefix + Math.random().toString(36).substring(2, 11)
}

export function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function isValidPhoneFR(phone) {
    return /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/.test(phone)
}

export function formatPhoneFR(phone) {
    const cleaned = phone.replace(/\D/g, '')
    const match = cleaned.match(/^(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})$/)

    return match ? match.slice(1).join(' ') : phone
}