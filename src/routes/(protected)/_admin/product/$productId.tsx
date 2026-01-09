import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(protected)/_admin/product/$productId')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/(admin)/_admin/product/$productId"!</div>
}
