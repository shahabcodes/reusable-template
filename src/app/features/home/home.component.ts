import { Component } from '@angular/core';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { TRANSLATION_KEYS } from '../../i18n/translation.model';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [TranslatePipe],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
    readonly t = TRANSLATION_KEYS;
    
}
