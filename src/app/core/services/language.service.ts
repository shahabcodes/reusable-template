import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { en } from '../../i18n/en';
import { ar } from '../../i18n/ar';
import { TranslationDictionary } from '../../i18n/translation.model';

export type Lang = 'en' | 'ar';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private dictionaries: Record<Lang, TranslationDictionary> = { en, ar };

  private currentLang$ = new BehaviorSubject<Lang>('en');
  readonly lang$ = this.currentLang$.asObservable();

  constructor() {
    this.applyHtmlAttributes(this.currentLang$.value);
  }

  setLanguage(lang: Lang) {
    if (this.currentLang$.value === lang) return;
    this.currentLang$.next(lang);
    this.applyHtmlAttributes(lang);
  }

  getLanguage(): Lang {
    return this.currentLang$.value;
  }

  translate(path: string): string {
    try {
      const lang = this.currentLang$.value;
      const segments = path.split('.');
      let value: any = this.dictionaries[lang];

      for (const key of segments) {
        value = value[key];
        if (value == null) return path;
      }

      return typeof value === 'string' ? value : path;
    } catch {
      return path;
    }
  }

  private applyHtmlAttributes(lang: Lang) {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    const html = document.documentElement;

    html.setAttribute('lang', lang);
    html.setAttribute('dir', dir);
  }
}
