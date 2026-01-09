import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(protected)/_admin/invoice/$invoiceId')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/(protected)/_admin/invoice/$invoiceId"!</div>
}
