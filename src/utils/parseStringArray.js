export function parseStringArray(value) {
    if (Array.isArray(value)) {
        return value
    }

    if (typeof value !== 'string' || value.trim() === '') {
        return []
    }

    try {
        const parsed = JSON.parse(value)

        if (Array.isArray(parsed)) {
            return parsed
        }
    } catch {
        return [value]
    }

    return [value]
}
