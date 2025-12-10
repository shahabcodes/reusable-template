import { ChangeDetectorRef, Pipe, PipeTransform } from '@angular/core';
import { Subscription } from 'rxjs';
import { LanguageService } from '../../core/services/language.service';
import { TranslationKey } from '../../i18n/translation.model';

@Pipe({
  name: 'translate',
  standalone: true,
  pure: false,
})
export class TranslatePipe implements PipeTransform {
  private lastKey = '';
  private lastValue = '';
  private sub: Subscription;

  constructor(
    private readonly language: LanguageService,
    private readonly cdr: ChangeDetectorRef
  ) {
    this.sub = this.language.lang$.subscribe(() => {
      if (this.lastKey) {
        this.lastValue = this.language.translate(this.lastKey);
        this.cdr.markForCheck();
      }
    });
  }

  transform(key: TranslationKey | string): string {
    if (this.lastKey !== key) {
      this.lastKey = key;
      this.lastValue = this.language.translate(key);
    }
    return this.lastValue;
  }
}
