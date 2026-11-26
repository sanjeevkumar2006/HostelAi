import React, { useState } from 'react';
import {
  UtensilsCrossed,
  Calendar,
  Star,
  Sparkles,
  Coffee,
  Sun,
  Sunset,
  Moon,
  MessageSquare,
  CheckCircle2,
  Edit3,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHostel } from '../../context/HostelContext';
import { DailyMessMenu, MealType } from '../../types';

export const MessModule: React.FC = () => {
  const { currentUser, role } = useAuth();
  const { messMenus, messFeedback, updateMessMenu, addMessFeedback } = useHostel();

  const days: DailyMessMenu['dayOfWeek'][] = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ];

  const todayIndex = new Date().getDay();
  // Map JS getDay() (0=Sun, 1=Mon) to days array
  const currentDayName = todayIndex === 0 ? 'Sunday' : days[todayIndex - 1];

  const [activeDay, setActiveDay] = useState<DailyMessMenu['dayOfWeek']>(currentDayName);

  // Feedback form
  const [feedbackMeal, setFeedbackMeal] = useState<MealType>('dinner');
  const [rating, setRating] = useState<number>(5);
  const [foodQualityRating, setFoodQualityRating] = useState<number>(5);
  const [hygieneRating, setHygieneRating] = useState<number>(5);
  const [comment, setComment] = useState('');
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  // Admin menu edit modal
  const [editingMenu, setEditingMenu] = useState<DailyMessMenu | null>(null);
  const [editBreakfastItems, setEditBreakfastItems] = useState('');
  const [editLunchItems, setEditLunchItems] = useState('');
  const [editSnackItems, setEditSnackItems] = useState('');
  const [editDinnerItems, setEditDinnerItems] = useState('');
  const [editSpecialItem, setEditSpecialItem] = useState('');

  const isStaff = role === 'admin' || role === 'warden';

  const selectedMenu = messMenus.find(m => m.dayOfWeek === activeDay) || messMenus[0];

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    addMessFeedback({
      studentId: currentUser.id,
      studentName: currentUser.name,
      mealType: feedbackMeal,
      rating,
      comment,
      foodQualityRating,
      hygieneRating,
    });

    setFeedbackSuccess(true);
    setComment('');
    setTimeout(() => setFeedbackSuccess(false), 3000);
  };

  const openEditModal = (menu: DailyMessMenu) => {
    setEditingMenu(menu);
    setEditBreakfastItems(menu.breakfast.items.join(', '));
    setEditLunchItems(menu.lunch.items.join(', '));
    setEditSnackItems(menu.snacks.items.join(', '));
    setEditDinnerItems(menu.dinner.items.join(', '));
    setEditSpecialItem(menu.dinner.specialItem || '');
  };

  const handleSaveMenu = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMenu) return;

    updateMessMenu(editingMenu.id, {
      breakfast: {
        ...editingMenu.breakfast,
        items: editBreakfastItems.split(',').map(s => s.trim()).filter(Boolean),
      },
      lunch: {
        ...editingMenu.lunch,
        items: editLunchItems.split(',').map(s => s.trim()).filter(Boolean),
      },
      snacks: {
        ...editingMenu.snacks,
        items: editSnackItems.split(',').map(s => s.trim()).filter(Boolean),
      },
      dinner: {
        ...editingMenu.dinner,
        items: editDinnerItems.split(',').map(s => s.trim()).filter(Boolean),
        specialItem: editSpecialItem || undefined,
      },
    });

    setEditingMenu(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <UtensilsCrossed className="w-6 h-6 text-amber-500" />
            <span>Hostel Mess & Dining Services</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Nutritious weekly meal schedules, special banquet highlights, and student food quality ratings
          </p>
        </div>

        {isStaff && (
          <button
            type="button"
            onClick={() => openEditModal(selectedMenu)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/25 flex items-center gap-1.5 transition-transform active:scale-95"
          >
            <Edit3 className="w-4 h-4" />
            <span>Edit {activeDay} Menu</span>
          </button>
        )}
      </div>

      {/* Day Selector Navigation Pills */}
      <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-none">
        {days.map(d => {
          const isToday = d === currentDayName;
          const isSelected = d === activeDay;

          return (
            <button
              key={d}
              type="button"
              onClick={() => setActiveDay(d)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25 scale-105'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750'
              }`}
            >
              <span>{d}</span>
              {isToday && (
                <span className="text-[9px] uppercase px-1.5 py-0.2 rounded-full bg-emerald-500 text-white font-extrabold">
                  Today
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* 4 Daily Meal Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Breakfast Card */}
        <div className="p-5 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:shadow-soft transition-all">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <Coffee className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full">
                {selectedMenu.breakfast.timing}
              </span>
            </div>

            <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-2">
              Breakfast
            </h3>

            <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
              {selectedMenu.breakfast.items.map((it, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Lunch Card */}
        <div className="p-5 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:shadow-soft transition-all">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <Sun className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full">
                {selectedMenu.lunch.timing}
              </span>
            </div>

            <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-2">
              Lunch
            </h3>

            <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
              {selectedMenu.lunch.items.map((it, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Snacks Card */}
        <div className="p-5 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:shadow-soft transition-all">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-2xl bg-teal-100 dark:bg-teal-950/80 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                <Sunset className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full">
                {selectedMenu.snacks.timing}
              </span>
            </div>

            <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-2">
              Evening Snacks
            </h3>

            <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
              {selectedMenu.snacks.items.map((it, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 flex-shrink-0" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Dinner Card */}
        <div className="p-5 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:shadow-soft transition-all">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-2xl bg-purple-100 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                <Moon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full">
                {selectedMenu.dinner.timing}
              </span>
            </div>

            <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-2">
              Dinner
            </h3>

            <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
              {selectedMenu.dinner.items.map((it, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 flex-shrink-0" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>

            {selectedMenu.dinner.specialItem && (
              <div className="mt-3 p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800/80 text-[11px] font-bold text-purple-700 dark:text-purple-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Special: {selectedMenu.dinner.specialItem}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Student Feedback & Recent Community Ratings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Submit Food Feedback Form */}
        <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="w-4 h-4 text-brand-600" />
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Mess Meal Rating & Quality Feedback
            </h3>
          </div>

          {feedbackSuccess && (
            <div className="p-3 mb-4 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-semibold flex items-center gap-2 border border-emerald-200">
              <CheckCircle2 className="w-4 h-4" />
              <span>Thank you! Your feedback has been sent to the Catering Committee.</span>
            </div>
          )}

          <form onSubmit={handleFeedbackSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Meal Rated
                </label>
                <select
                  value={feedbackMeal}
                  onChange={e => setFeedbackMeal(e.target.value as MealType)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                >
                  <option value="breakfast">Breakfast</option>
                  <option value="lunch">Lunch</option>
                  <option value="snacks">Evening Snacks</option>
                  <option value="dinner">Dinner</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Overall Rating (1 - 5)
                </label>
                <div className="flex items-center gap-1 mt-1">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= rating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-300 dark:text-slate-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Food Quality: {foodQualityRating}/5
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={foodQualityRating}
                  onChange={e => setFoodQualityRating(Number(e.target.value))}
                  className="w-full accent-brand-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Hygiene Rating: {hygieneRating}/5
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={hygieneRating}
                  onChange={e => setHygieneRating(Number(e.target.value))}
                  className="w-full accent-brand-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Comments or Suggestions
              </label>
              <textarea
                rows={2}
                value={comment}
                onChange={e => setComment(e.target.value)}
                placeholder="Mention taste, temperature, cleanliness or specific requests..."
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/25"
            >
              Submit Food Feedback
            </button>
          </form>
        </div>

        {/* Recent Mess Feedbacks Log */}
        <div className="p-6 rounded-3xl glass-card border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-3">
              Community Mess Reviews
            </h3>

            <div className="space-y-3">
              {messFeedback.slice(0, 3).map(fb => (
                <div
                  key={fb.id}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      {fb.studentName}
                    </span>
                    <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{fb.rating}.0</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    "{fb.comment}"
                  </p>
                  <div className="mt-1 text-[10px] text-slate-400">
                    Meal: {fb.mealType.toUpperCase()} • Quality: {fb.foodQualityRating}/5 • Hygiene: {fb.hygieneRating}/5 • {fb.date}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* EDIT MENU MODAL (STAFF) */}
      {editingMenu && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-lg rounded-3xl glass-card shadow-2xl p-6 border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setEditingMenu(null)}
              className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1">
              Edit Menu for {editingMenu.dayOfWeek}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Enter comma-separated items for each meal schedule.
            </p>

            <form onSubmit={handleSaveMenu} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Breakfast Items ({editingMenu.breakfast.timing})
                </label>
                <input
                  type="text"
                  value={editBreakfastItems}
                  onChange={e => setEditBreakfastItems(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Lunch Items ({editingMenu.lunch.timing})
                </label>
                <input
                  type="text"
                  value={editLunchItems}
                  onChange={e => setEditLunchItems(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Evening Snacks ({editingMenu.snacks.timing})
                </label>
                <input
                  type="text"
                  value={editSnackItems}
                  onChange={e => setEditSnackItems(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Dinner Items ({editingMenu.dinner.timing})
                </label>
                <input
                  type="text"
                  value={editDinnerItems}
                  onChange={e => setEditDinnerItems(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Chef Highlight / Special Dessert
                </label>
                <input
                  type="text"
                  value={editSpecialItem}
                  onChange={e => setEditSpecialItem(e.target.value)}
                  placeholder="e.g. Hot Gulab Jamun"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/25"
              >
                Publish Updated Menu
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
