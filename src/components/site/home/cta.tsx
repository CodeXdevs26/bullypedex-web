import { PawPrint } from "../paw-print";

/** Closing statement (Figma 44986:4770). */
export function HomeCta() {
  return (
    <section className="relative overflow-hidden">
      <PawPrint className="absolute top-1/2 right-[8%] hidden w-[110px] -translate-y-1/2 rotate-12 opacity-80 md:block" />
      <div className="container-site relative flex flex-col items-center gap-4 py-16 text-center md:pt-10 md:pb-24">
        <h2 className="text-[30px] leading-[1.1] font-bold tracking-[-0.02em] text-ink md:text-[40px]">
          Be Part of a Stronger Future
          <br />
          for the Breed
        </h2>
        <p className="max-w-[520px] text-base leading-[1.3] text-[#231f20] md:text-xl">
          Register your dog today and receive official registration paperwork
          from Bully Pedex
        </p>
      </div>
    </section>
  );
}
