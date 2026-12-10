import type { StatusKelulusan } from '@/services/nilai'
import { cn } from '@/utils/cn'
import { STATUS_KELULUSAN_CLASS, STATUS_KELULUSAN_LABEL } from '@/utils/nilai'

interface KelulusanBadgeProps {
  status: StatusKelulusan
  className?: string
}

export function KelulusanBadge({ status, className }: KelulusanBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-semibold',
        STATUS_KELULUSAN_CLASS[status],
        className,
      )}
    >
      {STATUS_KELULUSAN_LABEL[status]}
    </span>
  )
}
