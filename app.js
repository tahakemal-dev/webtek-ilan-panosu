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

function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

function suzVeCiz() {
  const seciliAlan = $("#alan")?.value ?? "";
  const aranan = ($("#arama")?.value ?? "").trim().toLocaleLowerCase("tr");

  const filtrelenen = ilanlar.filter((ilan) => {
    const alanUygun = !seciliAlan || ilan.alan === seciliAlan;
    const pozisyon = (ilan.pozisyon ?? "").toLocaleLowerCase("tr");
    const firma = (ilan.firma ?? "").toLocaleLowerCase("tr");
    const aramaUygun = !aranan || pozisyon.includes(aranan) || firma.includes(aranan);
    return alanUygun && aramaUygun;
  });

  ciz(filtrelenen);
}

function filtreleriBagla() {
  $("#alan")?.addEventListener("change", suzVeCiz);
  $("#arama")?.addEventListener("input", suzVeCiz);
}

async function baslat() {
  filtreleriBagla();
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);
    if (!yanit.ok) {
      throw new Error(`HTTP ${yanit.status}`);
    }
    ilanlar = await yanit.json();
    suzVeCiz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();