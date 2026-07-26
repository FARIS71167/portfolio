import { siteConfig } from "@/config/site.config";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-content flex-col gap-2 px-5 font-mono text-[11.5px] text-ink-faint sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <span>
          © {year} {siteConfig.title.split("—")[0].trim()}
        </span>
        <span>Built with Next.js, Tailwind CSS & Framer Motion</span>
      </div>
    </footer>
  );
}
