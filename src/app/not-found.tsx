import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <span className="cn kanji-mark text-[8rem]" aria-hidden="true">
        火
      </span>
      <p className="text-[0.7rem] font-medium uppercase tracking-[0.3em] text-[var(--gold)]">
        404 · Not Found
      </p>
      <h1 className="mt-4 text-[clamp(2rem,6vw,4rem)]">This table isn&rsquo;t set.</h1>
      <p className="cn-sub mt-2 text-sm">此席未设</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn btn-gold">
          Return home · 返回首页
        </Link>
        <Link href="/#reserve" className="btn btn-ghost">
          Reserve a Table · 预约
        </Link>
      </div>
    </section>
  );
}
