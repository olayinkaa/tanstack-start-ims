import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(protected)/_admin/user/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/(protected)/_admin/user/"!</div>
}
