export function AboutPage() {
  return (
    <article className="animate-rise space-y-4 rounded-2xl border border-teal-900/10 bg-white p-6 shadow-sm sm:p-8">
      <h1 className="font-display text-3xl font-bold text-slate-900">Proje hakkında</h1>
      <p className="text-slate-600">
        Bu uygulama, Web Geliştirme / JavaScript eğitim yönergesine göre hazırlanmış bir
        frontend projesidir. Amaç modern JS çerçevesi, CSS kütüphanesi ve CRUD işlemlerini
        pratik bir örnek üzerinden pekiştirmektir.
      </p>

      <ul className="list-disc space-y-2 pl-5 text-slate-700">
        <li>
          <strong>Çerçeve:</strong> ReactJS + Vite (JavaScript)
        </li>
        <li>
          <strong>Stil:</strong> Tailwind CSS
        </li>
        <li>
          <strong>Veri:</strong> LocalStorage
        </li>
        <li>
          <strong>İşlemler:</strong> Ekle, Listele, Güncelle, Sil
        </li>
        <li>
          <strong>Klasörler:</strong> Components, Pages, Interfaces
        </li>
      </ul>

      <p className="text-sm text-slate-500">
        Deploy için Netlify (veya muadili) kullanılabilir. Detaylar README dosyasındadır.
      </p>
    </article>
  )
}
