import { motion } from 'framer-motion';

function SegmentedToggle({ activeTab, onTabChange }) {
  const tabs = [
    { id: 'expenses', label: 'Expenses' },
    { id: 'income', label: 'Income' },
  ];

  return (
    <div className="w-full flex items-center gap-[14px]" style={{ height: 52 }}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            aria-pressed={isActive}
            aria-label={`Switch to ${tab.label}`}
            className="relative flex-1 h-full flex items-center justify-center rounded-[26px] text-[18px] font-semibold font-roboto tracking-wide transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183460] focus-visible:ring-offset-1 overflow-hidden"
            style={{
              backgroundColor: isActive ? '#183460' : '#E8EBF5',
              color: '#ffffff',
            }}
          >
            {isActive && (
              <motion.span
                layoutId="segmented-toggle-bg"
                className="absolute inset-0 bg-[#183460] rounded-[26px]"
                initial={false}
                transition={{ type: 'spring', stiffness: 420, damping: 38, mass: 0.8 }}
              />
            )}
            <motion.span
              className="relative z-10 font-roboto font-semibold text-[18px]"
              animate={{ color: isActive ? '#FFFFFF' : '#6C7B95' }}
              transition={{ duration: 0.15 }}
            >
              {tab.label}
            </motion.span>
          </button>
        );
      })}
    </div>
  );
}

export default SegmentedToggle;
