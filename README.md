# Görevlerim — React Todo App

Web Geliştirme / JavaScript eğitim yönergesine uygun CRUD todo uygulaması.

## Yönerge karşılama

| İstek | Durum |
| --- | --- |
| Modern JS kütüphanesi | React + Vite + TypeScript |
| Components / Pages / Interfaces klasörleri | `src/Components`, `src/Pages`, `src/Interfaces` |
| CSS kütüphanesi | Tailwind CSS |
| Ekle / Listele / Güncelle / Sil | Tamam |
| LocalStorage | Tamam |
| Ekran görüntüsü | `docs/screenshot.png`, `docs/screenshot-liste.png` |
| GitHub public | Aşağıdaki adımlarla |
| Netlify yayını | `netlify.toml` hazır |

## Ekran görüntüleri

### Ana ekran

![Görevlerim ana ekran](docs/screenshot.png)

### Liste, düzenle ve sil

![Görevlerim liste ekranı](docs/screenshot-liste.png)

## Kurulum

```bash
cd todo-app
npm install
npm run dev
```

Tarayıcıda: [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
npm run preview
```

## Klasör yapısı

```text
todo-app/
├── docs/
│   └── screenshot.png
├── public/
├── src/
│   ├── Components/
│   │   ├── Header.tsx
│   │   ├── TodoForm.tsx
│   │   ├── TodoItem.tsx
│   │   └── TodoList.tsx
│   ├── Pages/
│   │   ├── HomePage.tsx
│   │   └── AboutPage.tsx
│   ├── Interfaces/
│   │   └── Todo.ts
│   ├── hooks/
│   │   └── useTodos.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── netlify.toml
└── package.json
```

## CRUD işlemleri

- **Ekle:** Ana sayfadaki form ile yeni görev eklenir.
- **Listele:** Görevler filtrelerle listelenir (Tümü / Aktif / Tamamlanan).
- **Güncelle:** Düzenle butonu ile form doldurulur ve kaydedilir.
- **Sil:** Sil butonu ile görev silinir.

Veriler `localStorage` anahtarı `gorevlerim-todos` altında tutulur.

## GitHub’a yükleme

```bash
cd todo-app
git init
git add .
git commit -m "feat: React todo app with CRUD and LocalStorage"
```

GitHub’da public repo oluşturup:

```bash
git remote add origin https://github.com/KULLANICI_ADIN/todo-app.git
git branch -M main
git push -u origin main
```

## Netlify ile yayınlama

1. [https://app.netlify.com](https://app.netlify.com) adresine gir.
2. **Add new site → Import an existing project** ile GitHub reposunu bağla.
3. Build ayarları (`netlify.toml` ile otomatik):
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy sonrası site URL’sini teslim formuna yaz.

CLI ile de yayınlanabilir:

```bash
npm run build
npx netlify deploy --prod --dir=dist
```

## Teslim formu için hazır bilgiler

- **Proje adı:** Görevlerim
- **Teknolojiler:** React, TypeScript, Vite, Tailwind CSS, LocalStorage
- **GitHub linki:** https://github.com/YusufSez/gorevlerim-todo-app
- **Canlı link (Vercel — Netlify muadili):** https://todo-app-swart-omega-15.vercel.app
- **Netlify (yedek):** https://gorevlerim-todo-app.netlify.app _(hesapta Team Protection açıksa giriş ister)_
- **Ekran görüntüsü:** `docs/screenshot.png`, `docs/screenshot-liste.png`

## Eğitmen iletişimi

Sorular için: softwareonuryalcin@gmail.com
