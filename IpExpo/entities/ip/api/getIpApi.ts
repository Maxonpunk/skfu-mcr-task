export async function getIpApi(): Promise<string> {
    try {
        const response = await fetch('https://api.ipify.org?format=json');

        if (!response.ok) {
            throw new Error('Не удалось загрузить IP');
        }

        const data: { ip: string } = await response.json();
        return data.ip;
    } catch (error) {
        throw new Error('Ошибка сети или сервера');
    }
}