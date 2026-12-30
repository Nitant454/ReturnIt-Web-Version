import Image from "next/image";

export default function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-[#161a2b] lg:grid lg:h-screen lg:grid-cols-[3fr_2fr] lg:overflow-hidden">
      <section className="relative hidden h-screen flex-col overflow-hidden px-10 py-[4vh] text-white lg:flex">
        <div className="absolute -right-24 top-[7%] size-80 rounded-full border-[44px] border-red-400/20" />
        <div className="absolute -left-28 bottom-[6%] size-80 rounded-full border-[44px] border-green-400/20" />

        <div className="relative flex items-center gap-3 font-bold">
          <Image src="/returnit_logo.png" alt="ReturnIt logo" width={56} height={56} />
          RETURNIT
        </div>

        <p className="relative mt-[4vh] text-xs font-bold text-[#ccf36b]">----- A SECOND CHANCE FOR LOST THINGS</p>
        <h1 className="relative mt-[2vh] text-[min(4.2vw,8vh)] font-bold leading-tight">
          Find what{" "}
          <span className="font-(family-name:--font-dm-serif) font-normal italic text-orange-500">matters.</span>
        </h1>
        <p className="relative mt-[1.5vh] max-w-xl text-sm font-semibold leading-7 text-gray-400">
          The community - powered lost and found where every claim is private, every match is
          thoughtful, and every return feels good.
        </p>

        {/* bag and floating cards */}
        <div className="relative ml-[10%] mt-[5vh] aspect-[457/318] w-[min(32vw,54vh)]">
          <Image src="/bag.png" alt="Black duffel bag" width={457} height={318} className="h-full w-full rounded-3xl object-cover" />
          <p className="absolute bottom-[10%] left-[9%] text-xs font-bold">THINGS FIND THEIR WAY BACK.</p>
          <span className="absolute -right-[30%] top-[4%] text-[10px] font-bold text-gray-500">NO. 01 - RETURNIT</span>

          <div className="absolute -left-[12%] top-[16%] flex aspect-square w-[22%] flex-col items-center justify-center rounded-full bg-[#ccf36b] text-[#161a2b]">
            <span className="text-lg leading-none">✪</span>
            <span className="text-[10px] font-bold">FOUND</span>
          </div>

          <div className="absolute -bottom-[1%] -right-[30%] flex w-[44%] min-w-44 rotate-[5deg] items-center gap-3 rounded-xl bg-white px-3 py-4 shadow-xl">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-green-100 text-green-600">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </span>
            <div className="leading-tight">
              <p className="text-[9px] font-bold text-gray-400">BUILT ON TRUST</p>
              <p className="mt-1 text-xs font-bold text-[#161a2b]">Proof, kept<br />private</p>
            </div>
          </div>
        </div>

        <div className="relative mt-auto flex items-end justify-between text-[10px] font-bold text-gray-500">
          <p>Privacy-first ownership verification</p>
          <p>2026 RETURNIT</p>
        </div>
      </section>

      <section className="flex min-h-screen bg-[#f2efe8] p-8 text-[#161a2b] lg:h-screen lg:min-h-0 lg:overflow-y-auto lg:rounded-l-2xl">
        <div className="m-auto w-full max-w-sm">{children}</div>
      </section>
    </main>
  );
}