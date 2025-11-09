import React, { useState, useEffect } from 'react';
import { Heart, Volume2, VolumeX } from 'lucide-react';

export default function ConfessionLetter() {
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [showFullLetter, setShowFullLetter] = useState(false);

  useEffect(() => {
    const audio = document.getElementById('bgMusic') as HTMLAudioElement;
    if (audio) {
      if (musicPlaying) {
        audio.play();
      } else {
        audio.pause();
      }
    }
  }, [musicPlaying]);

  const toggleMusic = () => {
    setMusicPlaying(!musicPlaying);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-black via-purple-950 to-blue-950">
      {/* Twinkling Stars */}
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
          }}
        />
      ))}

      {/* Moon */}
      <div className="absolute top-12 left-1/2 transform -translate-x-1/2">
        <div className="relative">
          https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/9492c40e-8699-4ebd-847d-8a07cbe397e8.png
          https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/344ff7de-f15b-4d6f-980c-a5178d4362d0.png
        </div>
      </div>

      {/* Music Toggle */}
      <button
        onClick={toggleMusic}
        className="fixed top-6 right-6 z-50 p-3 bg-white bg-opacity-10 backdrop-blur-md rounded-full hover:bg-opacity-20 transition-all"
        aria-label="Toggle background music"
      >
        {musicPlaying ? (
          <Volume2 className="w-6 h-6 text-white" />
        ) : (
          <VolumeX className="w-6 h-6 text-white" />
        )}
      </button>

      {/* Hidden Audio Element */}
      <audio id="bgMusic" loop>
        <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
      </audio>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-20 md:py-32">
        {/* Header */}
        <h1 className="text-5xl md:text-7xl font-script text-yellow-100 mb-12 animate-fade-in text-center drop-shadow-glow">
          Dear Laila
        </h1>

        {/* Letter Content */}
        <div className="max-w-2xl w-full bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-6 md:p-10 shadow-2xl border border-white border-opacity-20 animate-slide-up">
          <div className={`text-gray-100 space-y-6 ${!showFullLetter ? 'max-h-96 overflow-hidden' : ''}`}>
            <p className="leading-relaxed">
              Mungkin ini akan sedikit panjang, tapi aku harap kamu baca semuanya hehe. Jadi, <span className="italic font-semibold text-yellow-200">Aku suka kamu, chuai yo, anata ga suki, I love you.</span> Apapun tentang mu aku suka. Ya mungkin ini gabakal ngagetin kamu haha, kamu pasti udah denger kalau aku suka kamu dari beberapa waktu yang lalu.
            </p>

            <p className="leading-relaxed">
              Tujuan aku confess ini bukan untuk ngajak pacaran, tapi aku ingin mengakui perasaan yang sudah aku pendam selama lebih dari setahun ini dari diriku secara langsung. Aku selalu memikir kan mu, kalau aku ingat ingat sepertinya setiap hari aku selalu <span className="italic">thinking about you</span>. Tapi belakangan ini aku galau, jujur aku bingung sebenarnya kamu suka aku juga atau engga. Itulah yang selalu terulang ulang di pikiran ku belakangan ini. Pikiran ini selalu membebani ku belakangan ini. Karena pikiran ini, aku terkadang sulit untuk fokus belajar dan malah menggalau wkwkwk.
            </p>

            <p className="leading-relaxed">
              Aku selalu khawatir kalau kamu ga suka aku balik. Tapi aku mulai tersadar kalau setiap orang itu pasti punya pilihannya masing masing. Nah pilihan ku adalah kamu. Tapi pilihan mu adalah kehendak mu. <span className="font-semibold text-yellow-200">Aku akan menghargai pilihan mu, apapun itu.</span>
            </p>

            <p className="leading-relaxed">
              Terimakasih juga selama ini telah membuat hidupku berwarna, kamu ngenalin aku ke dunia korea. Aku pun malah jadi tertarik beneran. Padahal awalnya aku cuma modus doang buat deketin kamu haha. Makasih juga udah meluangkan waktu buat mabar sama aku. Maaf kalau selama ini aku ngeganggu kamu.
            </p>

            <p className="leading-relaxed">
              Mengingat waktu kita di kelas 12 ga akan lama lagi, jadi aku berpikir ini mungkin waktu yang tepat untuk aku menyatakan perasaan. Karena setelah ini kita akan disibukkan dengan PSAJ, Waradhana, dan UTBK. Aku ingin mencari kejelasan di antara kita inii, agar bisa fokus di kesibukan selanjutnya dan tidak dibayang bayangi perasaan ku ini. Aku harap juga pernyataan aku ini tidak membebani pikiran kamuu.
            </p>

            <p className="leading-relaxed">
              Daann aku berharap setelah ini kita masih bisa berinteraksi seperti sebelum aku menyatakan ini. Jadi aku harap kita tetep berteman seperti biasanya. <span className="font-semibold text-yellow-200">Semoga yang selalu kamu impi impikan dikabulkan.</span>
            </p>
          </div>

          {!showFullLetter && (
            <div className="mt-6 flex justify-center">
              <button
                onClick={() => setShowFullLetter(true)}
                className="px-6 py-2 bg-yellow-100 bg-opacity-20 hover:bg-opacity-30 text-yellow-100 rounded-full transition-all backdrop-blur-sm border border-yellow-100 border-opacity-30"
              >
                Read More
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-12 flex items-center gap-3 animate-fade-in">
          <Heart className="w-6 h-6 text-red-400 animate-heartbeat" fill="currentColor" />
          <p className="text-2xl md:text-3xl font-script text-yellow-100 drop-shadow-glow">
            Rizal
          </p>
          <Heart className="w-6 h-6 text-red-400 animate-heartbeat" fill="currentColor" style={{ animationDelay: '0.5s' }} />
        </div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&display=swap');

        .font-script {
          font-family: 'Dancing Script', cursive;
        }

        .drop-shadow-glow {
          filter: drop-shadow(0 0 20px rgba(254, 243, 199, 0.6));
        }

        @keyframes twinkle {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 1; }
        }

        @keyframes moon-glow {
          0%, 100% { box-shadow: 0 0 60px rgba(254, 243, 199, 0.8); }
          50% { box-shadow: 0 0 100px rgba(254, 243, 199, 1); }
        }

        @keyframes moon-pulse {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.1); opacity: 0.8; }
        }

        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.2); }
          50% { transform: scale(1); }
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slide-up {
          from { 
            opacity: 0;
            transform: translateY(30px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-twinkle {
          animation: twinkle 2s ease-in-out infinite;
        }

        .animate-moon-glow {
          animation: moon-glow 4s ease-in-out infinite;
        }

        .animate-moon-pulse {
          animation: moon-pulse 4s ease-in-out infinite;
        }

        .animate-heartbeat {
          animation: heartbeat 1.5s ease-in-out infinite;
        }

        .animate-fade-in {
          animation: fade-in 1.5s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 1s ease-out;
        }
      `}</style>
    </div>
  );
}