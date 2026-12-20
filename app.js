const ADRES = "./ilanlar.json";
const DEPO_ANAHTARI = "basvuracaklarim";
const $ = (secici) => document.querySelector(secici);

let ilanlar = [];
let basvuracaklarim = listeyiOku();

function listeyiOku() {
  try {
    const ham = localStorage.getItem(DEPO_ANAHTARI);
    if (!ham) return [];
    const parsed = JSON.parse(ham);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(Number).filter((id) => Number.isFinite(id));
  } catch {
    return [];
  }
}

function listeyiKaydet() {
  localStorage.setItem(DEPO_ANAHTARI, JSON.stringify(basvuracaklarim));
}

function sayaciGuncelle() {
  const el = $("#liste-sayisi");
  if (!el) return;
  el.textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
}

function durum(durumAdi, ileti) {
  const el = $("#durum");
  if (!el) return;
  el.dataset.durum = durumAdi;
  el.textContent = ileti;
}

function kart(ilan) {
  const ilanId = Number(ilan.id);
  const listede = basvuracaklarim.includes(ilanId);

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

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.dataset.id = String(ilanId);
  dugme.textContent = listede ? "Listemden çıkar" : "Listeme ekle";
  dugme.setAttribute("aria-pressed", String(listede));

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
  sayaciGuncelle();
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

function olaylariBagla() {
  $("#alan")?.addEventListener("change", suzVeCiz);
  $("#arama")?.addEventListener("input", suzVeCiz);

  $("#ilanlar")?.addEventListener("click", (olay) => {
    const dugme = olay.target.closest("button.basvur");
    if (!dugme) return;

    const id = Number(dugme.dataset.id);
    if (!Number.isFinite(id)) return;

    if (basvuracaklarim.includes(id)) {
      basvuracaklarim = basvuracaklarim.filter((item) => item !== id);
    } else {
      basvuracaklarim.push(id);
    }

    listeyiKaydet();
    suzVeCiz();
  });
}

async function baslat() {
  olaylariBagla();
  sayaciGuncelle();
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