export function Skeleton({ width, height, radius = 'var(--radius-sm)' }: { width?: number | string; height: number | string; radius?: string }) {
  return (
    <div
      className="skeleton"
      style={{ width: width ?? '100%', height, borderRadius: radius }}
      aria-hidden="true"
    />
  )
}

export function ServiceCardSkeleton() {
  return (
    <div className="service-card skeleton-card" style={{ display: 'flex', flexDirection: 'row', gap: 12, padding: 10 }}>
      <Skeleton width={76} height={76} radius="var(--radius-md)" />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, justifyContent: 'center' }}>
        <Skeleton width="70%" height={14} />
        <Skeleton width="90%" height={11} />
        <Skeleton width="40%" height={12} />
      </div>
    </div>
  )
}
