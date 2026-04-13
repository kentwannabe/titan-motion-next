import { useState, useCallback } from 'react';
import { faker } from '@faker-js/faker';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import AvailableBalanceCard from '../components/AvailableBalanceCard';
import SegmentedToggle from '../components/SegmentedToggle';
import MonthRow from '../components/MonthRow';
import BarChart from '../components/BarChart';
import CategoryBreakdown from '../components/CategoryBreakdown';
import BottomNavBar from '../components/BottomNavBar';
import Footer from '../components/Footer';

const generateExpensesData = () =>
  Array.from({ length: 14 }, (_, i) => ({
    day: i + 1,
    value: faker.number.int({ min: 10, max: 195 }),
  }));

const generateIncomeData = () =>
  Array.from({ length: 14 }, (_, i) => ({
    day: i + 1,
    value: faker.number.int({ min: 40, max: 200 }),
  }));

const EXPENSES_CATEGORIES = [
  { id: 'c1', name: 'Food',      amount: 2560 },
  { id: 'c2', name: 'Traffic',   amount: 820  },
  { id: 'c3', name: 'Shopping',  amount: 2560 },
  { id: 'c4', name: 'Health',    amount: faker.number.int({ min: 200, max: 900 }) },
  { id: 'c5', name: 'Utilities', amount: faker.number.int({ min: 150, max: 600 }) },
];

const INCOME_CATEGORIES = [
  { id: 'i1', name: 'Savings',   amount: faker.number.int({ min: 2000, max: 8000 }) },
  { id: 'i2', name: 'Fitness',   amount: faker.number.int({ min: 500,  max: 2500 }) },
  { id: 'i3', name: 'Education', amount: faker.number.int({ min: 1000, max: 5000 }) },
  { id: 'i4', name: 'Insurance', amount: faker.number.int({ min: 800,  max: 3000 }) },
];

const BALANCE = '₱10,867.50';
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const CURRENT_MONTH_INDEX = 8;

function SpendyStatistics() {
  const [activeTab, setActiveTab] = useState('expenses');
  const [activeNav, setActiveNav] = useState('stats');
  const [monthIndex, setMonthIndex] = useState(CURRENT_MONTH_INDEX);
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [expensesData] = useState(() => generateExpensesData());
  const [incomeData] = useState(() => generateIncomeData());

  const chartData = activeTab === 'expenses' ? expensesData : incomeData;
  const categories = activeTab === 'expenses' ? EXPENSES_CATEGORIES : INCOME_CATEGORIES;
  const currentMonth = MONTHS[monthIndex];

  const handleTabChange = useCallback((tab) => {
    setActiveTab(tab);
  }, []);

  const handleNavChange = useCallback((tab) => {
    setActiveNav(tab);
  }, []);

  const handleCalendarClick = useCallback(() => {
    setShowMonthPicker((prev) => !prev);
  }, []);

  const handleMonthSelect = useCallback((idx) => {
    setMonthIndex(idx);
    setShowMonthPicker(false);
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#F8F8FA] flex flex-col items-center">
      <div className="w-full max-w-[390px] flex flex-col min-h-screen relative">

        {/* Header: avatar left + bell right on light bg */}
        <Header
          avatar_url="https://placehold.co/150x150/183460/ffffff?text=ME"
          onNotificationClick={() => {}}
        />

        <main className="flex-1 flex flex-col gap-y-[14px] px-6 pt-1 pb-[100px]">

          {/* Balance card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
          >
            <AvailableBalanceCard balance={BALANCE} />
          </motion.div>

          {/* Expenses / Income toggle */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.06, ease: [0.4, 0, 0.2, 1] }}
          >
            <SegmentedToggle activeTab={activeTab} onTabChange={handleTabChange} />
          </motion.div>

          {/* Month row: dot + label centered, calendar right */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
            className="relative"
          >
            <MonthRow month={currentMonth} onCalendarClick={handleCalendarClick} />

            <AnimatePresence>
              {showMonthPicker && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -8 }}
                  transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
                  className="absolute top-full right-0 z-50 mt-2 bg-white rounded-3xl shadow-xl border border-[#E8EAF2] overflow-hidden"
                  style={{ width: 220 }}
                >
                  <div className="grid grid-cols-3 gap-1 p-3">
                    {MONTHS.map((m, idx) => (
                      <button
                        key={m}
                        onClick={() => handleMonthSelect(idx)}
                        aria-label={`Select ${m}`}
                        aria-pressed={idx === monthIndex}
                        className={[
                          'py-2 px-1 rounded-2xl text-xs font-semibold font-roboto transition-all duration-150 focus:outline-none',
                          idx === monthIndex
                            ? 'bg-[#183460] text-white shadow-sm'
                            : 'text-[#183460]/70 hover:bg-[#183460]/10',
                        ].join(' ')}
                      >
                        {m.slice(0, 3)}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Bar chart card */}
          <motion.div
            key={activeTab + '-chart'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
          >
            <BarChart data={chartData} />
          </motion.div>

          {/* Category breakdown */}
          <motion.div
            key={activeTab + '-categories'}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, delay: 0.05, ease: [0.4, 0, 0.2, 1] }}
          >
            <CategoryBreakdown
              categories={categories}
              month={currentMonth}
              year={2025}
            />
          </motion.div>

          <Footer />
        </main>

        <BottomNavBar activeTab={activeNav} onTabChange={handleNavChange} />
      </div>
    </div>
  );
}

export default SpendyStatistics;
