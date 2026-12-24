const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mvzbnppy';

/** Sends form data to Formspree. Returns false if it could not be delivered. */
export async function submitToFormspree(data: Record<string, string>): Promise<boolean> {
    try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(data),
        });
        return response.ok;
    } catch {
        return false;
    }
}
