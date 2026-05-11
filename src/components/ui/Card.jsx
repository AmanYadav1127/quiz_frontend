import { cn } from '../../utils/cn';

export function Card({ className, children, ...props }) {
  return (
    <div
      className={cn(
        'glass-card rounded-2xl border border-border/50 bg-surface/40 p-6 backdrop-blur-xl',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
