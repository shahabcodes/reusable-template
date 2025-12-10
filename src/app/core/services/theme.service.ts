import { Injectable } from '@angular/core';

export type ThemeName = 'default' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private currentTheme: ThemeName = 'default';

  constructor() {
    this.applyTheme(this.currentTheme);
  }

  getTheme(): ThemeName {
    return this.currentTheme;
  }

  setTheme(theme: ThemeName) {
    if (this.currentTheme === theme) return;
    this.currentTheme = theme;
    this.applyTheme(theme);
  }

  private applyTheme(theme: ThemeName) {
    const root = document.documentElement;
    root.classList.remove('theme-default', 'theme-dark');
    root.classList.add(`theme-${theme}`);
  }
}
