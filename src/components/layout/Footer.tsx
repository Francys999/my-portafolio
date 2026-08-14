import Link from "next/link";
import { microcopy, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="label-micro text-dust">
          © {new Date().getFullYear()} {site.name}
        </p>

        <p className="label-micro text-dust">{microcopy.footer}</p>

        <Link href="/#index" className="label-micro text-ash link-draw">
          Back to top ↑
        </Link>
      </div>
    </footer>
  );
}
