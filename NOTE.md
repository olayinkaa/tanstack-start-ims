## Example

## Read more
flushSync from "react-dom"

<u>Great one</u>

```ts
 // 1. Use useLocation to get the current pathname
const { pathname } = useLocation();

//const router = useRouter();
router.navigate({ to: section.base });

// 
```

### Link
```tsx
import {Link} from  "@tanstack/router"

<Link to="/product/$productId" 
className="[&.active]:font-bold"
params={{productId: 2}}
activeProps={{
    className: "font-bold"
}}
activeOptions={{
    exact: true
}}
>
    Product Look ...
</Link>
```

```tsx
import {createFileRoute, notFound} from "@tanstack/react-router";
export const Route = createFileRoute("/contact-us")({
    component: RouteComponent,
    loader: async ()=> {
        const countries = await getCountries()
        return { countries }
    },
    pendingComponent: () => <div> Loading... </div>
})

export const Route = createFileRoute("/contact-us")({
    component: RouteComponent,
    loader: async ({param}: {country})=> {
        const cities = await getCities(country)
        if(cities.length === 0){
            throw notFound()
        }
        return { cities }
    },
    pendingComponent: () => <div> Loading... </div>,
    errorComponent: () => <div>Error...</div>,
    notFoundComponent: () => <div> Not Found Page </div>
})

function RouteComponent(){
    const { countries } = Route.useLoaderData()
    const { productId } = Route.useParams()
    return (
        <section>
            {/**   **/}
        </section>
    )
}
```

### Navigate Programmatically
```tsx
import {useNavigate} from "@tanstack/react-router"
const navigate = useNavigate({
    from: Route.fullPath
})

navigate({
    to: "/posts/$postId",
    params: {
        postId: 45
    }
})
```

## Middleware
```ts
import { createMiddleware } from "@tanstack/react-start";
import { getHeaders } from "@tanstack/react-start/server";
import { getSession } from "@/lib/auth-client";

export const authMiddleware = createMiddleware().server(async ({ next }) => {
  const { data: session } = await getSession({
    fetchOptions: {
      headers: getHeaders() as HeadersInit,
    },
  });
  return await next({
    context: {
      user: {
        id: session?.user?.id,
        name: session?.user?.name,
        image: session?.user?.image,
      },
    },
  });
});
```

### QueryOptions
```ts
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

// Usage Example:
const {data } = useQuery(communityQueries.detail('communityId123'));
const {data: communities} = useQuery(communityQueries.list({ page: 1, limit: 10 }));
```


```ts
export const Route = createFileRoute("/contact-us")({
    component: RouteComponent,
    loader: ({context}) => {
        context.queryClient.ensureQueryData(communityQueries.list())
    }
    pendingComponent: () => <div> Loading... </div>
})
```

## Search Params
```ts
const productSearchSchema = z.object({
    
})
```