export function Brand({ href = '#inicio' }: { href?: string }) {
  return (
    <a className="brand" href={href} aria-label="Saif Web Studio, início">
      <span className="brand-symbol" aria-hidden="true">
        <svg viewBox="0 0 40 40" fill="none">
          <path d="M13 7h19l-4.5 7H10.2L13 7Z" fill="currentColor" />
          <path d="M11 16.5h13.7l3.3 6.9H7.5l3.5-6.9Z" fill="currentColor" />
          <path d="M21.5 26H8.9L5 33h19.6l3.5-7h-6.6Z" fill="currentColor" />
        </svg>
      </span>
      <span className="brand-name">Saif<span> Web Studio</span></span>
    </a>
  );
}
