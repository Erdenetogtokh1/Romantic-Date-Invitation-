import { isUpcoming } from '../meeting';
import { useState } from 'react';
import { sendInvitation } from '../email';
import { mn } from 'date-fns/locale/mn';
import { motion } from 'motion/react';
import { ChevronLeft, CalendarHeart, MapPin } from 'lucide-react';
import { format } from 'date-fns';
import { DatePlan } from '../types';
import { DateAppConfig } from '../config/dateConfig';

interface Props {
  key?: string;
  plan: DatePlan;
  config: DateAppConfig;
  onEditDate: () => void;
  onConfirm: () => void;
  onBack: () => void;
  onReset: () => void;
}

export default function SummaryScreen({ plan, config, onEditDate, onConfirm, onBack, onReset }: Props) {
  const formattedDate = plan.date ? format(new Date(plan.date), 'yyyy оны M-р сарын d, EEEE', { locale: mn }) : 'Товлоогүй';
  
  const activitiesStr = plan.activities.length 
    ? plan.activities.map(a => a.charAt(0).toUpperCase() + a.slice(1)).join(', ')
    : 'Хөгжилтэй зүйл';

  const [status, setStatus] = useState<'idle' | 'sending' | 'failed'>('idle');
  const sending = status === 'sending';

  const handleConfirm = async () => {
    if (sending) return;
    if (!isUpcoming(plan.date, plan.time)) {
      onEditDate();
      return;
    }
    setStatus('sending');
    try {
      await sendInvitation({
        recipient: config.recipientName,
        date: formattedDate,
        time: plan.time,
        activities: activitiesStr,
      });
      onConfirm();
    } catch {
      setStatus('failed');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col w-full min-h-full pb-4"
    >
      <button disabled={sending} onClick={onBack} className="text-[10px] uppercase tracking-widest font-bold opacity-50 mb-6 flex items-center gap-1 self-start p-2 -ml-2 rounded-lg hover:bg-white/10 transition-colors">
        <ChevronLeft size={16} /> <span className="mt-0.5">БУЦАХ</span>
      </button>

      <div className="text-center space-y-2 mb-8">
        <h1 className="text-3xl font-bold leading-tight">
          Бидний төлөвлөгөө ❤️
        </h1>
        <p className="font-handwriting text-xl text-[var(--color-romantic-300)]">
          {config.recipientName} + {config.senderName}
        </p>
      </div>

      <div className="bg-black/50 backdrop-blur-md rounded-[32px] p-8 shadow-sm border border-white/10 space-y-6 mb-8 relative overflow-hidden">
        <div className="relative z-10 flex items-start gap-4">
          <div className="bg-white/10 text-[var(--color-romantic-300)] p-3 rounded-[16px]">
            <CalendarHeart size={20} />
          </div>
          <div>
            <p className="text-xs font-bold text-white/60 mb-1">Өдөр, цаг</p>
            <p className="font-bold text-base">{formattedDate}</p>
            <p className="font-bold text-xl text-[var(--color-romantic-300)]">{plan.time || 'Цаг сонгоогүй'}</p>
            <button type="button" disabled={sending} onClick={onEditDate} className="mt-2 text-sm underline">
              Өдөр, цаг өөрчлөх
            </button>
          </div>
        </div>

        <div className="h-px w-full bg-white/10"></div>

        <div className="relative z-10 flex items-start gap-4">
          <div className="bg-white/10 text-[var(--color-romantic-300)] p-3 rounded-[16px]">
            <MapPin size={20} />
          </div>
          <div>
            <p className="text-xs font-bold text-white/60 mb-1">Төлөвлөгөө</p>
            <p className="font-bold text-base">{activitiesStr}</p>
          </div>
        </div>
      </div>

      <div className="text-center space-y-2 mb-12">
        <h2 className="text-2xl font-bold">Ингээд болзоогоо төлөвлөчихлөө. 🥹</h2>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-auto w-full max-w-md mx-auto flex flex-col gap-3 z-50"
      >
        {status === 'failed' && (
          <p className="text-center text-sm text-white/85" role="alert">
            Хариу илгээгдсэнийг баталгаажуулж чадсангүй. Сонголтууд хадгалагдсан тул дахин оролдоорой.
          </p>
        )}
        <button
          disabled={sending}
          onClick={handleConfirm}
          className="w-full bg-[var(--color-romantic-400)] text-white font-bold py-4 rounded-full shadow-xl shadow-[var(--color-romantic-500)]/30 disabled:opacity-50 active:scale-95 transition-all text-lg"
        >
          {sending ? 'Илгээж байна…' : status === 'failed' ? 'Дахин илгээх' : 'Болзъё ❤️'}
        </button>
        <button 
          disabled={sending} onClick={onReset}
          className="text-xs font-bold text-white/60 hover:text-white/80 transition-colors py-2"
        >
          Түр хүлээгээрэй, нэг зүйл өөрчилье
        </button>
      </motion.div>
    </motion.div>
  );
}
