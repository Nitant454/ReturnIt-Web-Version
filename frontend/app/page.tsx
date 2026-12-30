import Image from "next/image";
import Link from "next/link";

const rings = [540, 800, 1080, 1380];

const updates = [
  { text: "🔑 Keys found", style: "left-[11%] top-[24%] bg-[#ccf36b]" },
  { text: "👜 Bag returned", style: "right-[9%] top-[26%] bg-white" },
  { text: "📱 Phone matched", style: "bottom-[18%] left-[15%] bg-[#ff6b47]" },
  { text: "👛 Wallet claimed", style: "bottom-[21%] right-[12%] bg-[#ccf36b]" },
];

export default function HomePage() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#161a2b] text-white">
      {rings.map((size) => (
        <div
          key={size}
          className="pointer-events-none absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
          style={{ width: size, height: size }}
        />
      ))}

      <header className="relative flex items-center px-6 py-5 md:px-14">
        <div className="flex items-center gap-4 text-2xl font-extrabold tracking-wide">
          <Image
            src="/returnit_logo.png"
            alt="ReturnIt logo"
            width={58}
            height={58}
            className="object-contain"
          />
          RETURNIT
        </div>
      </header>

      {updates.map((update) => (
        <span
          key={update.text}
          className={`absolute hidden rounded-full px-5 py-3 text-sm font-bold text-[#161a2b] lg:block ${update.style}`}
        >
          {update.text}
        </span>
      ))}

      <section className="relative m-auto px-6 py-10 text-center">
        <h1 className="text-5xl font-bold leading-tight md:text-7xl lg:text-[min(6.7vw,12vh)]">
          Lost things
          <br />
          find their{" "}
          <span className="font-(family-name:--font-dm-serif) font-normal italic text-orange-500">
            way back.
          </span>
        </h1>

        <p className="mt-6 text-lg text-gray-400">
          A private, proof-based lost and found for your community.
        </p>

        <div className="mt-9 flex justify-center">
          <Link
            href="/signup"
            className="rounded-xl bg-[#ff6b47] px-8 py-4 font-bold text-[#161a2b] transition hover:bg-[#ff805f]"
          >
            Get started →
          </Link>
        </div>
      </section>
    </main>
  );
}
