# Bilgi Teknolojileri Uzmanı — Dijital CV & Portfolyo

Instagram bio ve kurumsal paylaşım için mobil öncelikli (mobile-first), koyu teknoloji temalı (glassmorphism), animasyonlu ve **Türkçe / İngilizce** destekli kişisel portfolyo & CV web sitesi.

---

## 1. Kendi Bilgilerinizi Nasıl Düzenlersiniz?

Sitedeki tüm kişisel bilgiler tek bir dosyada toplanmıştır: **[`data.js`](./data.js)**.

1. `data.js` dosyasını açın.
2. `profile` bölümünden adınızı, baş harflerinizi, e-posta, telefon/WhatsApp ve konum bilgilerinizi güncelleyin.
3. **Profil fotoğrafı eklemek için:** Fotoğrafınızı bu klasöre `avatar.jpg` adıyla koyun ve `data.js` içinde `avatar: "avatar.jpg"` yazın.
4. **Hazır CV PDF'i eklemek için:** PDF dosyanızı bu klasöre `cv.pdf` olarak koyun ve `cvFile: "cv.pdf"` yazın. (Boş bırakırsanız *"CV İndir / PDF"* butonu sayfayı otomatik olarak temiz bir CV PDF'i şeklinde yazdırmanızı sağlar.)
5. `socials`, `stats`, `skillGroups`, `experience`, `projects`, `certifications` ve `education` alanlarını kendi geçmişinize göre güncelleyin.

> İpucu: Sosyal medya önizleme başlığını da güncellemek için `index.html` içindeki `<title>` ve `<meta property="og:title">` satırlarındaki ismi değiştirebilirsiniz.

---

## 2. Bilgisayarda Önizleme

`index.html` dosyasına doğrudan çift tıklayıp tarayıcıda açabilir ya da terminalde aşağıdaki komutu çalıştırarak yerel sunucuda inceleyebilirsiniz:

```bash
python3 -m http.server 8080
```

Ardından tarayıcıda `http://localhost:8080` adresini açın.

---

## 3. GitHub Pages ile %100 Ücretsiz Yayınlama (Domain + Hosting)

Hiçbir ücret ödemeden, reklamsız ve HTTPS (kilit simgeli güvenli bağlantı) destekli **`https://KULLANICIADINIZ.github.io`** adresini 3 dakikada alabilirsiniz:

### Adım 1: GitHub Hesabı ve Repo Oluşturma
1. [github.com](https://github.com) adresinden ücretsiz hesap açın (varsa giriş yapın).
2. Sağ üstten **`+` → New repository** tıklayın.
3. **Repository name** kısmına tam olarak şu formatta yazın:
   ```
   KULLANICIADINIZ.github.io
   ```
   *(Örnek: GitHub kullanıcı adınız `ahmetyilmaz` ise repo adı `ahmetyilmaz.github.io` olmalı.)*
4. Görünürlüğü **Public** seçin ve **Create repository** butonuna tıklayın.

### Adım 2: Dosyaları Yükleme (Kodsuz Kolay Yol)
1. Açılan sayfada **"uploading an existing file"** linkine tıklayın.
2. Bu klasördeki web dosyalarını (`index.html`, `style.css`, `script.js`, `data.js`, `profil.jpg`, `.nojekyll`) sürükleyip bırakın. *(Not: 7 MB boyutundaki ham `profil.tiff` dosyasını yüklemenize gerek yok; web için optimize edilmiş `profil.jpg` yeterlidir.)*
3. Alt kısımda **Commit changes** butonuna tıklayın.

*(Alternatif — Terminal/Git ile yüklemek isterseniz:)*
```bash
git init
git add .
git commit -m "Dijital CV ve portfolyo ilk yayin"
git branch -M main
git remote add origin https://github.com/KULLANICIADINIZ/KULLANICIADINIZ.github.io.git
git push -u origin main
```

### Adım 3: Yayına Alma
1. Repo sayfasında **Settings → Pages** sekmesine girin.
2. **Source** kısmında `Deploy from a branch`, branch olarak `main` ve klasör olarak `/ (root)` seçip **Save** deyin.
3. 1–2 dakika içinde siteniz **`https://KULLANICIADINIZ.github.io`** adresinde canlıya geçecektir!

### Adım 4: Instagram Bio'ya Ekleme
1. Instagram uygulamasında **Profili Düzenle → Bağlantılar → Harici bağlantı ekle** yolunu izleyin.
2. URL kısmına `https://KULLANICIADINIZ.github.io` yazın, başlık olarak örneğin `Dijital CV & Portfolyo` ekleyin.

---

## Dosya Yapısı

- `index.html` — Sayfa yapısı ve SEO/Open Graph meta etiketleri
- `style.css` — Koyu teknoloji glassmorphism tasarım, mobil uyum ve PDF yazdırma stilleri
- `data.js` — Tüm kişisel bilgiler, deneyimler, yetkinlikler ve TR/EN metinler
- `script.js` — Parçacık ağı animasyonu, yazı makinesi efekti, dil geçişi, proje filtresi ve etkileşimler
- `.nojekyll` — GitHub Pages statik yayını için ayar dosyası
