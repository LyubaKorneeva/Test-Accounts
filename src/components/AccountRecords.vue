<script setup lang="ts">
import { ref } from 'vue'

interface AccountRecord {
  id: number
  tags: string
  type: string
  login: string
  password: string
  showPassword: boolean
}

const records = ref<AccountRecord[]>([
  { id: 1, tags: 'XXX', type: 'Локальная', login: 'Значение', password: '••••••', showPassword: false },
  { id: 2, tags: 'XXX; YYYYYYYYY; IIIIIIII; MMMMMMMMM', type: 'Локальная', login: 'Значение', password: '••••••', showPassword: false },
  { id: 3, tags: 'XXX', type: 'Локальная', login: 'Значение', password: '••••••', showPassword: false },
  { id: 4, tags: 'Значение', type: 'LDAP', login: 'Значение', password: '', showPassword: false },
  { id: 5, tags: 'Значение', type: 'LDAP', login: 'Значение', password: '', showPassword: false }
])

const addRecord = () => {
  const newId = Math.max(...records.value.map(r => r.id), 0) + 1
  records.value.push({
    id: newId,
    tags: '',
    type: 'Локальная',
    login: '',
    password: '',
    showPassword: false
  })
}

const deleteRecord = (id: number) => {
  records.value = records.value.filter(r => r.id !== id)
}

const togglePasswordVisibility = (id: number) => {
  const record = records.value.find(r => r.id === id)
  if (record) {
    record.showPassword = !record.showPassword
  }
}
</script>

<template>
  <div class="account-records">
    <div class="header">
      <h2>Учетные записи</h2>
      <button class="add-btn" @click="addRecord"><p class="plus">+</p></button>
    </div>

    <div class="info-banner">
      <span class="info-icon">?</span>
      <span>Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;</span>
    </div>

    <div class="table-header">
      <div class="col-tags">Метки</div>
      <div class="col-type">Тип записи</div>
      <div class="col-login">Логин</div>
      <div class="col-password">Пароль</div>
      <div class="col-actions"></div>
    </div>

    <div class="records">
      <div v-for="record in records" :key="record.id" class="record-row">
        <input
          v-model="record.tags"
          type="text"
          class="input-tags"
          placeholder="Метка"
        />

        <select v-model="record.type" class="select-type">
          <option>Локальная</option>
          <option>LDAP</option>
        </select>

        <input
          v-model="record.login"
          type="text"
          :class="record.type === 'LDAP' ? 'input-login-ldap' : 'input-login'"
          placeholder="Логин"
        />

        <div v-if="record.type !== 'LDAP'" class="password-field">
          <input
            type="password"
            v-model="record.password"
            class="input-password"
            placeholder="Пароль"
          />
          <button
            class="toggle-password"
            @click="togglePasswordVisibility(record.id)"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
              <line v-if="!record.showPassword" x1="3" y1="3" x2="21" y2="21"/>
            </svg>
          </button>
        </div>

        <button class="delete-btn" @click="deleteRecord(record.id)">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.account-records {
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.header h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

.add-btn {
  padding: 0;
  width: 32px;
  height: 32px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  font-size: 20px;
  color: #666;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.plus{
  margin-top: 0px;
  margin-bottom: 4px;
}

.add-btn:hover {
  background: #f5f5f5;
}

.info-banner {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 5px 5px;
  background: #e8f4fd;
  border-radius: 4px;
  margin-bottom: 20px;
  font-size: 14px;
  color: #555;
}

.info-icon {
  width: 20px;
  height: 20px;
  border: 2px solid #666;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: bold;
  color: #666;
  flex-shrink: 0;
}

.table-header {
  display: grid;
  grid-template-columns: 0.9fr 0.5fr 0.9fr 1.05fr 30px;
  gap: 12px;
  padding: 8px 0;
  font-size: 13px;
  color: #999;
  margin-bottom: 8px;
  text-align: initial;
}

.records {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.record-row {
  display: grid;
  grid-template-columns: 0.9fr 0.5fr 0.9fr 1.05fr 30px;
  gap: 12px;
  align-items: center;
}

input, select {
  padding: 5px 5px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  background: white;
  color: #333;
}

input:focus, select:focus {
  outline: none;
  border-color: #4a9eff;
}

.input-tags {
  grid-column: 1;
}

.select-type {
  grid-column: 2;
  cursor: pointer;
}

.input-login {
  grid-column: 3;
}

.input-login-ldap{
  grid-column: span 2;
}

.password-field {
  grid-column: 4;
  position: relative;
  display: flex;
  align-items: center;
}

.input-password {
  width: 100%;
  padding-right: 40px;
}

.toggle-password {
  position: absolute;
  right: 8px;
  background: none;
  border: none;
  cursor: pointer;
  color: #999;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.toggle-password:hover {
  color: #666;
}

.delete-btn {
  grid-column: 5;
  background: none;
  border: none;
  cursor: pointer;
  color: #999;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.delete-btn:hover {
  color: #ff4444;
}
</style>
