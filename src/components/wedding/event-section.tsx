"use client";

/**
 * Section 4 — Jadwal Acara (Akad & Resepsi).
 *
 * Latar: gradasi biru tua (selaras dengan Cover & CoupleSection).
 */

export function EventSection() {
  return (
    <section
      id="event"
      aria-label="Jadwal acara Akad dan Resepsi"
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[#0A183F] px-5 text-white sm:px-6"
    >
      {/* === Latar Gradasi Biru === */}
      {/* Gradasi biru dasar */}
      <div
        aria-hidden
        className="absolute inset-0 z-0 bg-[linear-gradient(180deg,#0A183F_0%,#1E3B8C_38%,#132B66_70%,#0A183F_100%)]"
      />

      {/* Cahaya lembut di tengah */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 z-[1] h-[52vh] w-[88vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(78,124,236,0.28),rgba(78,124,236,0)_75%)]"
      />

      {/* Gradien brush di batas atas — menyatu dengan dasar gelap section 3 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-[30vh] bg-[linear-gradient(180deg,#0A183F_0%,rgba(10,24,63,0.65)_45%,rgba(10,24,63,0)_100%)]"
      />

      {/* Fade bawah — menyatu dengan section berikutnya */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[25vh] bg-[linear-gradient(180deg,rgba(10,24,63,0)_0%,#0A183F_100%)]"
      />

      {/* === Konten === */}
      <div className="relative z-10 w-full max-w-md">
        {/* Cover card putih berbentuk capsule — lapisan depan, opacity 92% */}
        <div className="relative mx-auto w-full max-w-[290px] rounded-full bg-white/92 px-7 py-14 text-center shadow-[0_24px_60px_-15px_rgba(8,18,48,0.65)] sm:max-w-[300px] sm:py-16">
          {/* === Bagian atas: Akad === */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#3a4a78]">
              Acara
            </p>
            <h3 className="mt-1 font-script text-4xl leading-tight text-[#132B66] sm:text-[2.75rem]">
              Akad
            </h3>
            <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#3a4a78]">
              15 Maret 2027
            </p>
            <p className="mt-1.5 text-sm font-semibold text-[#1c2a52]">
              08.00 &ndash; selesai
            </p>
            <p className="mt-2 text-[11px] font-medium leading-relaxed text-[#3a4a78]">
              Desa Sungai Toman RT 001 RW 003,
              <br />
              Kec. Salatiga, Dusun Taman Sari
            </p>
          </div>

          {/* === Garis tengah pembatas (dengan ornamen diamond) === */}
          <div
            aria-hidden
            className="relative my-8 flex items-center justify-center"
          >
            <div className="h-px w-3/4 bg-[linear-gradient(90deg,transparent,rgba(19,43,102,0.4),transparent)]" />
            <span className="absolute h-1.5 w-1.5 rotate-45 bg-[#132B66]/55" />
          </div>

          {/* === Bagian bawah: Resepsi === */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#3a4a78]">
              Acara
            </p>
            <h3 className="mt-1 font-script text-4xl leading-tight text-[#132B66] sm:text-[2.75rem]">
              Resepsi
            </h3>
            <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#3a4a78]">
              16 Maret 2027
            </p>
            <p className="mt-1.5 text-sm font-semibold text-[#1c2a52]">
              08.00 &ndash; 12.00
            </p>
            <p className="mt-2 text-[11px] font-medium leading-relaxed text-[#3a4a78]">
              Desa Sungai Toman RT 001 RW 003,
              <br />
              Kec. Salatiga, Dusun Taman Sari
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
