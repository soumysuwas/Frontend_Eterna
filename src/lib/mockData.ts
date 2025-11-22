import { Token } from "@/types/token";

export const generateMockTokens = (count: number = 50): Token[] => {
    const statuses: ('new' | 'final_stretch' | 'migrated')[] = ['new', 'final_stretch', 'migrated'];

    return Array.from({ length: count }).map((_, i) => {
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        const price = Math.random() * 100;

        return {
            id: `token-${i + 1}`,
            name: `Token ${i + 1}`,
            symbol: `TKN${i + 1}`,
            image: `https://api.dicebear.com/7.x/shapes/svg?seed=${i}`,
            price,
            priceChange24h: (Math.random() * 20) - 10, // -10% to +10%
            volume24h: Math.floor(Math.random() * 1000000),
            marketCap: Math.floor(Math.random() * 10000000),
            status,
            createdAt: new Date(Date.now() - Math.floor(Math.random() * 1000000000)).toISOString(),
            holders: Math.floor(Math.random() * 5000),
            transactions: Math.floor(Math.random() * 10000),
        };
    });
};

export const MOCK_TOKENS = generateMockTokens(50);
