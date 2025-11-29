# Film Seçim Oyunu 🎬

React ile yapılmış interaktif film seçim uygulaması. 10 film arasından ikişerli karşılaştırmalar yaparak en beğendiğiniz filmi bulun!

## Özellikler

- 10 farklı film arasından seçim yapma
- İkişerli karşılaştırma sistemi (turnuva tarzı)
- Modern ve responsive tasarım
- Animasyonlu geçişler
- Rastgele eşleştirmeler

## Kurulum

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Uygulamayı başlatın:
```bash
npm start
```

3. Tarayıcınızda `http://localhost:3000` adresini açın

## Nasıl Kullanılır

1. "Oyunu Başlat" butonuna tıklayın
2. Her turda karşınıza çıkan iki filmden birini seçin
3. Tüm turlar bittiğinde kazanan film görüntülenecek
4. "Yeniden Oyna" ile yeni bir oyun başlatabilirsiniz

## Özelleştirme

Film listesini `src/App.js` dosyasındaki `filmler` dizisini düzenleyerek değiştirebilirsiniz:

```javascript
const filmler = [
  { id: 1, isim: 'Film Adı', yil: 2024, resim: '🎬' },
  // Daha fazla film ekleyin...
];
```

## Teknolojiler

- React 18
- CSS3 (Animations & Gradients)
- JavaScript ES6+
