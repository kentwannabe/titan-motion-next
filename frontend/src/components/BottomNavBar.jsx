import * as Icons from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home',     icon: 'Home',     label: 'Home' },
  { id: 'stats',    icon: 'BarChart2', label: 'Statistics' },
  { id: 'savings',  icon: 'PiggyBank', label: 'Savings' },
  { id: 'settings', icon: 'Settings', label: 'Settings' },
];

function BottomNavBar({ activeTab, onTabChange }) {
  return (
    <nav
      aria-label="Main navigation"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 z-40 w-full max-w-[390px] bg-white border-t border-[#ECECF2] shadow-[0_-4px_24px_0_rgba(24,52,96,0.08)] flex items-center justify-around px-2"
      style={{ height: 72 }}
    >
      {NAV_ITEMS.map((item) => {
        const IconComponent = Icons[item.icon] || Icons.HelpCircle;
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onTabChange(item.id)}
            className="relative flex flex-col items-center justify-center gap-1 w-[64px] h-[56px] rounded-2xl transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183460]/40 group"
          >
            {/* Active background pill */}
            {isActive && (
              <span className="absolute inset-0 rounded-2xl bg-[#183460]/10" />
            )}

            <IconComponent
              size={22}
              strokeWidth={isActive ? 2.4 : 1.8}
              className={[
                'relative z-10 transition-all duration-150',
                isActive ? 'text-[#183460]' : 'text-[#A0A4B8] group-hover:text-[#183460]/60',
              ].join(' ')}
            />

            <span
              className={[
                'relative z-10 text-[10px] font-medium font-roboto leading-none transition-all duration-150',
                isActive ? 'text-[#183460]' : 'text-[#A0A4B8]',
              ].join(' ')}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

export default BottomNavBar;
