import { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  Heart,
  Sparkles,
  Volume2,
  VolumeX,
  Gift,
  Camera,
  Flame,
  Check,
  Stars,
  MapPin,
} from 'lucide-react';

// ==========================================
// UBAH NAMA & PESAN SPESIAL DI SINI
// ==========================================
const CONFIG = {
  recipientName: 'Amelia Tri Hapsari',
  ageTitle: 'Happy Birthday Ke 20!',
  subtitle: 'Untuk seseorang yang telah berperan besar dihidupku walaupun dia gatau seberapa besar peran itu.',
  letterParagraphs: [
    'Selamat ulang tahun ya! Di hari di mana rotasi bumi berputar mengelilingi matahari secara utuh, aku cuma mau bilang terima kasih sudah bertahan dan aku tidak tahu kondisimu sekarang, semoga kamu tetap utuh.',
    'Aku selalu suka ngeliat caramu berekspresi, ceria apa adanya, dan tetap hangat di setiap situasi, walaupun udah lama aku ga ngobrol sama kamu. Semoga di usia yang baru ini, semua impian yang sedang kamu perjuangkan dimudahkan jalannya.',
    'Sehat selalu, bahagia terus, dan semoga kamu bisa terus merayakan ulang tahun-ulang tahun berikutnya. Selamat bertambah usia!',
  ],
  apologyCard: {
    title: 'A Sincere Apology & A Promise ',
    paragraphs: [
      'By the way aku sebenarnya benci bilang ini, Maaf banget karena kali ini aku cuma bisa bikin ini dan gabisa bisa hadir dan merayakannya secara langsung di sampingmu, padahal bulan mei kemarin ulang tahun ku yang nemenin amel. Banyak kondisi yang sedang nggak memungkinkan—mulai dari kondisi ekonomi dan kegiatanku yang lagi padat-padatnya.',
      'Banyak banget hal yang pengen aku obrolin dan ucapin langsung yang rasanya nggak akan pernah cukup kalau cuma lewat layar online. Begitu semuanya sudah membaik dan waktunya tepat. maaf karena tiba-tiba menghilang gitu aja karena aku ngerasa kamu mulai sesak dengan kehadiran orang kek gini, aku ga nyuruh kamu nunggu bahkan aku gatau perasaan mu ke aku, tapi aku usahakan aku selesai dulu dengan diri sendiri, sorry mel kalo aku ganggu kamu, tapi sedikit-sedikit aku mulai tau alasanku dan perasaanku ke kamu',
    ],
    buttonText: 'Maafin yaaa',
    acceptedText: 'TMakasih udah mau mengerti Sampai ketemu direncana yang hanya tuhan dan aku yg tahu!',
  },
  memories: [
    {
      id: 1,
      image: '/photos/foto1.jpeg',
      caption: 'Senyum manis & jempol andalan ntah kenapa mukanya kek "oke baik"✨',
      rotate: '-rotate-3',
    },
    {
      id: 2,
      image: '/photos/foto2.jpeg',
      caption: 'Momen candid paling awokwoko ekspresimu nggak pernah gagal bikin ngabrut 😄',
      rotate: 'rotate-2',
    },
    {
      id: 3,
      image: '/photos/foto3.jpeg',
      caption: 'Always cheerful & shining! tetap tengil dan jadi diri sendiri',
      rotate: '-rotate-2',
    },
  ],
};

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isCandleLit, setIsCandleLit] = useState(true);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [isForgiven, setIsForgiven] = useState(false);
  const audioIntervalRef = useRef(null);
  const audioCtxRef = useRef(null);

  // Efek ledakan Confetti warna romantis
  const triggerConfetti = () => {
    const colors = ['#FB7185', '#F43F5E', '#FBBF24', '#FDE047', '#FFFFFF'];
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.6 },
      colors,
    });
  };

  // Synthesizer Melodi "Happy Birthday" lembut menggunakan Web Audio API
  const startBirthdayMelody = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const melody = [
        { f: 261.63, d: 0.35 }, { f: 261.63, d: 0.25 }, { f: 293.66, d: 0.6 }, { f: 261.63, d: 0.6 }, { f: 349.23, d: 0.6 }, { f: 329.63, d: 1.1 },
        { f: 261.63, d: 0.35 }, { f: 261.63, d: 0.25 }, { f: 293.66, d: 0.6 }, { f: 261.63, d: 0.6 }, { f: 392.00, d: 0.6 }, { f: 349.23, d: 1.1 },
        { f: 261.63, d: 0.35 }, { f: 261.63, d: 0.25 }, { f: 523.25, d: 0.6 }, { f: 440.00, d: 0.6 }, { f: 349.23, d: 0.5 }, { f: 329.63, d: 0.5 }, { f: 293.66, d: 1.0 },
        { f: 466.16, d: 0.35 }, { f: 466.16, d: 0.25 }, { f: 440.00, d: 0.6 }, { f: 349.23, d: 0.6 }, { f: 392.00, d: 0.6 }, { f: 349.23, d: 1.2 },
      ];

      let noteIndex = 0;
      const playNextNote = () => {
        const note = melody[noteIndex];
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note.f, ctx.currentTime);

        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + note.d);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + note.d + 0.05);

        noteIndex = (noteIndex + 1) % melody.length;
        audioIntervalRef.current = setTimeout(playNextNote, note.d * 1050);
      };

      playNextNote();
      setIsMusicPlaying(true);
    } catch (e) {
      console.error(e);
    }
  };

  const stopBirthdayMelody = () => {
    if (audioIntervalRef.current) {
      clearTimeout(audioIntervalRef.current);
    }
    setIsMusicPlaying(false);
  };

  useEffect(() => {
    return () => stopBirthdayMelody();
  }, []);

  const handleOpenSurprise = () => {
    setIsOpened(true);
    triggerConfetti();
    startBirthdayMelody();
  };

  const handleBlowCandle = () => {
    if (!isCandleLit) return;
    setIsCandleLit(false);
    triggerConfetti();
    setTimeout(triggerConfetti, 400);
  };

  // Animasi Mesin Tik (Typewriter) untuk Surat Cinta
  useEffect(() => {
    if (!isOpened) return;
    const fullText = CONFIG.letterParagraphs.join('\n\n');
    let index = 0;

    const timer = setInterval(() => {
      index++;
      setTypedText(fullText.slice(0, index));
      if (index >= fullText.length) clearInterval(timer);
    }, 28);

    return () => clearInterval(timer);
  }, [isOpened]);

  // ==========================================
  // TAMPILAN 1: LAYAR AMPLOP KEJUTAN (SEBELUM DIBUKA)
  // ==========================================
  if (!isOpened) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_#2A1635_0%,_#0B0914_70%)]">
        <div className="absolute top-20 left-1/4 w-64 h-64 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 right-1/4 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-md w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-center shadow-2xl animate-float">
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-400 flex items-center justify-center shadow-lg shadow-rose-500/30">
            <Gift className="w-8 h-8 text-white" />
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-rose-300 bg-rose-500/10 border border-rose-500/20 px-3 py-1 rounded-full mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Special Delivery
          </span>

          <h1 className="font-serif-romantic text-3xl sm:text-4xl font-bold text-white mb-3">
            Hai, {CONFIG.recipientName} ✨
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed mb-8">
            Ada sesuatu yang spesial disiapkan khusus untuk hari special mu hari ini. Pastikan volume suaranya nyala ya!
          </p>

          <button
            onClick={handleOpenSurprise}
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 hover:opacity-95 text-white font-semibold text-sm shadow-lg shadow-rose-500/30 transition transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
          >
            <Heart className="w-4 h-4 fill-white" />
            <span>Buka Kejutan Ulang Tahun</span>
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // TAMPILAN 2: HALAMAN UTAMA PERAYAAN & GALERI
  // ==========================================
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_#23122E_0%,_#0B0914_65%)] text-slate-100 pb-20">
      {/* Tombol Kontrol Musik Mengambang */}
      <button
        onClick={() => (isMusicPlaying ? stopBirthdayMelody() : startBirthdayMelody())}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-xs font-medium text-rose-200 shadow-xl transition cursor-pointer"
      >
        {isMusicPlaying ? (
          <>
            <Volume2 className="w-4 h-4 text-rose-400 animate-pulse" />
            <span>Music Box On</span>
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4 text-slate-400" />
            <span>Putar Musik</span>
          </>
        )}
      </button>

      {/* HERO SECTION & KUE INTERAKTIF */}
      <section className="max-w-4xl mx-auto pt-14 pb-12 px-6 text-center relative">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/15 border border-rose-400/25 text-rose-300 text-xs font-medium mb-6">
          <Stars className="w-3.5 h-3.5 text-amber-300" />
          <span>It's Your Special Day!</span>
        </div>

        <h1 className="font-serif-romantic text-4xl sm:text-6xl font-bold bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200 bg-clip-text text-transparent mb-4 leading-tight">
          {CONFIG.ageTitle} <br /> {CONFIG.recipientName} 🎂
        </h1>

        <p className="max-w-xl mx-auto text-sm sm:text-base text-slate-300 leading-relaxed mb-10">
          {CONFIG.subtitle}
        </p>

        {/* Kartu Kue Ulang Tahun & Tiup Lilin */}
        <div className="max-w-sm mx-auto bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-xl">
          <div className="relative flex flex-col items-center justify-center py-4">
            <button
              onClick={handleBlowCandle}
              title="Klik untuk meniup lilin!"
              className="group flex flex-col items-center cursor-pointer focus:outline-none"
            >
              {isCandleLit ? (
                <div className="relative mb-1">
                  <div className="w-5 h-7 bg-gradient-to-t from-amber-500 via-yellow-300 to-white rounded-full animate-bounce shadow-[0_0_20px_#FBBF24]" />
                  <Flame className="w-6 h-6 text-amber-400 absolute -top-0.5 -left-0.5 animate-pulse" />
                </div>
              ) : (
                <div className="h-7 flex items-center justify-center text-xs text-slate-400 italic mb-1">
                  💨 Yeay! Make a wish...
                </div>
              )}
              <div className="w-3 h-10 bg-gradient-to-b from-rose-300 to-rose-500 rounded-t-sm" />
            </button>

            <div className="w-40 h-14 bg-gradient-to-r from-rose-400 via-pink-400 to-rose-400 rounded-t-2xl border-b-4 border-rose-600/40 relative flex items-center justify-center shadow-inner">
              <span className="text-[11px] font-bold tracking-widest uppercase text-white/90">
                Make A Wish
              </span>
            </div>
            <div className="w-48 h-12 bg-gradient-to-r from-amber-200 via-rose-100 to-amber-200 rounded-b-2xl shadow-lg" />
          </div>

          <p className="text-xs text-rose-200/90 mt-3 font-medium">
            {isCandleLit
              ? '👆 Pejamkan mata, ucapkan harapanmu, lalu klik api lilinnya!'
              : '🎉 Semoga semua harapan baikmu terkabul tahun ini!'}
          </p>
        </div>
      </section>

      {/* GALERI POLAROID 3 FOTO */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Camera className="w-5 h-5 text-rose-400" />
          <h2 className="font-serif-romantic text-2xl sm:text-3xl font-bold text-white">
            Favorite Moments & Smiles
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {CONFIG.memories.map((item) => (
            <div
              key={item.id}
              onClick={triggerConfetti}
              className={`bg-white p-3.5 pb-6 rounded-2xl shadow-2xl transform ${item.rotate} hover:rotate-0 hover:scale-105 transition-all duration-300 cursor-pointer group`}
            >
              <div className="aspect-[3/4] w-full overflow-hidden rounded-xl bg-slate-100 mb-4">
                <img
                  src={item.image}
                  alt={item.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="text-slate-800 text-xs sm:text-sm font-medium text-center leading-relaxed px-2">
                {item.caption}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SURAT UCAPAN & PERMINTAAN MAAF */}
      <section className="max-w-3xl mx-auto px-6 py-10 space-y-8">
        {/* Kotak Surat Utama */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-7 sm:p-10 shadow-2xl relative">
          <Heart className="w-6 h-6 text-rose-400 fill-rose-400/30 mb-4" />
          <h3 className="font-serif-romantic text-2xl font-bold text-rose-200 mb-5">
            A Little Note For You
          </h3>

          <div className="text-sm sm:text-base text-slate-200 leading-relaxed whitespace-pre-line min-h-[160px]">
            {typedText}
            <span className="inline-block w-1.5 h-4 bg-rose-400 ml-1 animate-pulse" />
          </div>
        </div>

        {/* Kartu Permintaan Maaf (Pengganti Birthday Voucher) */}
        <div className="bg-gradient-to-br from-rose-500/15 to-amber-500/10 border border-rose-400/20 rounded-3xl p-7 sm:p-9 text-center space-y-5 shadow-xl">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-rose-500/20 border border-rose-400/30 flex items-center justify-center text-rose-300">
            <MapPin className="w-6 h-6" />
          </div>

          <h3 className="font-serif-romantic text-xl sm:text-2xl font-bold text-white">
            {CONFIG.apologyCard.title}
          </h3>

          <div className="space-y-3 text-xs sm:text-sm text-slate-200/95 leading-relaxed max-w-xl mx-auto">
            {CONFIG.apologyCard.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                setIsForgiven(true);
                triggerConfetti();
              }}
              className={`px-6 py-3 rounded-2xl border text-xs sm:text-sm font-semibold transition inline-flex items-center justify-center gap-2 cursor-pointer ${isForgiven
                ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200 shadow-lg shadow-emerald-500/10'
                : 'bg-rose-500 hover:bg-rose-600 border-rose-400 text-white shadow-lg shadow-rose-500/25 transform hover:scale-[1.02]'
                }`}
            >
              {isForgiven ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span>{CONFIG.apologyCard.acceptedText}</span>
                </>
              ) : (
                <>
                  <Heart className="w-4 h-4 fill-white" />
                  <span>{CONFIG.apologyCard.buttonText}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}