import React, { useState } from 'react';
import './App.css';

const kategoriler = {
  anime: {
    isim: 'Anime',
    emoji: '⚔️',
    liste: [
      { id: 1, isim: 'Naruto', detay: 'Shonen', resim: '/resim/unnamed.png' },
      { id: 2, isim: 'One Piece', detay: 'Adventure', resim: '/resim/one-peace.jpg' },
      { id: 3, isim: 'Attack on Titan', detay: 'Dark Fantasy', resim: '/resim/titan.jpeg' },
      { id: 4, isim: 'Death Note', detay: 'Thriller', resim: '/resim/death-note.webp' },
      { id: 5, isim: 'Dragon Ball Z', detay: 'Action', resim: '/resim/dragonz.webp' },
      { id: 6, isim: 'Demon Slayer', detay: 'Dark Fantasy', resim: '/resim/demonslayer.jpg' },
      { id: 7, isim: 'My Hero Academia', detay: 'Superhero', resim: '/resim/myhero.jpeg' },
      { id: 8, isim: 'Fullmetal Alchemist', detay: 'Adventure', resim: '/resim/fullmetal.jpg' },
      { id: 9, isim: 'Sword Art Online', detay: 'Isekai', resim: '/resim/sword.jpg' },
      { id: 10, isim: 'Tokyo Ghoul', detay: 'Horror', resim: '/resim/tokyo.jpg' },
      { id: 11, isim: 'One Punch Man', detay: 'Comedy', resim: '/resim/onepunch.png' },
      { id: 12, isim: 'Hunter x Hunter', detay: 'Adventure', resim: '/resim/hunter.jpg' },
      { id: 13, isim: 'Black Clover', detay: 'Magic', resim: '/resim/black.webp' },
      { id: 14, isim: 'Jujutsu Kaisen', detay: 'Dark Fantasy', resim: '/resim/jujutsu.jpg' },
      { id: 15, isim: 'Steins;Gate', detay: 'Sci-Fi', resim: '/resim/saintsgate.jpg' },
      { id: 16, isim: 'Your Name', detay: 'Romance', resim: '/resim/yourname.jpg' },
      { id: 17, isim: 'Code Geass', detay: 'Mecha', resim: '/resim/code.jpg' },
      { id: 18, isim: 'Neon Genesis Evangelion', detay: 'Mecha', resim: '/resim/neon.jpg' },
      { id: 19, isim: 'Spirited Away', detay: 'Fantasy', resim: '/resim/spırıted.jpg' },
      { id: 20, isim: 'Fairy Tail', detay: 'Magic', resim: '/resim/fairytaıl.jpg' },
      { id: 21, isim: 'Chainsaw Man', detay: 'Horror', resim: '/resim/chainsaw.webp' },
      { id: 22, isim: 'Weathering With You', detay: 'Romance', resim: '/resim/weathering.jpg' },
      { id: 23, isim: 'Demon Slayer Movie', detay: 'Action', resim: '/resim/demon.jpg' },
      { id: 24, isim: 'A Silent Voice', detay: 'Drama', resim: '/resim/asilent.jpg' },
      { id: 25, isim: 'Princess Mononoke', detay: 'Fantasy', resim: '/resim/princess.jpg' },
      { id: 26, isim: 'Howl\'s Moving Castle', detay: 'Fantasy', resim: '/resim/howls.avif' },
      { id: 27, isim: 'Akira', detay: 'Sci-Fi', resim: '/resim/akira.jpg' },
      { id: 28, isim: 'Ghost in the Shell', detay: 'Sci-Fi', resim: '/resim/ghost.jpg' },
      { id: 29, isim: 'Grave of the Fireflies', detay: 'Drama', resim: '/resim/grave.webp' },
      { id: 30, isim: 'The Garden of Words', detay: 'Romance', resim: '/resim/thegarden.jpg' },
      { id: 31, isim: 'The Boy and the Heron', detay: 'Fantasy', resim: '/resim/theboy.avif' },
      { id: 32, isim: 'Inuyasha', detay: 'Adventure', resim: '/resim/indir.jpeg' }
    ]
  },
  ulkeler: {
    isim: 'Ülkeler',
    emoji: '🌍',
    liste: [
      { id: 1, isim: 'Türkiye', detay: 'Asya/Avrupa', resim: 'https://flagcdn.com/w320/tr.png' },
      { id: 2, isim: 'Amerika', detay: 'Kuzey Amerika', resim: 'https://flagcdn.com/w320/us.png' },
      { id: 3, isim: 'Japonya', detay: 'Asya', resim: 'https://flagcdn.com/w320/jp.png' },
      { id: 4, isim: 'Almanya', detay: 'Avrupa', resim: 'https://flagcdn.com/w320/de.png' },
      { id: 5, isim: 'İngiltere', detay: 'Avrupa', resim: 'https://flagcdn.com/w320/gb.png' },
      { id: 6, isim: 'Fransa', detay: 'Avrupa', resim: 'https://flagcdn.com/w320/fr.png' },
      { id: 7, isim: 'İtalya', detay: 'Avrupa', resim: 'https://flagcdn.com/w320/it.png' },
      { id: 8, isim: 'İspanya', detay: 'Avrupa', resim: 'https://flagcdn.com/w320/es.png' },
      { id: 9, isim: 'Brezilya', detay: 'Güney Amerika', resim: 'https://flagcdn.com/w320/br.png' },
      { id: 10, isim: 'Kanada', detay: 'Kuzey Amerika', resim: 'https://flagcdn.com/w320/ca.png' },
      { id: 11, isim: 'Avustralya', detay: 'Okyanusya', resim: 'https://flagcdn.com/w320/au.png' },
      { id: 12, isim: 'Rusya', detay: 'Asya/Avrupa', resim: 'https://flagcdn.com/w320/ru.png' },
      { id: 13, isim: 'Çin', detay: 'Asya', resim: 'https://flagcdn.com/w320/cn.png' },
      { id: 14, isim: 'Güney Kore', detay: 'Asya', resim: 'https://flagcdn.com/w320/kr.png' },
      { id: 15, isim: 'Meksika', detay: 'Kuzey Amerika', resim: 'https://flagcdn.com/w320/mx.png' },
      { id: 16, isim: 'Arjantin', detay: 'Güney Amerika', resim: 'https://flagcdn.com/w320/ar.png' },
      { id: 17, isim: 'Hollanda', detay: 'Avrupa', resim: 'https://flagcdn.com/w320/nl.png' },
      { id: 18, isim: 'İsveç', detay: 'Avrupa', resim: 'https://flagcdn.com/w320/se.png' },
      { id: 19, isim: 'Norveç', detay: 'Avrupa', resim: 'https://flagcdn.com/w320/no.png' },
      { id: 20, isim: 'Yunanistan', detay: 'Avrupa', resim: 'https://flagcdn.com/w320/gr.png' },
      { id: 21, isim: 'Portekiz', detay: 'Avrupa', resim: 'https://flagcdn.com/w320/pt.png' },
      { id: 22, isim: 'Belçika', detay: 'Avrupa', resim: 'https://flagcdn.com/w320/be.png' },
      { id: 23, isim: 'İsviçre', detay: 'Avrupa', resim: 'https://flagcdn.com/w320/ch.png' },
      { id: 24, isim: 'Avusturya', detay: 'Avrupa', resim: 'https://flagcdn.com/w320/at.png' },
      { id: 25, isim: 'Polonya', detay: 'Avrupa', resim: 'https://flagcdn.com/w320/pl.png' },
      { id: 26, isim: 'Tayland', detay: 'Asya', resim: 'https://flagcdn.com/w320/th.png' },
      { id: 27, isim: 'Mısır', detay: 'Afrika', resim: 'https://flagcdn.com/w320/eg.png' },
      { id: 28, isim: 'Güney Afrika', detay: 'Afrika', resim: 'https://flagcdn.com/w320/za.png' },
      { id: 29, isim: 'Yeni Zelanda', detay: 'Okyanusya', resim: 'https://flagcdn.com/w320/nz.png' },
      { id: 30, isim: 'İrlanda', detay: 'Avrupa', resim: 'https://flagcdn.com/w320/ie.png' },
      { id: 31, isim: 'Danimarka', detay: 'Avrupa', resim: 'https://flagcdn.com/w320/dk.png' },
      { id: 32, isim: 'Finlandiya', detay: 'Avrupa', resim: 'https://flagcdn.com/w320/fi.png' }
    ]
  }
};

function App() {
  const [oyun, setOyun] = useState('basla'); // basla, kategori, boyut, oyna, sonuc
  const [secilenKategori, setSecilenKategori] = useState(null);
  const [secilenBoyut, setSecilenBoyut] = useState(null);
  const [tumOgeler, setTumOgeler] = useState([]); // Tüm tur için olan öğeler
  const [kazananlar, setKazananlar] = useState([]); // Bir turdan kazananlar
  const [suankiEsleme, setSuankiEsleme] = useState(null);
  const [suankiEslemeIndex, setSuankiEslemeIndex] = useState(0);
  const [kazanan, setKazanan] = useState(null);
  const [macNumarasi, setMacNumarasi] = useState(1);
  const [toplamMac, setToplamMac] = useState(0);
  const [turNumarasi, setTurNumarasi] = useState(1);

  const kategoriSec = (kategoriKey) => {
    setSecilenKategori(kategoriKey);
    setOyun('boyut');
  };

  const boyutSec = (boyut) => {
    setSecilenBoyut(boyut);
    oyunuBaslat(boyut);
  };

  const oyunuBaslat = (boyut) => {
    // Seçilen kategoriden istenen sayıda öğe al ve karıştır
    const kategoriListe = [...kategoriler[secilenKategori].liste];
    const secilenOgeler = kategoriListe.sort(() => Math.random() - 0.5).slice(0, boyut);
    
    setTumOgeler(secilenOgeler);
    setKazananlar([]);
    setMacNumarasi(1);
    setToplamMac(boyut - 1); // 16 kişilik turnuvada 15 maç, 32'de 31 maç
    setTurNumarasi(1);
    setOyun('oyna');
    
    // İlk eşleşmeyi ayarla
    setSuankiEsleme({
      oge1: secilenOgeler[0],
      oge2: secilenOgeler[1]
    });
    setSuankiEslemeIndex(0);
  };

  const ogeSec = (secilenOge) => {
    // Kazananı listeye ekle
    const yeniKazananlar = [...kazananlar, secilenOge];
    setKazananlar(yeniKazananlar);
    
    const yeniMacNo = macNumarasi + 1;
    setMacNumarasi(yeniMacNo);
    
    const yeniIndex = suankiEslemeIndex + 2;
    
    // Bu turda daha eşleşme var mı?
    if (yeniIndex < tumOgeler.length) {
      // Bir sonraki eşleşmeyi göster
      setSuankiEsleme({
        oge1: tumOgeler[yeniIndex],
        oge2: tumOgeler[yeniIndex + 1]
      });
      setSuankiEslemeIndex(yeniIndex);
    } else {
      // Bu tur bitti, yeni tura geç
      if (yeniKazananlar.length === 1) {
        // Turnuva bitti!
        setKazanan(yeniKazananlar[0]);
        setOyun('sonuc');
      } else {
        // Yeni tur başlat
        setTumOgeler(yeniKazananlar);
        setKazananlar([]);
        setSuankiEsleme({
          oge1: yeniKazananlar[0],
          oge2: yeniKazananlar[1]
        });
        setSuankiEslemeIndex(0);
        setTurNumarasi(turNumarasi + 1);
      }
    }
  };

  const yenidenBasla = () => {
    setOyun('basla');
    setSecilenKategori(null);
    setSecilenBoyut(null);
    setTumOgeler([]);
    setKazananlar([]);
    setSuankiEsleme(null);
    setSuankiEslemeIndex(0);
    setKazanan(null);
    setMacNumarasi(1);
    setToplamMac(0);
    setTurNumarasi(1);
  };

  // Şu anki turda kaç kişi kaldığını hesapla
  const kalanKisi = tumOgeler.length - (suankiEslemeIndex);
  const turunKalanMaci = Math.floor((tumOgeler.length - suankiEslemeIndex) / 2);

  return (
    <div className="App">
      <div className="container">
        {oyun !== 'basla' && <h1 className="baslik">🎮 İsimsiz Oyun 🎮</h1>}
        
        {oyun === 'basla' && (
          <div className="basla-ekrani">
            <div className="hosgeldin-container">
              <h2 className="hosgeldin-baslik">Doktor Hanım</h2>
              <h3 className="hosgeldin-altbaslik">Oyna'ya Basın</h3>
              <div className="play-button-container">
                <div className="arrow arrow-left">→</div>
                <button className="play-button" onClick={() => setOyun('kategori')}>
                  <div className="play-icon">▶</div>
                  <span className="play-text">PLAY</span>
                </button>
                <div className="arrow arrow-right">←</div>
              </div>
            </div>
          </div>
        )}
        
        {oyun === 'kategori' && (
          <div className="kategori-ekrani-yeni">
            <h2 className="kategori-baslik-yeni">Kategori Seçin</h2>
            <div className="kategori-grid-yeni">
              {Object.keys(kategoriler).map(key => (
                <div 
                  key={key}
                  className="kategori-kart-yeni" 
                  onClick={() => kategoriSec(key)}
                >
                  <div className="kategori-icon">{kategoriler[key].emoji}</div>
                  <h3 className="kategori-isim-text">{kategoriler[key].isim}</h3>
                  <p className="kategori-adet-text">{kategoriler[key].liste.length} Seçenek</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {oyun === 'boyut' && (
          <div className="boyut-ekrani-yeni">
            <h2 className="boyut-baslik">
              {kategoriler[secilenKategori].emoji} {kategoriler[secilenKategori].isim}
            </h2>
            <p className="boyut-soru">Turnuva Boyutunu Seçin</p>
            <div className="boyut-secenekler">
              <div className="boyut-kart-yeni" onClick={() => boyutSec(16)}>
                <div className="boyut-number">16</div>
                <div className="boyut-info">Anime</div>
                <div className="boyut-mac">15 Maç</div>
              </div>
              <div className="boyut-kart-yeni" onClick={() => boyutSec(32)}>
                <div className="boyut-number">32</div>
                <div className="boyut-info">Anime</div>
                <div className="boyut-mac">31 Maç</div>
              </div>
            </div>
          </div>
        )}

        {oyun === 'oyna' && suankiEsleme && (
          <div className="oyun-ekrani-yeni">
            <div className="oyun-header">
              <div className="kategori-info">
                <span className="kategori-emoji-buyuk">{kategoriler[secilenKategori].emoji}</span>
                <span className="kategori-isim">{kategoriler[secilenKategori].isim}</span>
              </div>
              <div className="kalan-info">
                <span className="kalan-sayi">{tumOgeler.length}</span>
                <span className="kalan-text">Kalan</span>
              </div>
            </div>
            
            <div className="duel-container">
              <div className="anime-kart" onClick={() => ogeSec(suankiEsleme.oge1)}>
                {suankiEsleme.oge1.resim && suankiEsleme.oge1.resim.startsWith('/resim') ? (
                  <img src={suankiEsleme.oge1.resim} alt={suankiEsleme.oge1.isim} className="anime-resim" />
                ) : suankiEsleme.oge1.resim && suankiEsleme.oge1.resim.startsWith('http') ? (
                  <img src={suankiEsleme.oge1.resim} alt={suankiEsleme.oge1.isim} className="ulke-resim" />
                ) : (
                  <div className="anime-emoji">{suankiEsleme.oge1.resim}</div>
                )}
                <h3 className="anime-isim">{suankiEsleme.oge1.isim}</h3>
                <p className="anime-tur">{suankiEsleme.oge1.detay}</p>
              </div>

              <div className="vs-animasyon">
                <div className="vs-circle">
                  <span className="vs-text">VS</span>
                </div>
                <div className="vs-lightning left"></div>
                <div className="vs-lightning right"></div>
              </div>

              <div className="anime-kart" onClick={() => ogeSec(suankiEsleme.oge2)}>
                {suankiEsleme.oge2.resim && suankiEsleme.oge2.resim.startsWith('/resim') ? (
                  <img src={suankiEsleme.oge2.resim} alt={suankiEsleme.oge2.isim} className="anime-resim" />
                ) : suankiEsleme.oge2.resim && suankiEsleme.oge2.resim.startsWith('http') ? (
                  <img src={suankiEsleme.oge2.resim} alt={suankiEsleme.oge2.isim} className="ulke-resim" />
                ) : (
                  <div className="anime-emoji">{suankiEsleme.oge2.resim}</div>
                )}
                <h3 className="anime-isim">{suankiEsleme.oge2.isim}</h3>
                <p className="anime-tur">{suankiEsleme.oge2.detay}</p>
              </div>
            </div>
          </div>
        )}

        {oyun === 'sonuc' && kazanan && (
          <div className="sonuc-ekrani">
            <h2 className="tebrikler">🎉 Tebrikler! 🎉</h2>
            <p className="kazanan-text">
              <span className="kategori-badge">
                {kategoriler[secilenKategori].emoji} {kategoriler[secilenKategori].isim}
              </span>
            </p>
            <p className="kazanan-text">Kazanan:</p>
            
            <div className="kazanan-kart">
              {kazanan.video ? (
                <div className="video-container-buyuk">
                  <iframe
                    src={kazanan.video}
                    title={kazanan.isim}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              ) : kazanan.resim && kazanan.resim.startsWith('/resim') ? (
                <img src={kazanan.resim} alt={kazanan.isim} className="kazanan-anime-resim" />
              ) : kazanan.resim && kazanan.resim.startsWith('http') ? (
                <img src={kazanan.resim} alt={kazanan.isim} className="kazanan-ulke-resim" />
              ) : (
                <div className="oge-emoji-buyuk">{kazanan.resim}</div>
              )}
              <h3>{kazanan.isim}</h3>
              <p className="oge-detay">{kazanan.detay}</p>
            </div>

            <button className="yeniden-btn" onClick={yenidenBasla}>
              Yeniden Oyna
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
