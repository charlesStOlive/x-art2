export async function submitJson(url, data, method = 'POST') {
    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content

    const response = await fetch(url, {
        method,
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            ...(csrfToken ? { 'X-CSRF-TOKEN': csrfToken } : {}),
        },
        body: JSON.stringify(data),
    })

    const result = await response.json().catch(() => ({}))

    if (!response.ok) {
        const error = new Error(result.message || 'Une erreur est survenue')

        error.status = response.status
        error.errors = result.errors || {}

        throw error
    }

    return result
}