import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  currentLang: string = 'EN';

  // بنعمل EventEmitter عشان نبلغ الـ AppComponent لما اللغة تتغير
  @Output() langChanged = new EventEmitter<string>();

  toggleLanguage() {
    this.currentLang = this.currentLang === 'EN' ? 'AR' : 'EN';
    this.langChanged.emit(this.currentLang);
    
    // تغيير اتجاه الصفحة (RTL للعربي و LTR للإنجليزي)
    document.documentElement.dir = this.currentLang === 'AR' ? 'rtl' : 'ltr';
    document.documentElement.lang = this.currentLang === 'AR' ? 'ar' : 'en';
  }
}