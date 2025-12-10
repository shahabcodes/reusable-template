import { Component } from '@angular/core';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { TRANSLATION_KEYS } from '../../i18n/translation.model';

@Component({
  standalone: true,
  selector: 'app-settings',
  imports: [TranslatePipe],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss'],
})
export class SettingsComponent {
      readonly t = TRANSLATION_KEYS;
    
}
