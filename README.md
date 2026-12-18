# Tır Sıra Takip web sitesi

https://tirsiratakip.com GitHub Pages ile `main` dalının kökünden yayınlanır. Sunucu veya canlı çeviri hizmeti gerekmez. Üretilmiş HTML sayfaları depoda bulunur. Yerel üretim ve kontroller için Node.js yeterlidir.

## Metin düzenleme

- Ana sayfanın tam Türkçe ve İngilizce sürümlerini `index.html` ve `en/index.html` içinde düzenleyin. Üretici bunlardaki görünür SSS yanıtlarından JSON-LD oluşturur. SSS sorularını ve yanıtlarını düz metin olarak tutun.
- Diğer 27 dilin kısa tanıtım sayfaları `translations/*.json` içeriğinden üretilir. Doğrudan bu dillerin HTML çıktılarını düzenlemeyin.
- Her dil dizisi sırasıyla kategori, başlık, özet, demo düğmesi, izleme durumu, hareket uyarısı, alarmı durdurma, kullanım başlığı, kurulum, başlatma, yola çıkma uyarısı, Android, iPhone, deneme ve fiyat, gizlilik özeti, video kampanyası, gizlilik bağlantısı ve koşullar bağlantısı olmak üzere 18 metin içerir. Metinler HTML içermemelidir.
- `generate-pages.mjs` tüm sayfaların dil menüsünü, hreflang etiketlerini ve site haritasını yeniler. Kısa sayfalar Türkçe sayfadaki SVG demo sahnesini ve mağaza düğmelerini paylaşır.
- Arapça ve Farsça sağdan sola gösterilir. Hukuki belgeler `privacy.html` ve `terms.html` yalnız Türkçe ve İngilizcedir. Bu belgelerde dil seçimini `lang.js` yönetir.
- `locale.js` yalnız ana dizinde dil seçer. Belirli bir dilin adresini ziyaret eden kullanıcı kendi seçtiği sayfada kalır. Dil menüsü sorgu parametrelerini ve URL parçasını korur. Kampanya sayfasına kaynak kodu olarak yalnızca standart UTM alanları iletilir. Analiz servisi kurulmaz.

## Üretim ve kontrol

```sh
node generate-pages.mjs
node test-pages.mjs
```

İkinci komut dosya yazmadan sayfaların güncelliğini ve bağlantılarını doğrular. Dil seçimi ve demo etkileşimlerini taklit edilmiş DOM ile sınar. Yayından önce dar ekranlarda, sağdan sola dillerde ve gerçek cihazda görüntü ve ses kontrolü yapın.
