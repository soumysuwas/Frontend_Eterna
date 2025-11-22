export type TokenStatus = 'new' | 'final_stretch' | 'migrated';

export interface Token {
    id: string;
    name: string;
    symbol: string;
    image: string;
    price: number;
    priceChange24h: number;
    volume24h: number;
    marketCap: number;
    status: TokenStatus;
    createdAt: string; // ISO string
    holders: number;
    transactions: number;
}

export interface TokenUpdate {
    id: string;
    price?: number;
    volume24h?: number;
    holders?: number;
    transactions?: number;
}
