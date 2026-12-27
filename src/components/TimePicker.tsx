import { Clock3 } from 'lucide-react';

interface Props {
  value: string;
  onChange: (time: string) => void;
  invalid: boolean;
}

export default function TimePicker({ value, onChange, invalid }: Props) {
  return (
    <div className="w-full space-y-3 rounded-2xl border border-white/10 bg-black/30 p-4">
      <label className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
        <span className="flex items-center gap-2">
          <Clock3 size={17} className="text-[var(--color-romantic-300)]" />
          Уулзах цаг
        </span>
        <input
          type="time"
          required
          value={value}
          aria-invalid={invalid}
          onChange={event => onChange(event.target.value)}
          className="min-w-0 max-w-full rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-base [color-scheme:dark] focus:border-[var(--color-romantic-300)]"
        />
      </label>
      <div className="grid grid-cols-3 gap-2">
        {['12:00', '18:00', '19:30'].map(time => (
          <button
            type="button"
            key={time}
            aria-pressed={value === time}
            onClick={() => onChange(time)}
            className="rounded-xl bg-white/10 py-2 text-sm font-semibold hover:bg-white/20 aria-pressed:bg-[var(--color-romantic-400)]"
          >
            {time}
          </button>
        ))}
      </div>
      {invalid && <p role="alert" className="text-sm text-rose-200">Ирээдүйн өдөр, цаг сонгоорой.</p>}
    </div>
  );
}
