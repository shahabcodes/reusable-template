import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '../shared/pipes/translate.pipe';
import { LanguageSwitcherComponent } from '../shared/components/language-switcher/language-switcher.component';
import { ThemeService, ThemeName } from '../core/services/theme.service';
import { TRANSLATION_KEYS } from '../i18n/translation.model';

interface NavItem {
  path: string;
  labelKey: string;
}

@Component({
  standalone: true,
  selector: 'app-layout',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    TranslatePipe,
    LanguageSwitcherComponent,
  ],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
})
export class LayoutComponent {
  // 👈 expose keys to the template
  readonly t = TRANSLATION_KEYS;

  navItems: NavItem[] = [
    { path: '/', labelKey: TRANSLATION_KEYS.header.home },
    { path: '/settings', labelKey: TRANSLATION_KEYS.header.settings },
  ];

  constructor(private themeService: ThemeService) {}

  setTheme(theme: ThemeName) {
    this.themeService.setTheme(theme);
  }

  get currentTheme(): ThemeName {
    return this.themeService.getTheme();
  }
}
