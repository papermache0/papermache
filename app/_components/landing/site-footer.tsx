import Image from "next/image";
import { container } from "./section";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className={`${container} flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between`}>
        <Image
          src="/papermache-wordmark.svg"
          alt="Papermache"
          width={113}
          height={22}
          unoptimized
        />
        <p className="text-[13px] text-fg-muted">© 2026 Papermache</p>
      </div>
    </footer>
  );
}
