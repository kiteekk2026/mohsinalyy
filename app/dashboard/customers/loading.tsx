import { InvoicesTableSkeleton } from '@/app/ui/skeletons';

export default function Loading() {
  return (
    <div>
      <h1 className="mb-8 text-xl md:text-2xl">Loading customers...</h1>
      <InvoicesTableSkeleton />
    </div>
  );
}
