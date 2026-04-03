# 🛡️ Legalease (TermsSimplified)

**AI-powered browser extension that summaries long "Terms & Conditions" and highlights risks instantly.**

Legalease is your personal privacy shield. It uses Google Gemini AI to analyze complex legal documents on any website, providing a clear "traffic light" summary of potential privacy risks.

[![Author: zomurb](https://img.shields.io/badge/Author-zomurb-pink.svg)](https://github.com/zomurb)
[![Telegram](https://img.shields.io/badge/Telegram-Contact-blue.svg)](https://t.me/zomurb)

---

## 🌍 Language / Язык
- [English](#-english-version)
- [Русский](#-русская-версия)

---

## 🇺🇸 English Version

### 🚀 Why Legalease?
99% of people click "Accept" without reading. This leads to companies legally owning your data, selling your history, or stripping you of your rights. Legalease reads the fine print so you don't have to.

### ✨ Key Features
- **Auto-Scanner:** Detects T&C and Privacy Policy text on the fly.
- **AI Summary:** Provides a 2-sentence human-readable overview.
- **Risk Score:** Categorizes clauses into **Red** (High Risk), **Yellow** (Moderate), and **Green** (Safe).
- **Neo-Brutalist UI:** A bold, high-contrast design for maximum readability.

### 🛠 How to Use
1. Clone the repo.
2. `npm install` and `npm run build`.
3. Open Chrome/Edge/Brave.
4. Go to `chrome://extensions`.
5. Enable **Developer mode**.
6. Click **Load unpacked** and select the `dist` folder.
7. **Important:** Add your API key in `src/services/ai.ts`.

---

## 🇷🇺 Русская Версия

### 🚀 Зачем нужен Legalease?
99% людей нажимают «Принять», не читая условий. Это позволяет компаниям легально торговать вашими данными, историей браузера и лишать вас прав на контент. Legalease читает мелкий шрифт за вас.

### ✨ Основные фичи
- **Авто-сканер:** Мгновенно находит текст условий использования на любой странице.
- **AI-резюме:** Переводит юридический язык на человеческий в двух предложениях.
- **Оценка рисков:** Делит пункты на **Красные** (опасно), **Желтые** (стоит обратить внимание) и **Зеленые** (безопасно).
- **Дизайн Neo-Brutalist:** Яркий, контрастный интерфейс для лучшего восприятия.

---

## 🛠 Технический стек
- **React 19** + **TypeScript**
- **Vite** + **CRXJS** (Extension Bundler)
- **Tailwind CSS** (Styling)
- **Google Gemini API** (AI Analysis)
- **Lucide React** (Icons)

## ⚙️ Установка и Настройка
1. **Клонируйте репозиторий:**
   ```bash
   git clone https://github.com/zomurb/Legalease.git
   cd Legalease
   ```
2. **Установите зависимости:**
   ```bash
   npm install
   ```
3. **Настройте API ключ:**
   Откройте файл `src/services/ai.ts` и вставьте ваш ключ Gemini API в переменную `GEMINI_API_KEY`.
4. **Соберите проект:**
   ```bash
   npm run build
   ```
5. **Загрузите в браузер:**
   - Откройте Chrome или Edge.
   - Перейдите по адресу `chrome://extensions/`.
   - Включите **Режим разработчика** (Developer mode).
   - Нажмите **Загрузить распакованное расширение** (Load unpacked) и выберите папку `dist` в директории проекта.

---

## 👤 Author
**zomurb**
- GitHub: [@zomurb](https://github.com/zomurb)
- Telegram: [@zomurb](https://t.me/zomurb)

## 📄 License
This project is licensed under the ISC License.
