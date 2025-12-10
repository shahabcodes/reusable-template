import { Component } from '@angular/core';
import { Lang, LanguageService } from '../../../core/services/language.service';

@Component({
  standalone: true,
  selector: 'app-language-switcher',
  templateUrl: './language-switcher.component.html',
  styleUrls: ['./language-switcher.component.scss'],
})
export class LanguageSwitcherComponent {
  languages: Lang[] = ['en', 'ar'];

  constructor(private languageService: LanguageService) {}

  setLanguage(lang: Lang) {
    this.languageService.setLanguage(lang);
  }

  isActive(lang: Lang): boolean {
    return this.languageService.getLanguage() === lang;
  }
}
