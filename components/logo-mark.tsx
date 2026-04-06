export function LogoMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-11 w-11 rounded-[18px] border border-white/10 bg-white/10">
        <div className="absolute inset-2 rounded-[14px] border border-tide/30 bg-tide/15" />
        <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-warm/70 blur-[2px]" />
      </div>
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-mist">Quiet Room</p>
        <p className="text-lg font-semibold text-white">by Bymax</p>
      </div>
    </div>
  );
}
