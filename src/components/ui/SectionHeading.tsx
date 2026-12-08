import { Wristband } from "@/components/brand/Wristband";

type Props = {
  id: string;
  eyebrow?: string;
  title: string;
  /** Frasa di dalam title yang diberi penekanan. */
  accent?: string;
  accentStyle?: "serif" | "grad";
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
  children?: React.ReactNode;
};

/** Pecah judul menjadi [sebelum, aksen, sesudah]. */
export function splitAccent(title: string, accent?: string): [string, string, string] {
  if (!accent) return [title, "", ""];
  const i = title.indexOf(accent);
  if (i < 0) return [title, "", ""];
  return [title.slice(0, i), accent, title.slice(i + accent.length)];
}

export function Accent({ children, style = "serif" }: { children: React.ReactNode; style?: "serif" | "grad" }) {
  if (style === "grad") return <span className="grad-text">{children}</span>;
  return <span className="font-serif font-normal tracking-normal italic">{children}</span>;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  accent,
  accentStyle = "serif",
  tone = "light",
  align = "left",
  className = "",
  children,
}: Props) {
  const [a, b, c] = splitAccent(title, accent);
  const dark = tone === "dark";
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-[44rem] ${className}`}>
      {eyebrow && <Wristband tone={tone}>{eyebrow}</Wristband>}
      <h2 id={id} className={`text-h2 ${eyebrow ? "mt-5" : ""} ${dark ? "text-white" : ""}`}>
        {a}
        {b && <Accent style={dark ? "serif" : accentStyle}>{b}</Accent>}
        {c}
      </h2>
      {children}
    </div>
  );
}
