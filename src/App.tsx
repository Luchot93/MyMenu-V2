import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Restaurant, Order, MenuItem, Allergy, DietaryTag } from './types';
import { MOCK_USER, RESTAURANTS } from './data/mockData';
import { 
  Home, 
  ClipboardList, 
  Calendar as CalendarIcon, 
  User as UserIcon, 
  Bell, 
  ChevronLeft,
  Star,
  Clock,
  CheckCircle2,
  X,
  CreditCard,
  ChefHat,
  Info,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Components ---

const SplashScreen = ({ onFinish }: { onFinish: () => void }) => {
  React.useEffect(() => {
    const timer = setTimeout(onFinish, 2000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div 
      className="fixed inset-0 bg-white flex flex-col items-center justify-center z-50"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <div className="w-24 h-24 bg-brand rounded-3xl flex items-center justify-center mb-6 shadow-2xl shadow-blue-200">
          <ChefHat className="text-white w-12 h-12" />
        </div>
        <h1 className="text-3xl font-display font-bold tracking-tight text-slate-900">Relish</h1>
        <p className="text-slate-400 mt-2 font-medium">Premium Employer Meals</p>
      </motion.div>
    </motion.div>
  );
};

const Login = ({ onLogin }: { onLogin: (user: User) => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen bg-white px-6 flex flex-col justify-center"
    >
      <div className="mb-12">
        <h2 className="text-3xl font-display font-bold text-slate-900 mb-2">Welcome Back</h2>
        <p className="text-slate-500">Sign in to order your curated meals.</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Company Email</label>
          <input 
            type="email" 
            placeholder="luis.teran@company.com"
            className="w-full h-14 px-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
          <input 
            type="password" 
            placeholder="••••••••"
            className="w-full h-14 px-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all"
          />
        </div>
        <div className="flex justify-end">
          <button className="text-sm font-medium text-brand">Forgot Password?</button>
        </div>
        
        <button 
          onClick={() => onLogin(MOCK_USER)}
          className="w-full h-14 bg-brand text-white font-semibold rounded-2xl shadow-xl shadow-blue-200 active:scale-[0.98] transition-transform flex items-center justify-center"
        >
          Sign In
        </button>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-100"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-slate-400">Or continue with</span>
          </div>
        </div>

        <button className="w-full h-14 bg-white border border-slate-200 text-slate-700 font-semibold rounded-2xl flex items-center justify-center gap-3 hover:bg-slate-50 transition-colors">
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Google
        </button>
      </div>

      <p className="mt-auto mb-10 text-center text-xs text-slate-400 font-medium">
        Powered by your company meal program
      </p>
    </motion.div>
  );
};

const AllergyBadge = ({ allergy }: { allergy: Allergy }) => {
  const icons: Record<Allergy, { icon: string, label: string }> = {
    Nuts: { icon: '🥜', label: 'Nuts' },
    Dairy: { icon: '🥛', label: 'Dairy' },
    Gluten: { icon: '🌾', label: 'Gluten' },
    Seafood: { icon: '🐟', label: 'Seafood' },
    Egg: { icon: '🥚', label: 'Egg' },
    Soy: { icon: '🌱', label: 'Soy' }
  };
  return (
    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-full text-[12px] font-medium text-[#475569] shadow-sm">
      <span>{icons[allergy].icon}</span>
      <span>{icons[allergy].label}</span>
    </div>
  );
};

const DietaryBadge = ({ tag }: { tag: DietaryTag }) => {
  return (
    <span className="inline-block bg-white/90 backdrop-blur scale-[0.9] origin-left px-2 py-1 rounded-md text-[10px] font-bold text-slate-800 uppercase tracking-tight">
      {tag}
    </span>
  );
};

// --- Main App Implementation ---

export default function App() {
  const [view, setView] = React.useState<'splash' | 'login' | 'dashboard' | 'restaurant' | 'meal' | 'review' | 'success' | 'orders' | 'profile'>('splash');
  const [user, setUser] = React.useState<User | null>(null);
  const [selectedDate, setSelectedDate] = React.useState(new Date().toDateString());
  const [selectedRestaurant, setSelectedRestaurant] = React.useState<Restaurant | null>(null);
  const [selectedMeal, setSelectedMeal] = React.useState<MenuItem | null>(null);
  const [order, setOrder] = React.useState<Partial<Order> | null>(null);
  const [history, setHistory] = React.useState<Order[]>([]);

  // Calendar dates
  const dates = React.useMemo(() => {
    const arr = [];
    const today = new Date();
    for (let i = -2; i < 7; i++) {
      const d = new Date();
      d.setDate(today.getDate() + i);
      arr.push(d);
    }
    return arr;
  }, []);

  const handleOrderConfirm = () => {
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      date: selectedDate,
      restaurantId: selectedRestaurant!.id,
      restaurantName: selectedRestaurant!.name,
      mealId: selectedMeal!.id,
      mealName: selectedMeal!.name,
      customizations: {},
      quantity: 1,
      price: 0,
      status: 'upcoming'
    };
    setHistory([newOrder, ...history]);
    setView('success');
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#0A1BFF', '#FFFFFF', '#60A5FA']
    });
  };

  if (view === 'splash') return <SplashScreen onFinish={() => setView('login')} />;
  if (!user && view === 'login') return <Login onLogin={(u) => { setUser(u); setView('dashboard'); }} />;

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-24 max-w-md mx-auto relative overflow-x-hidden">
      <AnimatePresence mode="wait">
        {/* Cutoff Banner - Move to top */}
        <div className="bg-brand text-white py-2.5 px-6 text-[11px] font-semibold flex justify-between items-center">
          <span>Orders close at 10:30 AM</span>
          <span className="opacity-80">22:14 left</span>
        </div>

        {view === 'dashboard' && (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {/* Header */}
            <div className="p-6 pb-0 flex items-center justify-between mb-6">
              <div>
                <p className="text-[#64748B] text-[13px] font-medium leading-none mb-1">Good Morning, {user?.name}</p>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-bold text-slate-900 tracking-tight">Lunch Today</h1>
                  <span className="bg-[#0A1BFF15] text-brand text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">{user?.company}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="relative p-2 bg-white rounded-xl shadow-sm border border-slate-100">
                  <Bell className="w-5 h-5 text-slate-600" />
                  <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></div>
                </div>
              </div>
            </div>

            {/* Calendar */}
            <div className="flex gap-3 overflow-x-auto hide-scrollbar mb-6 px-6">
              {dates.map((d, i) => {
                const isSelected = d.toDateString() === selectedDate;
                return (
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    key={i}
                    onClick={() => setSelectedDate(d.toDateString())}
                    className={`flex-shrink-0 w-[52px] h-[72px] rounded-2xl flex flex-col items-center justify-center transition-all ${
                      isSelected 
                        ? 'bg-brand text-white calendar-active-shadow' 
                        : 'bg-bg text-slate-900'
                    }`}
                  >
                    <span className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${isSelected ? 'text-white' : 'text-slate-400'}`}>
                      {d.toLocaleDateString('en-US', { weekday: 'short' })}
                    </span>
                    <span className="text-[16px] font-bold tracking-tight">{d.getDate()}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Restaurants */}
            <section className="px-6 pb-6">
              <div className="space-y-5">
                {RESTAURANTS.map((rest) => (
                  <motion.div 
                    key={rest.id}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => { setSelectedRestaurant(rest); setView('restaurant'); }}
                    className="bg-white rounded-3xl overflow-hidden border border-[#F0F2F5] premium-shadow group cursor-pointer"
                  >
                    <div className="h-36 relative overflow-hidden">
                      <img 
                        src={rest.banner} 
                        alt={rest.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute bottom-3 left-3 flex gap-1.5">
                        {rest.dietaryTags.slice(0, 2).map((tag, idx) => (
                          <React.Fragment key={idx}>
                            <DietaryBadge tag={tag} />
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="text-base font-bold text-slate-900">{rest.name}</h3>
                          <p className="text-[#64748B] text-[12px] font-medium">{rest.cuisine} • {rest.deliveryTime}</p>
                        </div>
                        <span className="text-xs font-bold text-slate-900">★ {rest.rating}</span>
                      </div>
                      <button className="w-full bg-brand text-white py-2.5 rounded-xl text-[12px] font-bold hover:bg-blue-700 transition-colors">
                        View Menu
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          </motion.div>
        )}

        {view === 'restaurant' && selectedRestaurant && (
          <motion.div 
            key="restaurant"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="pb-32"
          >
            <div className="relative h-64">
              <img 
                src={selectedRestaurant.banner} 
                className="w-full h-full object-cover" 
                alt={selectedRestaurant.name}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <button 
                onClick={() => setView('dashboard')}
                className="absolute top-6 left-6 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
              >
                <ChevronLeft className="w-6 h-6 text-slate-900" />
              </button>
              <div className="absolute bottom-6 left-6 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <DietaryBadge tag={selectedRestaurant.dietaryTags[0]} />
                  <span className="text-white/80 text-[10px] font-bold uppercase tracking-widest">• {selectedRestaurant.cuisine}</span>
                </div>
                <h1 className="text-3xl font-display font-bold">{selectedRestaurant.name}</h1>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-1 text-sm font-medium">
                    <Star className="text-amber-400 fill-amber-400 w-4 h-4" />
                    {selectedRestaurant.rating} (1.2k+ reviews)
                  </div>
                  <div className="flex items-center gap-1 text-sm font-medium text-white/80">
                    <Clock className="w-4 h-4" />
                    {selectedRestaurant.deliveryTime}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <h2 className="text-xl font-display font-bold text-slate-900 mb-1">Choice of Meals</h2>
                <p className="text-slate-500 text-sm">Select one meal per company booking guidelines.</p>
              </div>

              <div className="space-y-4">
                {selectedRestaurant.menu.map(meal => (
                  <motion.div 
                    key={meal.id}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => { setSelectedMeal(meal); setView('meal'); }}
                    className="bg-white p-4 rounded-3xl border border-slate-100 flex gap-4 cursor-pointer hover:border-brand/30 transition-colors shadow-sm"
                  >
                    <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 relative">
                      <img src={meal.image} alt={meal.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      {meal.isPopular && <div className="absolute top-1 left-1 bg-brand text-white text-[8px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-tighter">Popular</div>}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap gap-1 mb-2">
                        {meal.allergies.map((a, idx) => (
                          <React.Fragment key={idx}>
                            <AllergyBadge allergy={a} />
                          </React.Fragment>
                        ))}
                      </div>
                      <h3 className="text-base font-bold text-slate-900 leading-tight mb-1">{meal.name}</h3>
                      <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        <span>{meal.calories} kcal</span>
                        <span>•</span>
                        <span>{meal.protein}g Protein</span>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-xs">
                        <span className="text-brand font-bold">Complimentary</span>
                        <div className="w-7 h-7 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 border border-slate-100">
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {view === 'meal' && selectedMeal && (
          <motion.div 
            key="meal"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="pb-32 bg-white min-h-screen"
          >
            <div className="relative h-72">
              <img 
                src={selectedMeal.image} 
                className="w-full h-full object-cover" 
                alt={selectedMeal.name} 
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => setView('restaurant')}
                className="absolute top-6 left-6 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg"
              >
                <X className="w-6 h-6 text-slate-900" />
              </button>
            </div>

            <div className="p-8 -mt-8 bg-white rounded-t-[2.5rem] relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {selectedMeal.tags.map((t, idx) => (
                      <React.Fragment key={idx}>
                        <DietaryBadge tag={t} />
                      </React.Fragment>
                    ))}
                  </div>
                  <h1 className="text-2xl font-display font-bold text-slate-900 leading-tight mb-2">{selectedMeal.name}</h1>
                  <p className="text-slate-500 text-sm">{selectedMeal.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-8">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Calories</p>
                  <p className="text-lg font-display font-bold text-slate-900">{selectedMeal.calories} kcal</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Protein</p>
                  <p className="text-lg font-display font-bold text-slate-900">{selectedMeal.protein}g</p>
                </div>
              </div>

              <div className="space-y-8 mb-10">
                <section className="mb-8">
                  <h3 className="text-[12px] font-bold text-[#94A3B8] uppercase tracking-wider mb-4">Select Protein</h3>
                  <div className="flex flex-wrap gap-2.5">
                    {['Chicken', 'Beef', 'Pork', 'Plant Based'].map((protein, i) => (
                      <div key={protein} className={`option-chip ${i === 0 ? 'option-chip-selected' : ''}`}>
                        {protein}
                      </div>
                    ))}
                  </div>
                </section>

                <section className="mb-8">
                  <h3 className="text-[12px] font-bold text-[#94A3B8] uppercase tracking-wider mb-4">Choose Side</h3>
                  <div className="flex flex-wrap gap-2.5">
                    {['Seasoned Fries', 'Side Salad', 'Fruit Cup'].map((side, i) => (
                      <div key={side} className={`option-chip ${i === 1 ? 'option-chip-selected' : ''}`}>
                        {side}
                      </div>
                    ))}
                  </div>
                </section>

                <section className="mb-8">
                  <h3 className="text-[12px] font-bold text-[#94A3B8] uppercase tracking-wider mb-4">Choose Drink</h3>
                  <div className="flex flex-wrap gap-2.5">
                    {['Coke Zero', 'Sparkling Water', 'Orange Juice', 'No Drink'].map((drink, i) => (
                      <div key={drink} className={`option-chip ${i === 1 ? 'option-chip-selected' : ''}`}>
                        {drink}
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">Special Instructions</h3>
                  <textarea 
                    placeholder="E.g. No onions, sauce on the side..."
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl h-24 focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all text-sm"
                  />
                </section>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
                  <button className="w-10 h-10 flex items-center justify-center text-slate-900 font-bold text-xl">–</button>
                  <span className="font-bold w-4 text-center">1</span>
                  <button className="w-10 h-10 flex items-center justify-center text-slate-900 font-bold text-xl">+</button>
                </div>
                <button 
                  onClick={() => setView('review')}
                  className="flex-1 h-14 bg-brand text-white font-bold rounded-2xl shadow-xl shadow-blue-100 active:scale-[0.98] transition-transform"
                >
                  Review Order
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {view === 'review' && selectedRestaurant && selectedMeal && (
          <motion.div 
            key="review"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-6 pb-40"
          >
            <div className="flex items-center gap-4 mb-8">
              <button 
                onClick={() => setView('meal')}
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-100"
              >
                <ChevronLeft className="w-6 h-6 text-slate-900" />
              </button>
              <h1 className="text-2xl font-display font-bold text-slate-900">Review Order</h1>
            </div>

            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 mb-6">
              <div className="flex items-center gap-4 mb-6 pb-6 border-bottom border-slate-50">
                <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0">
                  <img src={selectedMeal.image} alt="Meal" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 leading-tight">{selectedMeal.name}</h3>
                  <p className="text-slate-500 text-sm">{selectedRestaurant.name}</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400 font-medium">Delivery Date</span>
                  <span className="text-slate-900 font-semibold">{selectedDate}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400 font-medium">Estimated Arrival</span>
                  <span className="text-slate-900 font-semibold">12:15 PM – 12:45 PM</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400 font-medium">Status</span>
                  <span className="text-emerald-500 font-bold bg-emerald-50 px-3 py-1 rounded-full uppercase text-[10px] tracking-widest">Complimentary</span>
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4 border border-blue-50">
                <div className="flex items-center gap-3 text-brand">
                  <CreditCard className="w-5 h-5" />
                  <p className="text-xs font-bold uppercase tracking-widest">Covered by {user?.company}</p>
                </div>
              </div>
            </div>

            <button 
              onClick={handleOrderConfirm}
              className="w-full h-16 bg-brand text-white font-bold rounded-2xl flex items-center justify-center gap-3 shadow-2xl shadow-blue-200 active:scale-[0.98] transition-transform"
            >
              <CheckCircle2 className="w-6 h-6" />
              Confirm Reservation
            </button>
          </motion.div>
        )}

        {view === 'success' && (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-8 text-center"
          >
            <div className="w-24 h-24 bg-brand/10 rounded-full flex items-center justify-center mb-8">
              <CheckCircle2 className="text-brand w-12 h-12" />
            </div>
            <h1 className="text-3xl font-display font-bold text-slate-900 mb-4">Order Confirmed!</h1>
            <p className="text-slate-500 text-lg mb-12">Your meal from {selectedRestaurant?.name} has been reserved for {selectedDate}.</p>
            
            <div className="bg-slate-50 rounded-3xl p-6 w-full mb-12 border border-slate-100">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Bell className="text-brand w-4 h-4" />
                <span className="text-xs font-bold text-brand uppercase tracking-widest">Notifications Active</span>
              </div>
              <p className="text-slate-400 text-sm font-medium">We'll alert you when it arrives.</p>
            </div>

            <button 
              onClick={() => setView('dashboard')}
              className="w-full h-16 bg-brand text-white font-bold rounded-2xl active:scale-[0.98] transition-transform shadow-xl shadow-blue-100"
            >
              Back to Home
            </button>
          </motion.div>
        )}

        {view === 'orders' && (
          <motion.div 
            key="orders"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-6"
          >
            <h1 className="text-2xl font-display font-bold text-slate-900 mb-8">Order History</h1>
            
            {history.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <ClipboardList className="text-slate-300 w-10 h-10" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">No orders yet</h3>
                <p className="text-slate-400 text-sm mt-1">Place your first meal order today.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {history.map(item => (
                  <div key={item.id} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{item.date}</p>
                        <h3 className="text-base font-bold text-slate-900">{item.mealName}</h3>
                        <p className="text-xs text-slate-500 font-medium">{item.restaurantName}</p>
                      </div>
                      <div className="text-brand font-black text-xs bg-brand/5 px-2 py-1 rounded-md">PAID</div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                      <div className="flex flex-col">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">How was it?</p>
                        <div className="flex gap-1">
                          {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 text-slate-200" />)}
                        </div>
                      </div>
                      <button className="text-xs font-bold text-brand h-9 px-4 rounded-xl border border-brand/20">Reorder</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {view === 'profile' && user && (
          <motion.div 
            key="profile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-6"
          >
            <div className="flex items-center justify-between mb-8">
               <h1 className="text-2xl font-display font-bold text-slate-900">Profile</h1>
               <button onClick={() => setView('dashboard')} className="p-2 bg-white rounded-xl shadow-sm border border-slate-100">
                <ChevronLeft className="w-5 h-5 text-slate-600" />
               </button>
            </div>

            <div className="flex flex-col items-center mb-10">
              <div className="w-24 h-24 rounded-[2rem] bg-brand/10 p-1 mb-4">
                <img src="https://i.pravatar.cc/150?u=Luis" alt="Profile" className="w-full h-full object-cover rounded-[1.8rem]" referrerPolicy="no-referrer" />
              </div>
              <h2 className="text-xl font-display font-bold text-slate-900">{user.name}</h2>
              <p className="text-slate-400 font-medium">{user.email}</p>
              <div className="mt-3 px-4 py-1.5 bg-brand text-white text-[10px] font-black rounded-full uppercase tracking-widest shadow-lg shadow-blue-100">
                {user.company} Partner
              </div>
            </div>

            <div className="space-y-6">
              <section>
                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 ml-2">Preferences</h3>
                <div className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden">
                  {[
                    { label: 'Dietary Preference', value: 'Healthy', icon: '🥗' },
                    { label: 'Saved Allergies', value: 'None', icon: '🚫' },
                    { label: 'Notification Settings', value: 'All Active', icon: '🔔' }
                  ].map((item, i) => (
                    <div key={i} className={`p-5 flex items-center justify-between ${i !== 2 ? 'border-b border-slate-50' : ''}`}>
                      <div className="flex items-center gap-4">
                        <span className="text-xl">{item.icon}</span>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{item.label}</p>
                          <p className="text-xs text-slate-500 font-medium">{item.value}</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-300" />
                    </div>
                  ))}
                </div>
              </section>

              <button 
                onClick={() => { setUser(null); setView('login'); }}
                className="w-full h-14 bg-red-50 text-red-500 font-bold rounded-2xl border border-red-100 active:scale-[0.98] transition-transform"
              >
                Log Out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation (Sticky Footer) */}
      {view !== 'splash' && view !== 'login' && view !== 'success' && view !== 'meal' && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-[calc(448px-48px)] h-[72px] bg-white rounded-3xl flex items-center justify-around px-8 shadow-2xl z-40 border border-[#F0F2F5]">
          {[
            { id: 'dashboard', icon: Home, label: 'Home' },
            { id: 'orders', icon: ClipboardList, label: 'Orders' },
            { id: 'calendar', icon: CalendarIcon, label: 'Calendar' },
            { id: 'profile', icon: UserIcon, label: 'Profile' }
          ].map(nav => (
            <button 
              key={nav.id}
              onClick={() => {
                if (nav.id === 'calendar') return;
                setView(nav.id as any);
              }}
              className="flex flex-col items-center gap-1.5 transition-all group"
            >
              <nav.icon className={`w-5 h-5 transition-all ${view === nav.id ? 'text-brand scale-110' : 'text-[#94A3B8] group-hover:text-slate-600'}`} />
              <span className={`text-[10px] font-bold tracking-tight uppercase ${view === nav.id ? 'text-brand' : 'text-[#94A3B8] group-hover:text-slate-600'}`}>
                {nav.label}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Support Chat Bubble */}
      {view === 'dashboard' && (
        <div className="fixed bottom-32 right-6 w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-2xl border border-slate-100 z-30 cursor-pointer active:scale-95 transition-transform">
          <div className="relative">
            <Bell className="w-6 h-6 text-brand" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></div>
          </div>
        </div>
      )}
    </div>
  );
}
