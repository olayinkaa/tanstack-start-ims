import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(protected)/_admin/product/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/(admin)/_admin/product/"!</div>
}
