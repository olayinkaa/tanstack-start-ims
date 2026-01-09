import { useLocation, useRouter } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Typography from '@/components/ui/typography';

type SectionConfig = {
  base: string;
  title: string;
  allowBack?: boolean;
};

const SECTIONS: Array<SectionConfig> = [
  { base: '/dashboard', title: 'Dashboard', allowBack: false },
  { base: '/product', title: 'Product', allowBack: true },
  { base: '/invoice', title: 'Invoice', allowBack: true },
  { base: '/user', title: 'User Management', allowBack: true },
  { base: '/profile', title: 'Profile', allowBack: false },
  { base: '/reporting', title: 'Reporting', allowBack: false },
  { base: '/settings', title: 'Settings', allowBack: false },
];

export default function HeaderTitle() {
  // 1. Use useLocation to get the current pathname
  const { pathname } = useLocation();
  const router = useRouter();

  const section = SECTIONS.find(
    ({ base }) => pathname === base || pathname.startsWith(`${base}/`),
  );

  if (!section) return null;

  const isBaseRoute = pathname === section.base;
  const showBackButton = section.allowBack && !isBaseRoute;

  const handleBack = () => {
    // 2. Use router.navigate for programmatic navigation
    // You can also use router.history.back() if you want browser-level "back"
    router.navigate({ to: section.base });
  };

  return (
    <div className="flex items-center gap-2 px-4 py-3">
      {showBackButton && (
        <Button
          variant="ghost"
          size="icon"
          onClick={handleBack}
          className="h-8 w-8"
          aria-label="Go back"
        >
          <ArrowLeft className="text-primary h-5 w-5" />
        </Button>
      )}

      <Typography variant="primary" weight="bold" size="h3">
        {section.title}
      </Typography>
    </div>
  );
}
