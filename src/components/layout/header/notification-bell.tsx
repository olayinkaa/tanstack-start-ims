import { Bell } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export default function NotificationBell() {
  return (
    <div className="relative self-center">
      <Bell
        size={24}
        stroke="var(--color-primary)"
        fill="var(--color-primary)"
      />
      <Badge
        variant="default"
        className={cn(
          'absolute -top-2 left-3 size-3.75 rounded-full text-[10px]',
          'bg-[#F13427]! font-semibold text-white!',
        )}
      >
        99
      </Badge>
    </div>
  );
}
