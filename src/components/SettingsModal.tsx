import { mn } from 'date-fns/locale/mn';
import { useState } from 'react';
import { motion } from 'motion/react';
import { Settings, X, Save, RotateCcw, Heart, Calendar, Phone, User } from 'lucide-react';
import { DateAppConfig, saveAppConfig, resetAppConfig } from '../config/dateConfig';
import { format } from 'date-fns';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  config: DateAppConfig;
  onConfigChange: (updated: DateAppConfig) => void;
  onOpenDateModal: () => void;
}

export default function SettingsModal({
  isOpen,
  onClose,
  config,
  onConfigChange,
  onOpenDateModal
}: Props) {
  const [formData, setFormData] = useState<DateAppConfig>(config);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = saveAppConfig(formData);
    onConfigChange(updated);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 800);
  };

  const handleReset = () => {
    if (confirm("Бүх тохиргоог анхны утгаар нь сэргээх үү?")) {
      const reset = resetAppConfig();
      setFormData(reset);
      onConfigChange(reset);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        className="w-full max-w-lg bg-neutral-900/95 border border-white/20 rounded-[32px] p-6 sm:p-8 text-white shadow-2xl relative max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
          <div className="flex items-center gap-2.5 text-[var(--color-romantic-300)]">
            <Settings size={24} />
            <h2 className="text-xl font-bold font-sans">Урилгын тохиргоо</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-sm text-white/70 mb-6 leading-relaxed">
          Хайртдаа зориулж урилгаа өөрчлөөрэй. Хадгалмагц өөрчлөлтүүд харагдана.
        </p>

        <form onSubmit={handleSave} className="space-y-5">
          {/* Урих хүний нэр */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-white/60 flex items-center gap-1.5">
              <Heart size={14} className="text-[var(--color-romantic-400)]" /> Урих хүний нэр
            </label>
            <input
              type="text"
              required
              value={formData.recipientName}
              onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
              placeholder="Жишээ нь Саруул, Хайрт минь"
              className="w-full bg-black/40 border border-white/20 rounded-xl px-4 py-3 text-white text-base font-medium outline-none focus:border-[var(--color-romantic-400)] transition-colors"
            />
          </div>

          {/* Илгээгчийн нэр */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-white/60 flex items-center gap-1.5">
              <User size={14} className="text-[var(--color-romantic-400)]" /> Таны нэр
            </label>
            <input
              type="text"
              required
              value={formData.senderName}
              onChange={(e) => setFormData({ ...formData, senderName: e.target.value })}
              placeholder="Жишээ нь Тэмүүлэн, Би"
              className="w-full bg-black/40 border border-white/20 rounded-xl px-4 py-3 text-white text-base font-medium outline-none focus:border-[var(--color-romantic-400)] transition-colors"
            />
          </div>

          {/* WhatsApp дугаар */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-white/60 flex items-center gap-1.5">
              <Phone size={14} className="text-[var(--color-romantic-400)]" /> WhatsApp дугаар (улсын кодтой)
            </label>
            <input
              type="text"
              required
              value={formData.whatsAppNumber}
              onChange={(e) => setFormData({ ...formData, whatsAppNumber: e.target.value })}
              placeholder="Жишээ нь +976 9911 2233"
              className="w-full bg-black/40 border border-white/20 rounded-xl px-4 py-3 text-white text-base font-mono outline-none focus:border-[var(--color-romantic-400)] transition-colors"
            />
            <span className="text-[11px] text-white/50 block">
              Жишээ дугаар <code className="text-white/80">+91 98765 43210</code>. Үүнийг өөрийн WhatsApp дугаараар солиорой.
            </span>
          </div>

          {/* Болзох өдрийг сонгох товч */}
          <div className="space-y-1.5 pt-2">
            <label className="text-xs font-bold uppercase tracking-wider text-white/60 flex items-center gap-1.5">
              <Calendar size={14} className="text-[var(--color-romantic-400)]" /> Болзох өдөр
            </label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenDateModal();
                }}
                className="flex-1 py-3 px-4 rounded-xl bg-black/40 border border-white/20 text-left text-sm font-semibold hover:border-[var(--color-romantic-400)] transition-colors flex items-center justify-between"
              >
                <span>
                  {formData.specialDate 
                    ? format(new Date(formData.specialDate), 'yyyy оны M-р сарын d, EEEE', { locale: mn })
                    : "Өдөр сонгоогүй байна"}
                </span>
                <span className="text-xs text-[var(--color-romantic-300)] underline">Солих</span>
              </button>
            </div>
          </div>

          {/* Үйлдлийн товчлуурууд */}
          <div className="pt-4 flex flex-col sm:flex-row gap-3 border-t border-white/10">
            <button
              type="button"
              onClick={handleReset}
              className="py-3.5 px-4 rounded-full border border-white/15 hover:bg-white/5 font-semibold text-xs transition-colors text-white/70 flex items-center justify-center gap-1.5"
            >
              <RotateCcw size={14} /> Сэргээх
            </button>
            <button
              type="submit"
              className="flex-1 py-3.5 px-6 rounded-full bg-[var(--color-romantic-400)] hover:bg-[var(--color-romantic-500)] font-bold text-sm text-white shadow-lg shadow-[var(--color-romantic-500)]/30 transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <Save size={16} /> {savedSuccess ? "Хадгаллаа! ❤️" : "Хадгалах"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
