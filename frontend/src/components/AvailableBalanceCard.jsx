export default function AvailableBalanceCard({ balance = '₱10,867.50' }) {
  return (
    <div className="relative w-full rounded-[22px] shadow-lg overflow-hidden bg-[#0B1B3A]" style={{ height: 90 }}>
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B1B3A] via-[#01143D] to-[#0335A3]" />

      {/* Glossy highlight ellipse — top-right, rotated ~-18deg */}
      <div
        className="absolute z-10 rounded-full"
        style={{
          width: 150,
          height: 120,
          top: -28,
          right: -36,
          transform: 'rotate(-18deg)',
          opacity: 0.45,
          background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 65%)',
        }}
      />

      {/* Content */}
      <div className="relative z-20 flex flex-col justify-center h-full px-5 gap-1">
        <span className="text-white/70 font-roboto text-[14px] leading-tight">
          Available balance
        </span>
        <span className="text-white font-roboto font-bold text-[34px] leading-none tracking-tight">
          {balance}
        </span>
      </div>
    </div>
  );
}
