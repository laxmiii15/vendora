
import Link from 'next/link';

export function PromoBanner() {
  return (
    <section className="relative my-16 overflow-hidden bg-[#eeeae5] px-8 py-14 sm:px-14 sm:py-20">
      <div className="relative z-10 max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
          The Vendora Edit
        </p>

        <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-zinc-900 sm:text-5xl">
          Find pieces that feel like you.
        </h2>

        <p className="mt-4 max-w-md text-sm leading-6 text-zinc-600">
          Discover everyday essentials and statement styles from independent
          sellers.
        </p>

        <Link
          href="#shop"
          className="mt-7 inline-flex rounded-full bg-black px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
        >
          Explore collection →
        </Link>
      </div>
    </section>
  );
}
