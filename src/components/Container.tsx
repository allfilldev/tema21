import type { ElementType, ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface ContainerProps {
  children: ReactNode
  className?: string
  as?: ElementType
}

/** Lebar maksimal 1240 px, padding samping 40 px (mobile 20 px). */
export function Container({ children, className, as: Tag = 'div' }: ContainerProps) {
  return <Tag className={cn('wrap', className)}>{children}</Tag>
}
