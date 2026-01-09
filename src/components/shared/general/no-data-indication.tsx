import { noIndicationData } from '@/lib/data';
import { cn } from '@/lib/utils';
import Typography from '@/components/ui/typography';

interface NoDataIndicationProps {
  noDataClassName?: string;
  noDataText: keyof typeof noIndicationData;
}

export default function NoDataIndication({
  noDataClassName: className = '',
  noDataText = 'invoice',
}: NoDataIndicationProps) {
  const data = noIndicationData[noDataText];
  return (
    <div
      className={cn(
        'flex h-125 flex-col items-center justify-center gap-2 text-center',
        className,
      )}
    >
      <div className="mb-5">
        <img src={data.image} alt="banner" width={50} height={50} />
      </div>
      <Typography size="pmd" variant="grey" weight="medium">
        {data.title}
      </Typography>
      <Typography size="pmd" variant="grey" className="max-w-xs">
        {data.description}
      </Typography>
    </div>
  );
}
