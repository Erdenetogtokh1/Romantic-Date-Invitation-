/**
 * ============================================================================
 * БОЛЗООНЫ УРИЛГЫН ТОХИРГОО
 * ============================================================================
 * 
 * Доорх утгуудыг өөрчилж хайртай хүндээ зориулсан урилга бэлдээрэй.
 * 
 * Нэр, өдрийг урилгын тохиргооноос бас өөрчилж болно.
 */

export interface DateAppConfig {
  /** Урих хүний нэр */
  recipientName: string;

  /** Илгээгчийн нэр */
  senderName: string;

  /** 
   * Болзох өдрийг он-сар-өдөр хэлбэрээр зааж болно.
   * Утгыг null хэвээр үлдээвэл уригдсан хүн өдрөө сонгоно.
   */
  specialDate: string | null;

  /** Арын хөгжмийн холбоос */
  audioUrl: string;

  /** Урилгын гарчиг, бичвэрүүд */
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

export const DEFAULT_CONFIG: DateAppConfig = {
  recipientName: "Сувдаа",
  senderName: "Эрдээ",
  specialDate: null,
  audioUrl: "/audio/anhnii-hair.mp3",
  messages: {
    questionTitle: "Надтай болзоонд явах уу? ❤️",
    questionSubtitle: "Чамаас нэг юм асууя...",
    celebrationTitle: "Ямар гоё вэ! 🥹❤️",
    celebrationSubtitle: "Чамайг зөвшөөрөөсэй гэж битүүхэн хүсэж байлаа.",
    quoteTitle: "Нээрээ шүү,\nСувдаа! ❤️",
    quoteSubtitle: "Бас нэг зүйл...",
    confirmedTitle: "Болзохоор тохирлоо! ❤️",
    confirmedSubtitle: "Уулзах өдрөө тэсэн ядан хүлээж байна. 🥹"
  }
};

const STORAGE_KEY = 'love_project_custom_config';

/**
 * Хөтөчид хадгалсан тохиргоог эхэлж уншина.
 */
export function getAppConfig(): DateAppConfig {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const previous = JSON.parse(saved);
      delete previous.whatsAppNumber;
      if (!previous.audioUrl || previous.audioUrl === 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3') {
        delete previous.audioUrl;
      }
      const config = { ...DEFAULT_CONFIG, ...previous };
      if (['Your Special Someone', 'Хайрт минь'].includes(config.recipientName)) config.recipientName = DEFAULT_CONFIG.recipientName;
      if (['Me', 'Би'].includes(config.senderName)) config.senderName = DEFAULT_CONFIG.senderName;
      const oldMessages = {
        "questionTitle": "Will you meet me? ❤️",
        "questionSubtitle": "A tiny question for you...",
        "celebrationTitle": "Yayyyy... 🥹❤️",
        "celebrationSubtitle": "I was secretly hoping you'd say yes.",
        "quoteTitle": "Esa hi kya\nmeri jaan? ❤️",
        "quoteSubtitle": "One little thing...",
        "confirmedTitle": "It's a date! ❤️",
        "confirmedSubtitle": "Now I have something to look forward to. 🥹"
      };
      config.messages = { ...DEFAULT_CONFIG.messages, ...previous.messages };
      for (const key of Object.keys(oldMessages) as (keyof typeof oldMessages)[]) {
        if (config.messages[key] === oldMessages[key]) config.messages[key] = DEFAULT_CONFIG.messages[key];
      }
      if (config.messages.quoteTitle === 'Нээрээ шүү,\nхайрт минь! ❤️') {
        config.messages.quoteTitle = DEFAULT_CONFIG.messages.quoteTitle;
      }
      return config;
    }
  } catch (e) {
    console.warn("Хадгалсан тохиргоог уншиж чадсангүй", e);
  }
  return DEFAULT_CONFIG;
}

/**
 * Өөрчилсөн тохиргоог хөтөчид хадгална.
 */
export function saveAppConfig(newConfig: Partial<DateAppConfig>): DateAppConfig {
  const current = getAppConfig();
  const updated = { ...current, ...newConfig };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.warn("Тохиргоог хадгалж чадсангүй", e);
  }
  return updated;
}

/**
 * Анхны тохиргоог сэргээнэ.
 */
export function resetAppConfig(): DateAppConfig {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.warn("Тохиргоог сэргээж чадсангүй", e);
  }
  return DEFAULT_CONFIG;
}
