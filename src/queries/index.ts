import { queryOptions } from '@tanstack/react-query';

export const communityQueries = {
    all: ['communities'],
    list: (filters: any) => {
        return queryOptions({
            queryKey: [...communityQueries.all, 'list', filters],
            queryFn: async () => {
                const params = new URLSearchParams(filters).toString();
                const res = await fetch(
                    `http://localhost:2026/api/communities?${params}`,
                );
                if (!res.ok) {
                    throw new Error('Failed to fetch communities');
                }
                return res.json();
            },
        });
    },
    detail: (communityId: string) => {
        return queryOptions({
            queryKey: [...communityQueries.all, 'detail', communityId],
            queryFn: async () => {
                const res = await fetch(
                    `http://localhost:2026/api/communities/${communityId}`,
                );
                if (!res.ok) {
                    throw new Error('Failed to fetch community details');
                }
                return res.json();
            },
        });
    },
};

export const productQueries = {
    key: ['products'],
};

export const merchantQueries = {
    key: ['merchants'],
};














// Usage Example:
// const {data } = useQuery(communityQueries.detail('communityId123'));
// const {data: communities} = useQuery(communityQueries.list({ page: 1, limit: 10 }));
/**
 * 
    const { data, isLoading } = useQuery(
        paymentCategoryQueries.list(fetchDataOptions),
    );
    const { data, isLoading } = useQuery({
        ...paymentCategoryQueries.list(fetchDataOptions),
        select: (data) => data.categories,
    });

 */
