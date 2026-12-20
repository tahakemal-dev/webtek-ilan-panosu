# Staj ve İş İlanı Panosu

- **Geliştirici:** Taha Kemal Karakurt
- **GitHub Pages:** https://tahakemal-dev.github.io/webtek-ilan-panosu/

## Adım Özetleri
- **Adım 0–1:** Depo oluşturuldu, GitHub Pages açıldı ve anlamsal HTML5 iskeleti kuruldu.
- **Adım 2:** HTML5 doğrulama kurallı başvuru formu ve `form.js` ile gönderim/sıfırlama davranışı eklendi.
- **Adım 3–4:** `--ton: 18` HSL renk değişkeni ve duyarlı Grid kart yerleşimi hazırlandı.
- **Adım 5:** `ilanlar.json` içine 9 ve 10 numaralı ilanlar eklendi; `app.js` fetch/hata kontrolü ile kartları üretti.
- **Adım 6:** `#alan` süzgeci ve `#arama` kutusu birlikte çalışacak şekilde bağlandı.
- **Adım 7:** Her karta `.basvur` düğmesi, `#liste-sayisi` sayacı ve `localStorage` (`basvuracaklarim`) kalıcılığı eklendi.
- **Adım 8:** Veri çekme işlemi `veri.js` modülüne taşındı ve `app.js` `<script type="module">` olarak bağlandı.

## Yapay Zekâ Kullanımı
Komutların yazımı, hata ayıklama ve adım kontrollerinde yapay zekâ desteği alındı; tüm çıktılar tarayıcıda ve PowerShell'de test edilip doğrulandı.