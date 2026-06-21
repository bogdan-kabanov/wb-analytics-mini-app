<script setup lang="ts">
import { ref } from 'vue';
import { useAdminStore } from '@/entities/admin/model';
import { Card } from '@/shared/ui';

const store = useAdminStore();

const tgId = ref('');
const name = ref('');
const commissionPercent = ref(10);
const inviteLink = ref('');
const error = ref('');
const submitting = ref(false);

async function handleSubmit() {
  error.value = '';
  inviteLink.value = '';

  if (!tgId.value.trim() || !name.value.trim()) {
    error.value = 'Заполните все поля';
    return;
  }

  submitting.value = true;
  try {
    const result = await store.addCreator(
      tgId.value.trim(),
      name.value.trim(),
      commissionPercent.value,
    );
    inviteLink.value = result.inviteLink;
    tgId.value = '';
    name.value = '';
    commissionPercent.value = 10;
  } catch (e: any) {
    error.value = e?.response?.data?.message || 'Ошибка создания креатора';
  } finally {
    submitting.value = false;
  }
}

function copyLink() {
  navigator.clipboard.writeText(inviteLink.value);
}
</script>

<template>
  <div>
    <Card title="Добавить креатора">
      <form class="form" @submit.prevent="handleSubmit">
        <div class="form__field">
          <label class="form__label">Telegram ID</label>
          <input
            v-model="tgId"
            class="form__input"
            type="text"
            placeholder="123456789"
            inputmode="numeric"
          />
        </div>

        <div class="form__field">
          <label class="form__label">Имя</label>
          <input
            v-model="name"
            class="form__input"
            type="text"
            placeholder="Имя креатора"
          />
        </div>

        <div class="form__field">
          <label class="form__label">Комиссия, %</label>
          <input
            v-model.number="commissionPercent"
            class="form__input"
            type="number"
            min="0"
            max="100"
            step="1"
          />
        </div>

        <p v-if="error" class="form__error">{{ error }}</p>

        <button class="form__btn" type="submit" :disabled="submitting">
          {{ submitting ? 'Создание...' : 'Создать и получить ссылку' }}
        </button>
      </form>
    </Card>

    <Card v-if="inviteLink" title="Ссылка-приглашение">
      <div class="invite">
        <p class="invite__link">{{ inviteLink }}</p>
        <button class="invite__copy" @click="copyLink">Скопировать</button>
      </div>
    </Card>
  </div>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form__field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.form__label {
  font-size: 13px;
  color: var(--tg-theme-hint-color, #999);
}

.form__input {
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid var(--tg-theme-secondary-bg-color, #e0e0e0);
  font-size: 15px;
  background: var(--tg-theme-secondary-bg-color, #f8f8f8);
  color: var(--tg-theme-text-color, #000);
  outline: none;
}

.form__input:focus {
  border-color: var(--tg-theme-button-color, #2481cc);
}

.form__error {
  color: #c62828;
  font-size: 13px;
  margin: 0;
}

.form__btn {
  padding: 12px;
  border: none;
  border-radius: 8px;
  background: var(--tg-theme-button-color, #2481cc);
  color: var(--tg-theme-button-text-color, #fff);
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}

.form__btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.invite {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.invite__link {
  word-break: break-all;
  font-size: 13px;
  color: var(--tg-theme-link-color, #2481cc);
  margin: 0;
  padding: 8px;
  background: var(--tg-theme-secondary-bg-color, #f0f0f0);
  border-radius: 6px;
}

.invite__copy {
  align-self: flex-start;
  padding: 6px 14px;
  border: none;
  border-radius: 6px;
  background: var(--tg-theme-button-color, #2481cc);
  color: var(--tg-theme-button-text-color, #fff);
  font-size: 13px;
  cursor: pointer;
}
</style>
