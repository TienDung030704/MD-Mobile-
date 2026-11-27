const BRANDS = [
  {
    name: "APPLE AUTHORIZED",
    color: "#7F9C8B",
    border: "hover:border-brandSage",
  },
  {
    name: "SAMSUNG GALAXY",
    color: "#688574",
    border: "hover:border-brandSage",
  },
  { name: "XIAOMI LEICA", color: "#D87D56", border: "hover:border-brandClay" },
  {
    name: "OPPO FIND SERIES",
    color: "#7F9C8B",
    border: "hover:border-brandSage",
  },
  { name: "VIVO ZEISS", color: "#688574", border: "hover:border-brandSage" },
  { name: "REALME GT PRO", color: "#D87D56", border: "hover:border-brandClay" },
  {
    name: "ASUS ROG PHONE",
    color: "#D87D56",
    border: "hover:border-brandClay",
  },
];

export function BrandMarquee() {
  return (
    <section
      id="brand-marquee-section"
      className="py-8 border-y border-black/10 dark:border-white/10 bg-surfaceDark/40 marquee-container overflow-hidden relative select-none"
    >
      <div className="max-w-container mx-auto px-4 mb-3.5 flex items-center justify-between">
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-textSecondary">
          Đối tác Flagship ủy quyền chính thức tại Việt Nam
        </span>
        <span className="text-xs font-mono text-brandMint flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-brandMint animate-ping"></span>
          100% Seal Chính Hãng VN/A
        </span>
      </div>

      <div className="marquee-track flex items-center gap-8">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-8 shrink-0">
            {BRANDS.map((b, idx) => (
              <div
                key={`${copy}-${idx}`}
                className={`brand-pill group glass-card px-8 py-3 rounded-2xl flex items-center gap-3 cursor-pointer transition-all duration-300 hover:scale-105 ${b.border}`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: b.color }}
                />
                <span className="font-display font-bold text-sm tracking-wider text-textSecondary group-hover:text-textPrimary transition-colors">
                  {b.name}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
