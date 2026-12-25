// Neşeli Zamanlar Kafe - JavaScript dosyası
// Sayfaya yeni bir şey eklemez, var olan formları ve menüyü çalıştırır.

// 1) MENÜ: İLETİŞİM'e gidilince o buton seçili görünsün
const hakkimizdaLink = document.querySelector('.navbar a[href="hakkimizda.html"]');
const iletisimLink = document.querySelector('.navbar a[href="hakkimizda.html#iletisim"]');

function menuyuGuncelle() {
    const iletisimde = window.location.hash === '#iletisim';
    iletisimLink.classList.toggle('active', iletisimde);
    hakkimizdaLink.classList.toggle('active', !iletisimde);
}

window.addEventListener('hashchange', menuyuGuncelle);
menuyuGuncelle();

// Sayfadaki iki formu seç (sırasıyla: istek kutusu ve rezervasyon)
const formlar = document.querySelectorAll('.form-box form');
const istekFormu = formlar[0];
const rezervasyonFormu = formlar[1];

// 2) İSTEK VE DİLEK KUTUSU
istekFormu.addEventListener('submit', function (olay) {
    olay.preventDefault(); // sayfanın yenilenmesini engeller

    const ad = istekFormu.elements['ad'].value.trim();
    const soyad = istekFormu.elements['soyad'].value.trim();
    const mesaj = istekFormu.elements['konu'].value.trim();

    if (ad === '' || soyad === '' || mesaj === '') {
        alert('Lütfen tüm alanları doldurunuz.');
        return;
    }

    alert('Teşekkürler ' + ad + ' ' + soyad + ', mesajınız alındı.');
    istekFormu.reset();
});

// 3) REZERVASYON
// Bugünün tarihini YYYY-AA-GG biçiminde verir
function bugununTarihi() {
    const bugun = new Date();
    const yil = bugun.getFullYear();
    const ay = String(bugun.getMonth() + 1).padStart(2, '0');
    const gun = String(bugun.getDate()).padStart(2, '0');
    return yil + '-' + ay + '-' + gun;
}

// Takvimde geçmiş günler seçilemesin
rezervasyonFormu.elements['rez_tarih'].min = bugununTarihi();

rezervasyonFormu.addEventListener('submit', function (olay) {
    olay.preventDefault();

    const ad = rezervasyonFormu.elements['rez_ad'].value.trim();
    const soyad = rezervasyonFormu.elements['rez_soyad'].value.trim();
    const tarih = rezervasyonFormu.elements['rez_tarih'].value;
    const telefon = rezervasyonFormu.elements['rez_tel'].value.replace(/\s/g, ''); // boşlukları sil

    if (ad === '' || soyad === '' || tarih === '' || telefon === '') {
        alert('Lütfen tüm alanları doldurunuz.');
        return;
    }

    if (tarih < bugununTarihi()) {
        alert('Geçmiş bir tarih için rezervasyon yapılamaz.');
        return;
    }

    // 05 ile başlayan 11 haneli numara
    if (!/^05\d{9}$/.test(telefon)) {
        alert('Telefon numarasını 05XX XXX XX XX şeklinde giriniz.');
        return;
    }

    const parcalar = tarih.split('-'); // [yıl, ay, gün]
    const okunurTarih = parcalar[2] + '.' + parcalar[1] + '.' + parcalar[0];

    alert('Sayın ' + ad + ' ' + soyad + ', ' + okunurTarih + ' tarihli rezervasyon talebiniz alındı.');
    rezervasyonFormu.reset();
});
