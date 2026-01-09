export function formatToNaira(amount: number) {
    if (typeof amount !== 'number') {
        throw new Error('Invalid amount, expected a number');
    }

    return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
    }).format(amount);
}

export function delay(seconds: number) {
    return new Promise((resolve) => {
        setTimeout(resolve, seconds * 1000); // Convert seconds to milliseconds
    });
}

export const formatDate = (dateString: string) => {
    const date = new Date(dateString);

    const day = String(date.getDate()).padStart(2, '0');
    const month = date.toLocaleString('en-US', { month: 'long' });
    const year = date.getFullYear();

    return `${day} ${month}, ${year}`;
};