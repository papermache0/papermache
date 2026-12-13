import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="mt-auto flex flex-col gap-4 border-t border-line py-12 md:flex-row md:items-center md:justify-between">
      <Image
        src="/papermache-wordmark.svg"
        alt="papermache"
        width={123}
        height={24}
        unoptimized
      />
      <p className="small text-ink-muted">© 2026 papermache</p>
    </footer>
  );
}
