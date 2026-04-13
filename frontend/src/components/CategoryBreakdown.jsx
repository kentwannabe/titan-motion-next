import * as Icons from 'lucide-react';

const CATEGORY_ICON_MAP = {
  Food: 'UtensilsCrossed',
  Transport: 'Car',
  Traffic: 'Car',
  Shopping: 'ShoppingBag',
  Health: 'HeartPulse',
  Entertainment: 'Tv2',
  Housing: 'Home',
  Travel: 'Plane',
  Education: 'BookOpen',
  Utilities: 'Zap',
  Fitness: 'Dumbbell',
  Subscriptions: 'RefreshCw',
  Dining: 'Coffee',
  Groceries: 'ShoppingCart',
  Insurance: 'Shield',
  Savings: 'PiggyBank',
};

const EMOJI_MAP = {
  Food: '🍔',
  Transport: '🚗',
  Traffic: '🚗',
  Shopping: '🛒',
  Health: '💚',
  Entertainment: '🎬',
  Housing: '🏠',
  Travel: '✈️',
  Education: '📚',
  Utilities: '⚡',
  Fitness: '💪',
  Subscriptions: '🔄',
  Dining: '☕',
  Groceries: '🛒',
  Insurance: '🛡️',
  Savings: '🐷',
};

function CategoryCard({ category }) {
  const iconName = CATEGORY_ICON_MAP[category.name] || 'CircleDollarSign';
  const IconComponent = Icons[iconName] || Icons.HelpCircle;

  const formatted =
    typeof category.amount === 'number'
      ? `₱${category.amount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`
      : category.amount;

  return (
    <div className="flex flex-row items-center bg-white rounded-[16px] px-[14px] py-[12px] shadow-sm gap-3 transition-shadow duration-150 hover:shadow-md active:scale-[0.98] cursor-pointer">

      {/* Icon box */}
      <div
        className="flex items-center justify-center rounded-[10px] shrink-0"
        style={{ width: 36, height: 36, backgroundColor: '#183460' }}
      >
        <IconComponent size={18} color="#ffffff" strokeWidth={2} />
      </div>

      {/* Name */}
      <span
        className="flex-1 font-semibold text-[15px] tracking-tight truncate font-roboto"
        style={{ color: '#183460' }}
      >
        {category.name}
      </span>

      {/* Amount */}
      <span
        className="font-bold text-[15px] text-right shrink-0 font-roboto"
        style={{ color: '#183460' }}
      >
        {formatted}
      </span>
    </div>
  );
}

function CategoryBreakdown({ categories = [], month = 'September', year = 2025 }) {
  return (
    <section className="w-full">
      {/* Section header */}
      <h2
        className="font-bold mb-3 font-roboto"
        style={{
          color: '#183460',
          fontSize: 16,
          fontWeight: 700,
        }}
      >
        {month} {year}
      </h2>

      <div className="flex flex-col gap-[10px]">
        {categories.length === 0 ? (
          <div className="flex flex-col items-center justify-center bg-white rounded-[16px] px-3 py-8 shadow-sm gap-2">
            <Icons.LayoutList size={32} color="#183460" strokeWidth={1.5} />
            <p className="text-sm text-center font-roboto" style={{ color: '#667085' }}>
              No spending data for this month yet.
            </p>
          </div>
        ) : (
          categories.map((category, index) => (
            <CategoryCard key={category.id ?? index} category={category} />
          ))
        )}
      </div>
    </section>
  );
}

export default CategoryBreakdown;
