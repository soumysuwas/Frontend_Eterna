import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { Token, TokenUpdate } from '@/types/token';
import { MOCK_TOKENS } from '@/lib/mockData';

const fetchTokens = async (): Promise<Token[]> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return MOCK_TOKENS;
};

export const useTokenData = () => {
    const queryClient = useQueryClient();

    const { data: tokens, isLoading, error } = useQuery({
        queryKey: ['tokens'],
        queryFn: fetchTokens,
    });

    useEffect(() => {
        if (!tokens) return;

        const interval = setInterval(() => {
            // Simulate updates for 10% of tokens
            const numberOfUpdates = Math.ceil(tokens.length * 0.1);
            const updates: TokenUpdate[] = [];

            for (let i = 0; i < numberOfUpdates; i++) {
                const randomIndex = Math.floor(Math.random() * tokens.length);
                const token = tokens[randomIndex];
                const newPrice = token.price * (1 + (Math.random() * 0.02 - 0.01)); // +/- 1% change

                updates.push({
                    id: token.id,
                    price: newPrice,
                    volume24h: token.volume24h + Math.floor(Math.random() * 1000),
                });
            }

            // Optimistically update the cache
            queryClient.setQueryData(['tokens'], (oldTokens: Token[] | undefined) => {
                if (!oldTokens) return oldTokens;

                return oldTokens.map((t) => {
                    const update = updates.find((u) => u.id === t.id);
                    if (update) {
                        return { ...t, ...update };
                    }
                    return t;
                });
            });

        }, 2000); // Update every 2 seconds

        return () => clearInterval(interval);
    }, [tokens, queryClient]);

    return { tokens, isLoading, error };
};
