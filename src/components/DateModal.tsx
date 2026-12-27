import TimePicker from './TimePicker';
import { isUpcoming } from '../meeting';
import { useState } from 'react';
import { motion } from 'motion/react';
import { CalendarHeart, X, Sparkles, Check } from 'lucide-react';
import { format, addDays, nextSaturday } from 'date-fns';

interface Props {
  currentTime: string;
  onClose: () => void;
  currentDate: string | null;
  onSelectDate: (dateIso: string, time: string) => void;
  title?: string;
}

export default function DateModal({
  currentTime,
  onClose,
  currentDate,
  onSelectDate,
  title = "Болзох өдөр, цаг ❤️"
}: Props) {
  const [selectedDateStr, setSelectedDateStr] = useState<string>(
    currentDate ? format(new Date(currentDate), 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd')
  );

  const [time, setTime] = useState(currentTime);
  const date = selectedDateStr ? selectedDateStr + 'T12:00:00' : null;
  const ready = isUpcoming(date, time);

  const handleSave = () => {
    if (date && isUpcoming(date, time)) {
      onSelectDate(new Date(date).toISOString(), time);
      onClose();
    }
  };

  const setPreset = (daysFromNow: number | 'weekend') => {
    let targetDate = new Date();
    if (daysFromNow === 'weekend') {
      targetDate = nextSaturday(new Date());
    } else {
      targetDate = addDays(new Date(), daysFromNow);
    }
    const formatted = format(targetDate, 'yyyy-MM-dd');
    setSelectedDateStr(formatted);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-md bg-neutral-900/90 border border-white/20 rounded-[28px] p-6 text-white shadow-2xl relative max-h-[90dvh] overflow-y-auto"
      >
        {/* Арын гэрэлтүүлэг */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-[var(--color-romantic-500)]/20 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex items-center justify-between mb-4 relative z-10">
          <div className="flex items-center gap-2 text-[var(--color-romantic-300)]">
            <CalendarHeart size={24} />
            <h2 className="text-xl font-bold font-sans">{title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-sm text-white/70 mb-6 font-medium">
          Хэзээ болзохоо сонгоорой. Дараа нь хуанлиас өдөр, цагаа өөрчилж болно.
        </p>

        {/* Огноо оруулах талбар */}
        <div className="space-y-3 mb-6">
          <label className="text-xs font-bold uppercase tracking-wider text-white/50 block">
            Болзох өдөр
          </label>
          <div className="relative">
            <input
              type="date"
              value={selectedDateStr}
              min={format(new Date(), 'yyyy-MM-dd')}
              onChange={(e) => setSelectedDateStr(e.target.value)}
              className="w-full bg-black/40 border border-white/20 rounded-2xl px-4 py-3.5 text-white font-semibold text-lg outline-none focus:border-[var(--color-romantic-400)] transition-colors cursor-pointer [color-scheme:dark]"
            />
          </div>
        </div>

        {/* Өдрийн товч сонголтууд */}
        <div className="space-y-2 mb-8">
          <label className="text-xs font-bold uppercase tracking-wider text-white/50 block">
            Шууд сонгох
          </label>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setPreset(0)}
              className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-medium transition-colors"
            >
              Өнөөдөр
            </button>
            <button
              type="button"
              onClick={() => setPreset(1)}
              className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-medium transition-colors"
            >
              Маргааш
            </button>
            <button
              type="button"
              onClick={() => setPreset('weekend')}
              className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-medium transition-colors flex items-center justify-center gap-1"
            >
              <Sparkles size={12} className="text-[var(--color-romantic-300)]" /> Амралтын өдөр
            </button>
          </div>
        </div>

        <TimePicker value={time} onChange={setTime} invalid={Boolean(date && time && !ready)} />
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3.5 rounded-full border border-white/15 hover:bg-white/5 font-semibold text-sm transition-colors text-white/80"
          >
            Болих
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={!ready}
            className="disabled:opacity-40 flex-1 py-3.5 rounded-full bg-[var(--color-romantic-400)] hover:bg-[var(--color-romantic-500)] font-bold text-sm text-white shadow-lg shadow-[var(--color-romantic-500)]/30 transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            <Check size={18} /> Батлах
          </button>
        </div>
      </motion.div>
    </div>
  );
}
