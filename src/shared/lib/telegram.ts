import { ref } from 'vue';

export interface TgUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

export const user = ref<TgUser | null>(null);

export function initTelegram(): void {
  const tg = window.Telegram?.WebApp;
  if (!tg) return;

  tg.ready();
  tg.expand();

  if (tg.initDataUnsafe?.user) {
    user.value = tg.initDataUnsafe.user as TgUser;
  }
}

export function getTgId(): string {
  if (user.value) return String(user.value.id);
  const params = new URLSearchParams(window.location.search);
  return params.get('tgId') || '0';
}

export function getInitData(): string {
  return window.Telegram?.WebApp?.initData || '';
}

export function closeMiniApp(): void {
  window.Telegram?.WebApp?.close();
}