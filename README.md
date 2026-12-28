# HaritaOfis CAD

Harita ve kadastro büroları için Windows masaüstü CAD programı. Ölçü noktalarından çizime, parsel ve imar işlemlerinden arazi modeline, nokta bulutundan kazı ve şev tasarımına, yol projesine kadar günlük işleri tek projede toplar.

![HaritaOfis CAD ana penceresi: InfraX yol projesi, eş yükselti eğrileri üzerinde şevli kotlu plan](ekran/genel.png)

## Son sürümü indir

**[HaritaOfis-CAD-setup.exe](https://github.com/tanmert/HaritaOfisCAD/releases/latest/download/HaritaOfis-CAD-setup.exe)**: her zaman en son sürüm. Tanıtım ve indirme sayfası: <https://cad.haritaofis.com/>

Bu sürümde neler var: [sürüm notları](https://github.com/tanmert/HaritaOfisCAD/releases/latest). Bu depoda yalnız son sürüm bulunur.

## Neler yapar

- **Çizim:** Programda nokta, doğru, çoklu doğru, yay, daire, yazı ve sembol çizilebilir. Katman yöneticisi, nesne yakalama ve komut paleti (Ctrl+K) çizimi kolaylaştırır.
- **Veri alışverişi:**
  - Açılan dosyalar: NCZ, DXF, DWG, DGN (MicroStation V8) ve GeoCAD; başka bir proje açık projeye eklenir.
  - İçe aktarılan noktalar: TXT, CSV, NCN ve Excel.
  - Kaydetme: NCZ, DXF, DGN ve GeoCAD.
  - Dışa aktarma: KML/KMZ, GeoJSON, Shapefile, GeoPackage ve LandXML; WFS servisinden veri alınır.
- **İmar:**
  - Parsel üretme.
  - İfraz (sırayla ifraz dahil), tevhit, terk (yola ve umumi hizmet alanlarına), ihdas, cins değişikliği ve yapılı hale getirme.
  - Alan dengeleme çizelgesi; tapu verisi Excel, CSV ya da XML'den toplu alınır.
  -  3194 Sy. kanunun 18. madde uygulaması.
  - Belge ve raporlar: arkalı-önlü tescil beyannamesi, ölçü krokisi, durum haritası, Ek-11 ve Ek-18 şablonları, imar barışı zemin tespit tutanağı, 18. madde dağıtım cetvelleri ve kontrol raporları.
- **Parsel denetimi:** Parsel tablosunda yanılma sınırı denetimi yapılır.
- **Arazi modeli:**
  - Üçgen ağı ve eş yükselti eğrileri.
  - Kot yazıları.
  - Hacim hesabı ve enkesit; özet, kotlu plan, enkesit paftaları ve kübaj cetvelli PDF hacim raporu.
  - 3B görünüm.
- **Nokta bulutu, DEM ve ortofoto:**
  - LAS/LAZ nokta bulutu ve GeoTIFF yükseklik verisi (DEM) açılır, 3B'de gösterilir; ortofoto yüzeye giydirilir.
  - ECW, JPEG2000 ve MrSID altlıklar bilgisayardaki QGIS'in GDAL'ıyla GeoTIFF'e çevrilip eklenir.
  - Sınıflanmamış buluttan zemin süzülür; buluttan ya da DEM'den otomatik plankote, üçgen ağı ve eş yükselti üretilir.
  - Noktalara ve çizgilere yüzeyden kot verilir; kontrol noktalarıyla kot doğruluğu raporlanır (RMSE).
  - 3B'de ve kesitte kotlu nokta, çizgi ve kırık hat çizilir; bordür, şev üstü gibi kenarlar yarı otomatik izlenir.
- **SlopeX (kazı ve şev tasarımı):**
  - Parselde bina temeli, saha kazısı, platform ve istinat temeli tek kazı tasarımında birleşir.
  - Kademeli şev ve palye, dolgu şevi, eğimli taban ve iksa / istinat duvarı tanımlanır; şev şeması canlı görünür.
  - Kazı kesit editörü, haritada önizleme, kazı planı ve şev kazık noktaları.
  - Mimari projeden kazı modeli; parsel sınırını aşan şevler kenar kenar listelenir; kenar alt duvarı.
  - Kazı-dolgu hacmi, kotlar arası hacim (ör. kaya kotunun altı ayrı), raporlar ve 3B görünüm.
- **InfraX (yol projesi):**
  - Karayolu Tasarım El Kitabı 2022 kriterleri: yol sınıfı, arazi ve tasarım hızına göre parametreler; her değer kaynağıyla gösterilir.
  - Some tabanlı yatay tasarım (yarıçap ve klotoid), düşey tasarım (parabolik kurp, K değeri), dever ve genişletme; ölçüt denetimi anlık çalışır.
  - Bileşenli enkesit şablonları, kesit gezgini, verev kesit; KGM ve DSİ yöntemleriyle kübaj, Brückner ve taşıma, hakediş ve metraj, kırmızı kot önerisi.
  - Aplikasyon cetvelleri (Excel, PDF), enkesit ve boykesit paftaları, yol yüzeyi, şevli kotlu plan, LandXML alışverişi ve ölçüm cihazına aktarım.
  - Duvarlar, kutu menfez, hendek ve otokorkuluk denetimi, eşdüzey kavşak, koridor analizi, güzergah sürümleri.
- **3B Yapı (deneysel):** TKGM 3B sayısal yapı modelini (M-YapıID.gml) mimari kat planlarından üretir, açar, ön doğrulamadan geçirir ve Yapı Özet Formu çıkarır. [Örnek binayı tarayıcıda 3B gezin](https://cad.haritaofis.com/3b-yapi/).
- **Ölçek ve semboloji:** Çizim ölçeği projeye aittir; ölçek değişince yazı, sembol ve taramalar uyarlanır, başka ölçekte alınan çıktıda da kâğıtta doğru boyda çıkar. Çizgi tipleri ölçeğe uyar. Maden haritaları için 145 işaretli MAPEG kütüphanesi ve renkli semboller.
- **Hesap:**
  - COGO hesapları.
  - Koordinat dönüşümleri (TUREF ve ED50 TM dilimleri).
  - Projeksiyon tanımı.

## Ekran görüntüleri

**InfraX yatay tasarım:** Some tablosunda yarıçap ve klotoid boyu girilir; teğet boyu, dever ve genişletme hesaplanır, eksen çizime yazılır.

![InfraX yatay tasarım](ekran/infrax-yatay.png)

**InfraX düşey tasarım:** Arazi boykesiti üzerinde kırmızı çizgi; kurp boyu kriterden gelir, en büyük yarma ve dolgu gösterilir.

![InfraX düşey tasarım](ekran/infrax-dusey.png)

**Kesit gezgini:** Kurptaki kesitte dever ve genişletme, şevler, kazı ve dolgu alanları.

![InfraX kesit gezgini](ekran/infrax-kesit.png)

**Koridor analizi:** Azami eğimi aşmayan aday eksenler ve karşılaştırma tablosu; seçilen aday güzergah olur.

![InfraX koridor analizi](ekran/infrax-koridor.png)

**İmar:** Parseller, parsel tablosu ve yanılma sınırı denetimi.

![İmar sekmesi ve parsel tablosu](ekran/imar.png)

**Arazi modeli:** Ölçü noktalarından üçgen ağı ve kota göre renklenen eş yükselti eğrileri.

![Arazi modeli ve eş yükselti eğrileri](ekran/arazi-modeli.png)

**3B görünüm:** Arazi yüzeyi, kot lejantı ve alan bilgisi.

![Arazi modelinin 3B görünümü](ekran/3b-gorunum.png)

**SlopeX:** Bina temeli kazısı, şevli kazı planı ve canlı şev şeması.

![SlopeX kazı tasarımı](ekran/slopex.png)

**Nokta editörü:** Noktalar tablo halinde düzenlenir, aranır ve süzülür.

![Nokta editörü](ekran/nokta-editoru.png)

> Ekran görüntüleri örnek (gerçek olmayan) verilerle alınmıştır.

## Kurulum

- Windows 10 ya da 11 (64 bit) gerekir.
- Kurulum dosyası dijital olarak imzalı değildir. Windows SmartScreen uyarı verirse "Ek bilgi" ▸ "Yine de çalıştır" ile devam edin.
- İlk açılışta kayıt istenir: ad ve e-postanızı yazar, e-postanıza gelen 6 haneli kodu girersiniz. Kayıt bir kez yapılır ve internet bağlantısı ister; kayıt olmadan program 14 gün açılır.
- Bir e-postayla en çok 3 bilgisayar kaydolabilir. Kayıtta yalnız ad, e-posta ve isteğe bağlı büro adı tutulur; çizim, proje ya da koordinat gönderilmez.
- Kayıtlı bilgisayarda program yeni sürümü kendisi bulur ve güncellenir. Yeni sürüm ilk açıldığında "Yenilikler" penceresi o sürümde nelerin değiştiğini kısaca gösterir.

Program hesap ve çizimde yardımcıdır. Tescile konu belgeler yetkili mühendisin kontrolüyle hazırlanır. InfraX'in kriter seti taranmış el kitabından sayısallaştırılmıştır; yol projesi çıktıları taslaktır ve sorumlu mühendis kontrolü gerektirir.

Bu depoda yalnız son sürümün kurulum dosyası bulunur, kaynak kod yoktur.

## Lisans ve koşullar

Tüm hakları saklıdır. Program ücretsiz kullanıma sunulur; kopyalanması, değiştirilerek dağıtılması ve tersine mühendislikle çözülmesi yasaktır. HaritaOfis CAD olduğu gibi, hiçbir garanti verilmeden sunulur; kullanımından doğabilecek zararlardan geliştirici sorumlu tutulamaz. Tam metin ve programdaki üçüncü taraf bileşenler: <https://cad.haritaofis.com/kosullar/>

Netcad ve GeoCAD ilgili sahiplerinin markalarıdır. HaritaOfis CAD bu firmalarla bağlantılı değildir; adlar yalnız dosya uyumluluğunu belirtmek için kullanılır.

**Geliştirici:** BM TAN MÜHENDİSLİK İNŞ. TUR. VE TİC. LTD. ŞTİ. · Bitez / Bodrum / Muğla · info@bmtanmuhendislik.com · 0252 313 3023
