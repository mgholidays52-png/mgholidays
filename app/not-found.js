export default function NotFound() {
  return (
    <div className="min-h-[60vh] grid place-items-center px-4 text-center">
      <div>
        <div className="font-serif text-6xl font-bold text-primary">404</div>
        <p className="mt-3 text-muted-foreground">The page you&apos;re looking for has drifted off the map.</p>
        <a href="/" className="btn-gold mt-6">Back to Home</a>
      </div>
    </div>
  );
}
