"use client";

import Image from "next/image";

/**
 * Section 3 — Profil Mempelai (Versi Gambar).
 *
 * Susunan (atas → bawah):
 *  1. Gambar Bismillah
 *  2. Kalimat "Maha Suci Allah ..."
 *  3. Gambar profil mempelai (/images/SLIDE3NEW.png)
 */

export function CoupleSection() {
  return (
    <section
      id="couple"
      aria-label="Profil mempelai Abdul Muis dan Rosanti"
      className="relative flex min-h-dvh flex-col items-center overflow-hidden px-5 py-16 text-white sm:px-6 sm:py-20"
    >
      {/* === Latar (gradasi biru tua polos) === */}
      {/* Gradasi biru dasar */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,#2B51B0_0%,#1E3B8C_36%,#132B66_68%,#0A183F_100%)]"
      />

      {/* Cahaya lembut di tengah */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[44%] left-1/2 z-[2] h-[52vh] w-[88vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(78,124,236,0.28),rgba(78,124,236,0)_75%)]"
      />

      {/* Gradien brush di batas atas — menyatu dengan dasar gelap section 2 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-[42vh] bg-[linear-gradient(180deg,#0A183F_0%,rgba(10,24,63,0.94)_18%,rgba(10,24,63,0.7)_38%,rgba(10,24,63,0.35)_62%,rgba(10,24,63,0.1)_82%,rgba(10,24,63,0)_100%)]"
      />

      {/* Fade bawah agar menyatu dengan section berikutnya */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[22vh] bg-[linear-gradient(180deg,rgba(10,24,63,0)_0%,rgba(10,24,63,0.85)_100%)]"
      />

      {/* === Konten === */}
      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center">
        {/* 1. Gambar Bismillah */}
        <Image
          src="/images/bismillah-new.png"
          alt="Bismillahirrahmanirrahim"
          width={869}
          height={287}
          className="anim-fade-in h-auto w-[78%] max-w-[300px] object-contain [filter:drop-shadow(0_4px_14px_rgba(0,0,0,0.35))]"
        />

        {/* 2. Kalimat pujian */}
        <p className="anim-fade-up mt-5 max-w-sm text-center text-[12.5px] font-light leading-[1.85] text-white/90 [animation-delay:150ms] sm:text-sm sm:leading-relaxed">
          Maha Suci Allah yang telah menciptakan makhluk-nya
          berpasang-pasangan. Ya Allah semoga ridho-Mu tercurah mengiringi
          pernikahan kami.
        </p>

        {/* 3. Gambar pengganti data mempelai */}
        <div className="anim-fade-up mt-9 w-full [animation-delay:300ms]">
          <Image
            src="/images/SLIDE3NEW.png"
            alt="Profil mempelai Abdul Muis dan Rosanti"
            width={1080}
            height={1920}
            className="mx-auto h-auto w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}
