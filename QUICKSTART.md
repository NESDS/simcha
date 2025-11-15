# ⚡ Быстрый старт - Публикация игры за 5 минут

## 🎯 Самый простой способ (GitHub Pages)

### 1️⃣ Создайте аккаунт на GitHub
👉 [github.com](https://github.com) → **Sign up**

### 2️⃣ Создайте новый репозиторий
1. Нажмите **New** (зелёная кнопка)
2. **Repository name**: `angry-kettle-game`
3. Выберите **Public**
4. Нажмите **Create repository**

### 3️⃣ Загрузите файлы
1. Нажмите **Add file** → **Upload files**
2. Перетащите эти файлы и папки:
   ```
   ✅ index.html
   ✅ game.js
   ✅ style.css
   ✅ README.md
   ✅ .gitignore
   ✅ DEPLOYMENT.md
   ✅ assets/ (всю папку)
   ```
3. Нажмите **Commit changes**

### 4️⃣ Включите GitHub Pages
1. **Settings** → **Pages** (в левом меню)
2. **Source**: выберите `main` → `/ (root)`
3. Нажмите **Save**
4. ⏰ Подождите 2-5 минут

### 5️⃣ Получите ссылку! 🎉
```
https://ВАШ_НИК.github.io/angry-kettle-game/
```

---

## 🔗 Встроить на сайт Т-Банка

### Вариант 1: Iframe (игра внутри страницы)
```html
<iframe 
    src="https://ВАШ_НИК.github.io/angry-kettle-game/" 
    style="width: 100%; height: 85vh; border: none;"
    allowfullscreen
></iframe>
```

### Вариант 2: Кнопка
```html
<a href="https://ВАШ_НИК.github.io/angry-kettle-game/" 
   target="_blank" 
   style="display: inline-block; padding: 15px 40px; background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; text-decoration: none; border-radius: 50px; font-weight: bold;">
    🫖 Играть
</a>
```

---

## 📚 Подробная инструкция
Смотрите полную документацию в файле **[DEPLOYMENT.md](DEPLOYMENT.md)**

---

## ❓ Проблемы?
1. Убедитесь, что репозиторий **Public**
2. Проверьте, что загружена папка `assets/`
3. Подождите 5-10 минут после включения Pages
4. Откройте консоль браузера (F12) для проверки ошибок

**Готово!** 🚀

