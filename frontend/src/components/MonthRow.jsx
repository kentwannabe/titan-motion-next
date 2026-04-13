import * as Icons from 'lucide-react';

export default function MonthRow({ month, onCalendarClick }) {
  const CalendarIcon = Icons?.Calendar || Icons.HelpCircle;

  return (
    <div className="flex items-center px-2 py-1">
      {/* Left spacer */}
      <div className="flex-1" />

      {/* Center: bullet + month label */}
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#183460] shrink-0" />
        <span
          className="text-[12px] font-medium uppercase tracking-widest"
          style={{ color: '#667085' }}
        >
          {month}
        </span>
      </div>

      {/* Right: calendar icon button */}
      <div className="flex-1 flex justify-end">
        <button
          onClick={onCalendarClick}
          aria-label="Open calendar"
          className="flex items-center justify-center w-[42px] h-[42px] rounded-full bg-[#183460] shadow-md active:scale-95 transition-transform duration-150"
        >
          <CalendarIcon size={18} color="#ffffff" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
