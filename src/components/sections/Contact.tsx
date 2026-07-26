import { Mail, Phone, Linkedin, Github } from "lucide-react";
import { contact } from "@/data/contact";
import { siteConfig } from "@/config/site.config";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";

export default function Contact() {
  const { linkedin, github, behance } = siteConfig.socialLinks;

  return (
    <section id="contact" className="bg-ink py-24 text-paper sm:py-32">
      <Container>
        <Reveal>
          <div className="mb-5 flex items-center gap-2.5 font-mono text-[12.5px] uppercase tracking-[0.14em] text-blueprint">
            <span className="inline-block h-px w-5 bg-blueprint" />
            Sheet A-900 / Contact
          </div>
          <h2 className="max-w-2xl font-display text-[clamp(34px,6vw,60px)] font-bold leading-[1.05]">
            Let&apos;s talk about your next building.
          </h2>
          <p className="mt-5 max-w-lg text-[17px] text-paper/65">
            Open to opportunities with architecture practices, design studios, and freelance
            clients.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 grid gap-px overflow-hidden border border-paper/15 bg-paper/15 sm:grid-cols-3">
            <ContactCell icon={<Phone size={16} />} label="Phone" href={`tel:${contact.phone}`}>
              {contact.phoneDisplay}
            </ContactCell>
            <ContactCell icon={<Mail size={16} />} label="Email" href={`mailto:${contact.email}`}>
              {contact.email}
            </ContactCell>
            {linkedin ? (
              <ContactCell icon={<Linkedin size={16} />} label="LinkedIn" href={linkedin}>
                View profile
              </ContactCell>
            ) : (
              <ContactCell icon={<Linkedin size={16} />} label="LinkedIn" href="#">
                Add your profile URL
              </ContactCell>
            )}
          </div>
        </Reveal>

        {(github || behance) && (
          <div className="mt-6 flex gap-4">
            {github && (
              <a href={github} className="inline-flex items-center gap-2 text-sm text-paper/70 hover:text-accent">
                <Github size={15} /> GitHub
              </a>
            )}
          </div>
        )}

        <div className="mt-16 flex flex-col gap-2 border-t border-paper/15 pt-6 font-mono text-[11.5px] text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {siteConfig.title.split("—")[0].trim()}</span>
          <span>Sheet A-900 · Rev 01 · {contact.location}</span>
        </div>
      </Container>
    </section>
  );
}

function ContactCell({
  icon,
  label,
  href,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} className="group bg-ink p-7 transition hover:bg-[#18304f]">
      <span className="mb-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-blueprint">
        {icon} {label}
      </span>
      <span className="block text-[17px] font-medium group-hover:text-accent">{children}</span>
    </a>
  );
}
