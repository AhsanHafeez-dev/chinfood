"use client";

export function MobileReserveBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[100] flex border-t border-hairline bg-[var(--bg)]/92 backdrop-blur-md sm:hidden">
      <a
        href="#menu"
        className="flex-1 py-4 text-center text-[0.66rem] font-medium uppercase tracking-[0.18em] text-[var(--fg-muted)]"
      >
        Menu 菜单
      </a>
      <a
        href="#reserve"
        className="flex-[1.4] border-l border-hairline bg-[var(--gold)] py-4 text-center text-[0.66rem] font-medium uppercase tracking-[0.18em] text-[#0a0a0a]"
      >
        Reserve 预约
      </a>
    </div>
  );
}
