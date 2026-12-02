export const formatDateToString = ( value: string | Date, format: 'date' | 'time' | 'datetime' | 'input' = 'date'): string => {
    
    if (!value) return '';

    const date = new Date(value);

    switch (format) {
        case 'date':
            return date.toLocaleDateString('en-IN');

        case 'time':
            return date.toLocaleTimeString('en-IN');

        case 'datetime':
            return date.toLocaleString('en-IN');

        case 'input':
            return date.toISOString().split('T')[0];
        
        default:
            return '';
    }
};

export const formatStringToDate = (value: string): Date => {

    const date = new Date(value);

    return date
};