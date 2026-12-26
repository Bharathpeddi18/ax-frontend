export const formatGMTDateTime = (value?: Date | string, dateOnly = false) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';

  if (dateOnly) {
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      timeZone: 'Asia/Kolkata',
    });
  }

  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  });
};

export const formatStringToDate = (value: string): Date => {

    const date = new Date(value);

    return date
};

export const returnDashesIfNull = (data: any) => {
  return data ? data : '--'
}