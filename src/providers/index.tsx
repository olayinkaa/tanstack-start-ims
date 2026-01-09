import { ChildrenProps } from '@/types/base'
import { Toaster } from '@/components/ui/sonner'

export default function RootProvider({ children }: ChildrenProps) {
  return (
    <>
      {children}
      <Toaster richColors />
    </>
  )
}
