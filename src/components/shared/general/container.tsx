import { cn } from '@/lib/utils'

interface IContainerProps {
  children: React.ReactNode
  className?: string
}

export function PageContainer({ children, className }: IContainerProps) {
  return (
    <div
      className={cn(
        // "mx-auto w-full max-w-(--page-width) px-5 py-5 sm:px-8 md:px-10 xl:px-4 2xl:max-w-7xl",
        'mx-auto w-full max-w-(--page-width) px-5 py-5 sm:px-8 md:px-5 2xl:px-10',
        className,
      )}
    >
      {children}
    </div>
  )
}

export default function TableContainer({
  children,
  className = '',
}: IContainerProps) {
  return (
    <section
      className={cn(
        'bg-background text-foreground m-0 rounded-lg p-5 shadow-sm',
        className,
      )}
    >
      {children}
    </section>
  )
}
