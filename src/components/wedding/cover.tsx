"use client";

import { useEffect, useState } from "react";

type CoverProps = {
  /** "cover" = sampul dengan undangan tamu, "opening" = isi setelah buka undangan */
  mode?: "cover" | "opening";
  /** Dipanggil saat tombol "Buka Undangan" ditekan (hanya mode cover) */
  onOpen?: () => void;
};

export function Cover({ mode = "cover", onOpen }: CoverProps) {
  const isOpening = mode === "opening";
  const [guestName, setGuestName] = useState<string | null>(null);

  useEffect(() => {
    if (isOpening) return;
    // Baca query param ?to=CODE dari URL
    const params = new URLSearchParams(window.location.search);
    const code = params.get("to");
    if (!code) return;

    // Cari nama tamu berdasarkan code
    fetch("/api/guests", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data.ok && Array.isArray(data.data)) {
          const guest = data.data.find(
            (g: { code: string; name: string }) =>
              g.code.toUpperCase() === code.toUpperCase()
          );
          if (guest) setGuestName(guest.name);
        }
      })
      .catch(() => {});
  }, [isOpening]);

  return (
    <section
      id={isOpening ? "opening" : "cover"}
      aria-label={
        isOpening
          ? "Pembuka undangan pernikahan Muis dan Ocha"
          : "Sampul undangan pernikahan Muis dan Ocha"
      }
      className={`relative flex flex-col overflow-hidden bg-[#0A183F] text-white ${
        isOpening ? "min-h-[55vh] justify-center" : "min-h-dvh"
      }`}
    >
      {/* Gradasi gelap di bagian atas */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[30vh] bg-[linear-gradient(180deg,rgba(10,24,63,0.62)_0%,rgba(10,24,63,0.3)_55%,rgba(10,24,63,0)_100%)]"
      />

      {/* Gradasi biru di bawah, menyatu dengan section berikutnya */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[46vh] bg-[linear-gradient(180deg,rgba(10,24,63,0)_0%,rgba(13,30,80,0.5)_40%,rgba(10,24,63,0.94)_75%,#0A183F_100%)]"
      />

      {/* Judul — hanya di Slide 1 (mode cover) */}
      {!isOpening ? (
        <header className="relative z-30 px-6 pt-[41vh] text-center">
          <p className="anim-fade-down text-[11px] font-medium tracking-[0.42em] uppercase text-white/90 sm:text-sm [animation-delay:100ms]">
            The Wedding Of
          </p>
          <h1 className="anim-fade-down mt-4 font-script text-5xl leading-[1.15] text-white sm:text-6xl md:text-7xl [animation-delay:250ms]">
            Muis &amp; Ocha
          </h1>
          <p className="anim-fade-down mt-4 text-[11px] font-light tracking-[0.32em] uppercase text-white/85 sm:text-sm [animation-delay:400ms]">
            Selasa, 16 Maret 2027
          </p>
        </header>
      ) : null}

      {isOpening ? (
        /* Slide 2: Ayat pembuka (QS. Ar-Rum: 21) tepat di tengah */
        <div className="anim-fade-up relative z-30 my-auto px-6 py-16 text-center [animation-delay:850ms]">
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic text-base leading-[2.2] text-white sm:text-2xl sm:leading-[1.95]"
          >
            وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ
          </p>
          <p className="mx-auto mt-5 max-w-xl text-xs font-light leading-relaxed text-white/85 sm:text-sm">
            &ldquo;Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia
            menciptakan pasangan-pasangan untukmu dari jenismu sendiri agar
            kamu merasa tenteram kepadanya. Dia menjadikan di antaramu rasa
            cinta dan kasih sayang. Sesungguhnya pada yang demikian itu
            benar-benar terdapat tanda-tanda bagi kaum yang berpikir.&rdquo;
          </p>
          <p className="anim-fade-up mt-5 text-[11px] font-medium tracking-[0.3em] uppercase text-white/90 [animation-delay:1100ms] sm:text-xs">
            (QS. Ar-Rum: 21)
          </p>
        </div>
      ) : (
        /* Slide 1: Undangan tamu + tombol */
        <div className="anim-fade-up relative z-30 mt-auto px-6 text-center [animation-delay:850ms]">
          <p className="text-sm font-light text-white/85">Kepada Yth;</p>
          <p className="mt-0.5 text-sm font-light text-white/85">
            Bapak/Ibu/Saudara/i
          </p>
          <p className="mt-1.5 text-lg font-semibold md:text-xl">
            {guestName || "Tamu Undangan"}
          </p>
          <p className="mt-0.5 text-sm font-light text-white/85">Di Tempat</p>
          <button
            type="button"
            onClick={onOpen}
            aria-label="Buka undangan pernikahan Muis dan Ocha"
            className="mt-7 mb-[max(3rem,env(safe-area-inset-bottom))] inline-block cursor-pointer rounded-full border border-white/40 bg-white/10 px-10 py-3.5 text-xs font-medium tracking-[0.3em] uppercase backdrop-blur-sm transition-all duration-300 hover:border-white/70 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-white/70"
          >
            Buka Undangan
          </button>
        </div>
      )}
    </section>
  );
}
