const ADRES = "./ilanlar.json";
const $ = (secici) => document.querySelector(secici);

let ilanlar = [];

function durum(durumAdi, ileti) {
  const el = $("#durum");
  if (!el) return;
  el.dataset.durum = durumAdi;
  el.textContent = ileti;
}

function kart(ilan) {
  const li = document.createElement("li");
  li.className = "ilan-karti";

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.className = "ilan-meta";
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.className = "ilan-meta";
  bilgi.textContent = `${ilan.alan} · ${ilan.tur}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.ozet;

  li.append(baslik, firma, bilgi, aciklama);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);
    if (!yanit.ok) {
      throw new Error(`HTTP ${yanit.status}`);
    }
    ilanlar = await yanit.json();
    ciz(ilanlar);
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();