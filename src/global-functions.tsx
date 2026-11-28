export const formatDate = ( value: string | Date, format: 'date' | 'time' | 'datetime' = 'date'): string => {
    
    if (!value) return '';

    const date = new Date(value);

    if (isNaN(date.getTime())) return '';

    switch (format) {
        case 'date':
            return date.toLocaleDateString('en-IN');

        case 'time':
            return date.toLocaleTimeString('en-IN');

        case 'datetime':
            return date.toLocaleString('en-IN');

        default:
            return '';
    }
};