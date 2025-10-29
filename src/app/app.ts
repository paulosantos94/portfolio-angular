import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  name = '';
  password = '';
  loading = false;
  error = '';
  // no ambiente servidor (SSR) `localStorage`/`window` não existem — proteger o acesso
  isAuthenticated = (typeof window !== 'undefined' && !!window.localStorage?.getItem('portfolio-auth')) || false;

  login() {
    this.error = '';
    if (!this.name) {
      this.error = 'Informe seu nome.';
      return;
    }
    if (!this.password) {
      this.error = 'Informe a senha.';
      return;
    }
    // Simula um carregamento / validação simples
    this.loading = true;
    setTimeout(() => {
      this.loading = false;
      // senha simples: 1234 (você pode alterar)
      if (this.password === '1234') {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem('portfolio-auth', this.name);
        }
        this.isAuthenticated = true;
      } else {
        this.error = 'Senha incorreta.';
      }
    }, 900);
  }

  logout() {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem('portfolio-auth');
    }
    this.isAuthenticated = false;
    this.name = '';
    this.password = '';
  }
}
