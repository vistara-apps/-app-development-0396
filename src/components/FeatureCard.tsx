import React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { clsx } from 'clsx'

const cardVariants = cva(
  'card p-6 transition-all duration-300',
  {
    variants: {
      variant: {
        default: 'hover:shadow-lg',
        highlighted: 'ring-2 ring-accent ring-opacity-50 bg-accent/5',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

interface FeatureCardProps extends VariantProps<typeof cardVariants> {
  children: React.ReactNode
  className?: string
}

export default function FeatureCard({ variant, className, children }: FeatureCardProps) {
  return (
    <div className={clsx(cardVariants({ variant }), className)}>
      {children}
    </div>
  )
}