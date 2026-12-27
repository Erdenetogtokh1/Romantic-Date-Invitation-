import { useState } from 'react';
import { motion } from 'motion/react';
import { Download, X, Check, FileArchive, Terminal, Sparkles, Loader2 } from 'lucide-react';
import JSZip from 'jszip';
import { DateAppConfig } from '../config/dateConfig';
import { GIFS } from '../constants';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  config: DateAppConfig;
}

export default function ExportModal({ isOpen, onClose, config }: Props) {
  const [isExporting, setIsExporting] = useState(false);
  const [exportComplete, setExportComplete] = useState(false);

  if (!isOpen) return null;

  const handleDownloadZip = async () => {
    try {
      setIsExporting(true);
      const zip = new JSZip();

      // Төслийн үндсэн файлууд
      zip.file('README.md', `# Болзооны урилгын загвар ❤️
*Бүтээсэн хүн · Nikhil Chauhan*

Энэ бол таны тохиргоотой болзооны урилгын хуулбар юм.

### Ажиллуулах заавар
1. Шаардлагатай сангуудыг суулгах \`npm install\`
2. Хөгжүүлэлтийн серверийг эхлүүлэх \`npm run dev\`
3. Нийтлэхэд бэлтгэх \`npm run build\`

### Одоогийн тохиргоо
- **Урих хүний нэр**: ${config.recipientName}
- **Таны нэр**: ${config.senderName}
- **WhatsApp дугаар**: ${config.whatsAppNumber}
- **Болзох өдөр**: ${config.specialDate || 'Урилга дээр сонгоно'}

Бүх тохиргоог дараах файлаас харна уу \`src/config/dateConfig.ts\`.
`);

      zip.file('package.json', JSON.stringify({
        name: "love-project",
        version: "1.0.0",
        private: true,
        type: "module",
        author: "Nikhil Chauhan",
        scripts: {
          "dev": "vite",
          "build": "tsc && vite build",
          "preview": "vite preview"
        },
        dependencies: {
          "@tailwindcss/vite": "^4.1.14",
          "@vitejs/plugin-react": "^5.0.4",
          "canvas-confetti": "^1.9.4",
          "date-fns": "^4.4.0",
          "lucide-react": "^0.546.0",
          "motion": "^12.23.24",
          "react": "^19.0.1",
          "react-dom": "^19.0.1",
          "tailwindcss": "^4.1.14",
          "typescript": "~5.8.2",
          "vite": "^6.2.3"
        },
        devDependencies: {
          "@types/canvas-confetti": "^1.9.0",
          "@types/node": "^22.14.0",
          "@types/react": "^19.0.10",
          "@types/react-dom": "^19.0.4"
        }
      }, null, 2));

      zip.file('tsconfig.json', JSON.stringify({
        compilerOptions: {
          target: "ES2020",
          useDefineForClassFields: true,
          lib: ["ES2020", "DOM", "DOM.Iterable"],
          module: "ESNext",
          skipLibCheck: true,
          moduleResolution: "bundler",
          allowImportingTsExtensions: true,
          resolveJsonModule: true,
          isolatedModules: true,
          noEmit: true,
          jsx: "react-jsx",
          strict: true,
          noUnusedLocals: true,
          noUnusedParameters: true,
          noFallthroughCasesInSwitch: true
        },
        include: ["src"]
      }, null, 2));

      zip.file('vite.config.ts', `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 3000, host: '0.0.0.0' }
});
`);

      zip.file('index.html', `<!doctype html>
<html lang="mn">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0" />
    <title>Болзооны урилга · ${config.recipientName} ❤️</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400..700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <meta name="description" content="Хоёулаа болзоонд явах уу?" />
    <meta property="og:title" content="Болзооны урилга ❤️" />
    <meta property="og:description" content="Хоёулаа болзоонд явах уу?" />
    <meta property="og:type" content="website" />
    <meta name="theme-color" content="#fff0f3" />
  </head>
  <body>
    <div id="heart-container" class="floating-hearts-container"></div>
    <div id="root"></div>
    <script>
      const container = document.getElementById('heart-container');
      const heartCount = window.innerWidth < 600 ? 15 : 30;
      for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerHTML = Math.random() > 0.5 ? '♡' : '♥';
        const size = Math.random() * 12 + 10;
        const left = Math.random() * 100;
        const duration = Math.random() * 15 + 15;
        const delay = Math.random() * 10;
        heart.style.fontSize = \`\${size}px\`;
        heart.style.left = \`\${left}%\`;
        heart.style.animationDuration = \`\${duration}s\`;
        heart.style.animationDelay = \`-\${delay}s\`;
        const direction = Math.random() > 0.5 ? 1 : -1;
        heart.style.setProperty('--direction', direction);
        container.appendChild(heart);
      }
    </script>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`);

      // Хэрэглэгчийн сонгосон тохиргоо
      const customConfigContent = `/**
 * БОЛЗООНЫ УРИЛГЫН ТОХИРГОО
 * Бүтээсэн хүн · Nikhil Chauhan
 */
export interface DateAppConfig {
  recipientName: string;
  senderName: string;
  whatsAppNumber: string;
  specialDate: string | null;
  audioUrl: string;
  messages: {
    questionTitle: string;
    questionSubtitle: string;
    celebrationTitle: string;
    celebrationSubtitle: string;
    quoteTitle: string;
    quoteSubtitle: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
  };
}

export const DEFAULT_CONFIG: DateAppConfig = ${JSON.stringify(config, null, 2)};

export function getAppConfig(): DateAppConfig {
  try {
    const saved = localStorage.getItem('love_project_custom_config');
    if (saved) return { ...DEFAULT_CONFIG, ...JSON.parse(saved) };
  } catch (e) {}
  return DEFAULT_CONFIG;
}

export function saveAppConfig(newConfig: Partial<DateAppConfig>): DateAppConfig {
  const current = getAppConfig();
  const updated = { ...current, ...newConfig };
  try {
    localStorage.setItem('love_project_custom_config', JSON.stringify(updated));
  } catch (e) {}
  return updated;
}

export function resetAppConfig(): DateAppConfig {
  try {
    localStorage.removeItem('love_project_custom_config');
  } catch (e) {}
  return DEFAULT_CONFIG;
}
`;
      zip.file('src/config/dateConfig.ts', customConfigContent);

      // Хөдөлгөөнт зургуудыг татаж багцлах
      const gifFolder = zip.folder('public/gifs');
      if (gifFolder) {
        for (const [key, path] of Object.entries(GIFS)) {
          try {
            const resp = await fetch(path);
            if (resp.ok) {
              const blob = await resp.blob();
              const filename = path.split('/').pop() || `${key}.gif`;
              gifFolder.file(filename, blob);
            }
          } catch (e) {
            console.warn(`Файлыг татаж чадсангүй ${path}`, e);
          }
        }
      }

      // ZIP файл үүсгээд татаж эхлэх
      const content = await zip.generateAsync({ type: 'blob' });
      const downloadUrl = URL.createObjectURL(content);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `болзоо-${config.recipientName.toLowerCase().replace(/[^a-z0-9а-яёөү]/g, '-') || 'урилга'}.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(downloadUrl);

      setExportComplete(true);
      setTimeout(() => setExportComplete(false), 3000);
    } catch (err) {
      console.error("Файл үүсгэхэд алдаа гарлаа", err);
      alert("ZIP файл үүсгэж чадсангүй. Командын мөрөнд npm run export гэж бичиж ажиллуулна уу.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        className="w-full max-w-lg bg-neutral-900/95 border border-white/20 rounded-[32px] p-6 sm:p-8 text-white shadow-2xl relative"
      >
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
          <div className="flex items-center gap-2.5 text-[var(--color-romantic-300)]">
            <FileArchive size={24} />
            <h2 className="text-xl font-bold font-sans">Төслийг татах</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-sm text-white/70 mb-6 leading-relaxed">
          Нэр, болзох өдөр, WhatsApp дугаарын одоогийн тохиргоотой хуулбарыг татаж аваарай.
        </p>

        {/* Одоогийн тохиргооны тойм */}
        <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2 mb-6 text-sm">
          <div className="flex justify-between">
            <span className="text-white/60">Урих хүн:</span>
            <span className="font-semibold text-[var(--color-romantic-300)]">{config.recipientName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/60">WhatsApp дугаар:</span>
            <span className="font-mono">{config.whatsAppNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/60">Болзох өдөр:</span>
            <span>{config.specialDate ? config.specialDate.split('T')[0] : 'Урилга дээр сонгоно'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/60">Бүтээгч:</span>
            <span className="font-semibold">Nikhil Chauhan</span>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-2 text-xs text-white/60">
            <Sparkles size={14} className="text-[var(--color-romantic-300)]" />
            <span>HTML, тохиргооны файл болон хөдөлгөөнт зургууд багтана.</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-white/60">
            <Terminal size={14} className="text-white/40" />
            <span>Командын мөрөөс ажиллуулах бол <code className="text-white/80 bg-white/10 px-1 py-0.5 rounded">npm run export</code></span>
          </div>
        </div>

        {/* Татах товч */}
        <button
          disabled={isExporting}
          onClick={handleDownloadZip}
          className="w-full py-4 px-6 rounded-full bg-[var(--color-romantic-400)] hover:bg-[var(--color-romantic-500)] font-bold text-base text-white shadow-xl shadow-[var(--color-romantic-500)]/30 transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
        >
          {isExporting ? (
            <>
              <Loader2 size={20} className="animate-spin" /> ZIP файл бэлдэж байна...
            </>
          ) : exportComplete ? (
            <>
              <Check size={20} /> Татаж эхэллээ! ❤️
            </>
          ) : (
            <>
              <Download size={20} /> ZIP файл татах
            </>
          )}
        </button>
      </motion.div>
    </div>
  );
}
