import US from "@/assets/us.jpg";
import TOAST from "@/assets/toast.png";
import MINE from "@/assets/mine.jpg";
import CANVA from "@/assets/canva.jpg";

const home = () => {
  return (
    <>
      <div className="fixed inset-0 confetti-bg pointer-events-none -z-10"></div>
      <div className="relative flex w-full flex-col">
        <main className="w-full max-w-[1400px] mx-auto flex flex-col gap-10">
          <section className="relative w-full">
            <div className="w-full h-[500px] md:h-[500px] overflow-hidden border-white shadow-2xl relative">
              <img
                className="w-full h-full object-cover"
                alt="Romantic celebratory dinner"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKTzPgag3DoYJYOOBVVEs4tbYURsxU40zj6TkCMzAA6Lrfcqm-04wUK3pNYRb-KhU-6cKwjrj-QHjMhoquYqNcrvphP2W4jrAitwijJCP1Q7x10K8pK0Xhxd3g8q_7Gs_XAIO_O2BcuBYBTl7pmwyKh__cH_ccbh3i3vLjOhSwkthYzMfCzuKfZ8LOJ5nmiXvQuIAprsF2oaOufgSrZTfApsc3B8vr2oDBqw23Bpw7XPsGrc9S0d-GjuisUo4z5lQ7PDdhE-jvkm_H"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-fuchsia-vibrant/70 via-transparent to-transparent"></div>
              <div className="absolute bottom-12 left-12 text-white max-w-2xl">
                <span className="bg-gold-bright text-slate-900 text-sm font-black uppercase px-6 py-2 rounded-full mb-6 inline-block -rotate-3 shadow-lg">
                  YEAR TWO!
                </span>
                <h1 className="text-6xl md:text-8xl font-accent leading-none mb-4">
                  Loving You Since Day 1
                </h1>
                <p className="text-2xl md:text-3xl font-medium opacity-95">
                  Still the best decision I ever made! 🥂
                </p>
              </div>
            </div>
          </section>
          <section className="space-y-10">
            <div className="px-4 text-center">
              <h2 className="text-5xl font-accent text-fuchsia-vibrant mb-2">
                Our Movie Moments
              </h2>
              <p className="text-teal-festive font-bold text-xl">
                The highlights reel of our life together.
              </p>
            </div>
            <div className="relative lg:w-3xl mx-auto aspect-video rounded-[1rem] overflow-hidden shadow-2xl border-8 border-white cursor-pointer">
              <iframe
                src="https://player.cloudinary.com/embed/?cloud_name=drbwr5an2&public_id=eee176309ef40507ffb43659e0cf6bf3_1769977841118_yaormp"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
              />

              {/* Caption */}
              <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-lg">
                <p className="font-black text-slate-800 text-xl flex items-center gap-2">
                  <span className="material-symbols-outlined text-fuchsia-vibrant">
                    movie
                  </span>
                  Picnic Date, 2026
                </p>
              </div>
            </div>
          </section>
          <section className="w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="relative p-10 md:p-14 rounded-[4rem] bg-gradient-to-br from-teal-festive to-teal-500 text-white overflow-hidden shadow-2xl flex flex-col justify-center">
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <span className="material-symbols-outlined text-gold-bright text-4xl">
                    favorite
                  </span>
                  <span className="font-black text-xl tracking-[0.2em] uppercase">
                    Daily Dose of Love
                  </span>
                </div>
                <h3 className="text-4xl md:text-5xl font-accent mb-8 leading-tight">
                  You're my person!
                </h3>
                <div className="bg-white/20 backdrop-blur-xl p-10 rounded-3xl border-2 border-white/30 italic text-2xl md:text-3xl mb-0 relative">
                  <span className="material-symbols-outlined absolute -top-6 -left-6 text-gold-bright text-6xl">
                    format_quote
                  </span>
                  I appreciate you more than words can explain. You bring peace to
                  my heart, strength to my weak days, and smiles to my toughest
                  moments. Loving you is one of the best things that has ever
                  happened to me. Thank you for being my woman. 💕
                </div>
              </div>
            </div>
            <div className="lg:translate-y-30 bg-mist-200 p-10 rounded-[3.5rem] shadow-2xl border-b-[12px] border-gold-bright">
              <h3 className="text-4xl font-accent text-teal-festive mb-10 flex items-center gap-4">
                <span className="material-symbols-outlined text-fuchsia-vibrant text-5xl">
                  verified
                </span>
                Why You're THE BEST
              </h3>
              <div className="grid grid-cols-1 gap-6">
                <div className="group flex gap-6 p-4 rounded-3xl hover:bg-bg-celebration transition-all border-2 border-transparent hover:border-teal-festive/10">
                  <div className="shrink-0 size-14 rounded-blob bg-fuchsia-vibrant flex items-center justify-center text-white shadow-xl group-hover:rotate-12 transition-transform">
                    <span className="material-symbols-outlined text-2xl">
                      rocket_launch
                    </span>
                  </div>
                  <div>
                    <p className="font-black text-xl text-slate-800">
                      Your Energy!
                    </p>
                    <p className="text-slate-500 font-medium text-base leading-snug">
                      You turn every boring store run into a wild adventure.
                    </p>
                  </div>
                </div>
                <div className="group flex gap-6 p-4 rounded-3xl hover:bg-bg-celebration transition-all border-2 border-transparent hover:border-fuchsia-vibrant/10">
                  <div className="shrink-0 size-14 rounded-blob bg-teal-festive flex items-center justify-center text-white shadow-xl group-hover:-rotate-12 transition-transform">
                    <span className="material-symbols-outlined text-2xl">
                      call
                    </span>
                  </div>
                  <div>
                    <p className="font-black text-xl text-slate-800">
                      Late Night Calls
                    </p>
                    <p className="text-slate-500 font-medium text-base leading-snug">
                      Listening to your voice until 3 AM is my favorite way to
                      end the day.
                    </p>
                  </div>
                </div>
                <div className="group flex gap-6 p-4 rounded-3xl hover:bg-bg-celebration transition-all border-2 border-transparent hover:border-gold-bright/10">
                  <div className="shrink-0 size-14 rounded-blob bg-gold-bright flex items-center justify-center text-white shadow-xl group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-2xl">
                      cooking
                    </span>
                  </div>
                  <div>
                    <p className="font-black text-xl text-slate-800">
                      Cooking Skills
                    </p>
                    <p className="text-slate-500 font-medium text-base leading-snug">
                      You make every meal taste like it's from a 5-star
                      restaurant.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="space-y-12 mt-20">
            <div className="px-4 text-center">
              <h2 className="text-6xl font-accent text-fuchsia-vibrant mb-2">
                Cool Memories!
              </h2>
              <p className="text-teal-festive font-bold text-xl tracking-wide">
                Capturing the chaos and the magic...
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-5 flex flex-col gap-12">
                <div className="polaroid self-center rotate-3">
                  <img
                    className="w-full aspect-square object-cover rounded-sm mb-4"
                    alt="Couple laughing"
                    src={US}
                  />
                  <p className="text-center font-bold text-slate-600 text-lg">
                    Pure Joy!
                  </p>
                </div>
                <div className="polaroid self-end -rotate-2">
                  <img
                    className="w-full aspect-square object-cover rounded-sm mb-4"
                    alt="Date night"
                    src={MINE}
                  />
                  <p className="text-center font-bold text-slate-600 text-lg">
                    Midnight Magic ✨
                  </p>
                </div>
              </div>
              <div className="md:col-span-7 flex flex-col gap-12 md:pt-24">
                <div className="polaroid self-start -rotate-6">
                  <img
                    className="w-96 aspect-video object-cover rounded-sm mb-4"
                    alt="Rings"
                    src={CANVA}
                  />
                  <p className="text-center font-bold text-slate-600 text-lg">
                    Forever Begins 💍
                  </p>
                </div>
                <div className="polaroid self-center rotate-6 max-w-[350px]">
                  <img
                    className="w-full aspect-square object-cover rounded-sm mb-4"
                    alt="Snow mountain"
                    src={TOAST}
                  />
                  <p className="text-center font-bold text-slate-600 text-lg">
                    Winter Wonderland
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
        <footer className="w-full bg-bg-celebration pt-32 pb-24 px-6 flex flex-col items-center text-center">
          <p className="font-romantic italic text-3xl md:text-4xl text-slate-700 mb-8 tracking-tight">
            Our Story is just beginning. Forever yours.
          </p>
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-gold-bright text-4xl fill-1 animate-pulse-slow">
              favorite
            </span>
          </div>
        </footer>
      </div>
    </>
  );
};

export default home;
