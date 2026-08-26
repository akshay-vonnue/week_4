export function formatDate(date, format) {
    if (!(date instanceof Date)) {
        return 'Invalid Date';
    }

    const months = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December']
    
    const day = String(date.getDate()).padStart(2, 0)
    const month = String(date.getMonth() + 1).padStart(2, 0)
    const year = date.getFullYear()
    const monthName = months[date.getMonth()]

    if (format === 'DD/MM/YYYY') {
        return `${day}/${month}/${year}`;
    }

    if (format === 'YYYY-MM-DD') {
        return `${year}-${month}-${day}`
    }

    if (format === 'Month DD, YYYY') {
        return `${monthName} ${day}, ${year}`
    }

    if (format === 'relative') {
        const diffTime = Math.abs(Date.now() - date.getTime())
        const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24))

        return `${diffDays} days ago`
    }

    return `Invalid Format`
}