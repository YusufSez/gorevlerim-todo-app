# Görevlerim — ReactJS Todo App

Web Geliştirme / JavaScript eğitim yönergesine uygun CRUD todo uygulaması.

## Yönerge karşılama

| İstek | Durum |
| --- | --- |
| Modern JS kütüphanesi | ReactJS + Vite (JavaScript) |
| Components / Pages / Interfaces klasörleri | `src/Components`, `src/Pages`, `src/Interfaces` |
| CSS kütüphanesi | Tailwind CSS |
| Ekle / Listele / Güncelle / Sil | Tamam |
| LocalStorage | Tamam |
| Ekran görüntüsü | `docs/screenshot.png`, `docs/screenshot-liste.png` |
| GitHub public | https://github.com/YusufSez/gorevlerim-todo-app |
| Netlify veya muadili | Vercel + Netlify |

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
│   ├── screenshot.png
│   └── screenshot-liste.png
├── public/
├── src/
│   ├── Components/
│   │   ├── Header.jsx
│   │   ├── TodoForm.jsx
│   │   ├── TodoItem.jsx
│   │   └── TodoList.jsx
│   ├── Pages/
│   │   ├── HomePage.jsx
│   │   └── AboutPage.jsx
│   ├── Interfaces/
│   │   └── Todo.js
│   ├── hooks/
│   │   └── useTodos.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── netlify.toml
└── package.json
```

## CRUD işlemleri

- **Ekle:** Ana sayfadaki form ile yeni görev eklenir.
- **Listele:** Görevler filtrelerle listelenir (Tümü / Aktif / Tamamlanan).
- **Güncelle:** Düzenle butonu ile form doldurulur ve kaydedilir.
- **Sil:** Sil butonu ile görev silinir.

Veriler `localStorage` anahtarı `gorevlerim-todos` altında tutulur.

## Teslim formu için hazır bilgiler

- **Proje adı:** Görevlerim
- **Teknolojiler:** ReactJS, JavaScript, Vite, Tailwind CSS, LocalStorage
- **GitHub linki:** https://github.com/YusufSez/gorevlerim-todo-app
- **Canlı link (Vercel — Netlify muadili):** https://todo-app-swart-omega-15.vercel.app
- **Netlify (yedek):** https://gorevlerim-todo-app.netlify.app _(hesapta Team Protection açıksa giriş ister)_
- **Ekran görüntüsü:** `docs/screenshot.png`, `docs/screenshot-liste.png`

## Eğitmen iletişimi

Sorular için: softwareonuryalcin@gmail.com
