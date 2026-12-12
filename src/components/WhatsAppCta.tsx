import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappHref } from "@/lib/site";

const styles = {
  /** White text on dark green: for white and grey backgrounds. */
  green: "bg-green-ink text-white hover:bg-green-hover",
  /** Navy text on bright green: for navy backgrounds. */
  bright: "bg-green text-navy hover:bg-green-bright",
};

/** The page's one action: open a WhatsApp chat with the first message already typed. */
export function WhatsAppCta({
  children,
  variant = "green",
  size = "lg",
  className = "",
}: {
  children: React.ReactNode;
  variant?: keyof typeof styles;
  size?: "sm" | "lg";
  className?: string;
}) {
  const sizing = size === "lg" ? "gap-3 px-6 py-4 text-base sm:text-lg" : "gap-2 px-4 py-2.5 text-sm";
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-md font-bold transition-colors ${sizing} ${styles[variant]} ${className}`}
    >
      <WhatsAppIcon size={size === "lg" ? 24 : 18} className="shrink-0" />
      <span>{children}</span>
      <span className="sr-only"> (opens WhatsApp)</span>
    </a>
  );
}
