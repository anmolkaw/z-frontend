function LoadingSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="card h-28 bg-canvas-card/70" />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card h-80 bg-canvas-card/70" />
        <div className="card h-80 bg-canvas-card/70" />
      </div>

      <div className="card h-72 bg-canvas-card/70" />
    </div>
  );
}

export default LoadingSkeleton;
