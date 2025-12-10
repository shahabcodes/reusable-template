// 1) Shape of the translation dictionaries (en, ar)
export interface TranslationDictionary {
  app: {
    title: string;
  };
  header: {
    home: string;
    settings: string;
  };
  button: {
    save: string;
    cancel: string;
  };
  settings: {
    language: string;
    theme: string;
    themeDefault: string;
    themeDark: string;
  };
}

// 2) Keys helper for templates + IntelliSense
export const TRANSLATION_KEYS = {
  app: {
    title: 'app.title',
  },
  header: {
    home: 'header.home',
    settings: 'header.settings',
  },
  button: {
    save: 'button.save',
    cancel: 'button.cancel',
  },
  settings: {
    language: 'settings.language',
    theme: 'settings.theme',
    themeDefault: 'settings.themeDefault',
    themeDark: 'settings.themeDark',
  },
} as const;

// 3) Union of all possible key strings, used by the translate pipe
type Section<T> = T[keyof T];

export type TranslationKey =
  | Section<(typeof TRANSLATION_KEYS)['app']>
  | Section<(typeof TRANSLATION_KEYS)['header']>
  | Section<(typeof TRANSLATION_KEYS)['button']>
  | Section<(typeof TRANSLATION_KEYS)['settings']>;
