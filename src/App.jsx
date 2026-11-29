
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  CalendarDays,
  Clock,
  Heart,
  Music,
  Music2,
  House,
  Flower2,
  ArrowDown,
} from "lucide-react";
import "./App.css";

const EVENT_DATE = "2026-12-04T09:00:00"; // မင်္ဂလာရက် ပြင်ရန်

const eventDetails = {
  family: "ဦးမောင်မောင်ဝင်း နှင့် ဒေါ် နီနီခိုင်မွန် မိသားစု",
  address: "ကံဘဲ့စံပြကျေးရွာအုပ်စု၊နတ်စင်စုကျေးရွာ",
  myanamrdate: "၁၃၃၈ ခုနစ်၊တန်ဆောင်မုန်းလပြည့်ကျော် (၁၀) ရက်",
  englishdate: "(၄ - ၁၂ -၂၀၂၆) သောကြာနေ့",
  time: "နံနက် ၅:၃၀နာရီ မှ  နေ့လယ် ၁၁နာရီအထိ",
  mapUrl: "https://maps.app.goo.gl/DwRaJKvMj7GWRBsB9?g_st=iv",
};

function Countdown() {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const update = () => {
      const distance = new Date(EVENT_DATE).getTime() - Date.now();

      if (distance <= 0) {
        setTimeLeft(null);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / (1000 * 60)) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });
    };

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  if (timeLeft === null) {
    return <p className="countdown-ended">မင်္ဂလာအခမ်းအနား စတင်ပါပြီ 💐</p>;
  }

  if (!timeLeft.days && timeLeft.days !== 0) return null;

  const items = [
    ["days", "ရက်"],
    ["hours", "နာရီ"],
    ["minutes", "မိနစ်"],
    ["seconds", "စက္ကန့်"],
  ];

  return (
    <div className="countdown">
      {items.map(([key, label]) => (
        <div className="count-box" key={key}>
          <span className="count-number">
            {String(timeLeft[key]).padStart(2, "0")}
          </span>
          <span className="count-label">{label}</span>
        </div>
      ))}
    </div>
  );
}


function Celebration({ celebrationKey }) {
  const symbols = ["✦", "✧", "❀", "♥", "◆", "✺", "✿", "♡"];

  return (
    <div
      className="celebration-layer"
      key={celebrationKey}
      aria-hidden="true"
    >
      {Array.from({ length: 65 }).map((_, i) => (
        <span
          key={i}
          className={`celebration-particle particle-${i % 8}`}
          style={{
            left: `${(i * 37) % 100}%`,
            animationDelay: `${(i % 15) * 0.12}s`,
            animationDuration: `${3.5 + (i % 5) * 0.5}s`,
            "--drift": `${((i * 17) % 140) - 70}px`,
          }}
        >
          {symbols[i % symbols.length]}
        </span>
      ))}
    </div>
  );
}

function App() {
  const [opened, setOpened] = useState(false);
  // const [musicOn, setMusicOn] = useState(false);

   // Celebration Animation
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationKey, setCelebrationKey] = useState(0);

  // Website ဖွင့်တာနဲ့ Animation စတင်ရန်
  useEffect(() => {
    setShowCelebration(true);

    const timer = setTimeout(() => {
      setShowCelebration(false);
    }, 6000);

    return () => clearTimeout(timer);
  }, [celebrationKey]);

  // Button နှိပ်တိုင်း Animation ပြန်စရန်
  // const startCelebration = () => {
  //   setCelebrationKey((prev) => prev + 1);
  // }
  // const toggleMusic = () => {
  //   const audio = document.getElementById("bgMusic");

  //   if (musicOn) {
  //     audio.pause();
  //     setMusicOn(false);
  //   } else {
  //     audio.play()
  //       .then(() => setMusicOn(true))
  //       .catch(() => setMusicOn(false));
  //   }
  // };

  return (
    <div className="website">
      {showCelebration && (
  <Celebration celebrationKey={celebrationKey} />
)}
      {/* <audio id="bgMusic" loop>
        <source src="/public/mingalar.mp4" type="audio/mpeg" />
      </audio> */}

      {/* Music Button */}
      {/* <button className="music-button" onClick={toggleMusic}>
        {musicOn ? <Music2 size={18} /> : <Music size={18} />}
        <span>{musicOn ? "Music On" : "Music Off"}</span>
      </button> */}

      {/* Opening Screen */}
      {!opened && (
        <motion.div
          className="opening-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="opening-ornament">❀</div>

          <p className="opening-subtitle">A NEW HOME · A NEW BEGINNING</p>

          <h1 className="opening-title">
            ဘုရားအနေကဇာတင်၊ အိမ်သစ်တတ်
            <br />
            အာရုဏ်ဆွမ်းကပ်အလှူမင်္ဂလာ
            <br />
            မင်္ဂလာဖိတ်ကြားလွှာ
          </h1>

          <p className="opening-family">{eventDetails.family}</p>

          <div className="opening-line" />

          <p className="opening-date">{eventDetails.date}</p>

          <motion.button
            className="open-button"
            onClick={() => {
  setOpened(true);
  startCelebration();
}}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
          >
            <Flower2 size={19} />
            ဖိတ်စာဖွင့်ရန်
          </motion.button>

          <p className="opening-footer">WITH LOVE & BLESSINGS</p>
        </motion.div>
      )}

      {/* Main Invitation */}
      {opened && (
        <motion.main
          className="main-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Hero */}
          <section className="hero">
            <div className="hero-overlay" />

            <div className="hero-content">
              <span className="hero-top">HOUSEWARMING CEREMONY</span>

              <div className="hero-flower">❀</div>

              <h1>
                ဘုရားအနေကဇာတင် <br />အိမ်သစ်တတ်
                <br />
                မင်္ဂလာစတင်ခြင်း
              </h1>

              <div className="gold-line" />

              <p className="hero-family">{eventDetails.family}</p>

              <p className="hero-date">{eventDetails.date}</p>

              <a href="#invitation" className="scroll-link">
                <ArrowDown size={20} />
              </a>
            </div>
          </section>

          {/* Invitation Letter */}
          <section id="invitation" className="section invitation-section">
            <motion.div
              className="invitation-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="card-flower">❀</div>

              <p className="section-kicker">WITH GREAT JOY</p>

              <h2 className="section-title">
                ဘုရားအနေကဇာတင်၊ အိမ်သစ်တတ်
                <br />
                အာရုဏ်ဆွမ်းကပ်အလှူမင်္ဂလာ
                <br />
                မင်္ဂလာဖိတ်ကြားလွှာ
              
              </h2>

              <div className="gold-line" />

              <p className="invitation-text">
                အနန္တော အနန္တငါးပါးအား ဦးထိပ်ထားလျှက်
                <br />
                ရန်ကုန်တိုင်းဒေသကြီး၊တွံတေးခရိုင်၊ တွံတေးမြို့နယ်၊
                <br />
                ကံဘဲ့စံပြကျေးရွာအုပ်စု၊နတ်စင်စုနေ
                <br />
                အလှူဒါယကာ <span style={{ fontWeight: "bold"}}>ဦးမောင်မောင်ဝင်း</span>  + အလှူ ဒါယကာမ  <span style={{ fontWeight: "bold"}}>ဒေါ် နီနီခိုင်မွန်</span>
                <br />
                မိသားစုတို့၏ နေအိမ်တွင်
                <br />
                <span style={{ fontWeight: "bold"}}>ဘုရားအနေကဇာတင်၊ အိမ်သစ်တတ် </span>အလှူနှင့်
                <br />
                ဘုရားအမှူးရှိသော ပင့်သံဃာတော် အရှင်သူမြတ်တို့အား
                <br />
                "အာရုဏ်ဆွမ်း" နှင့် ခဲဖွယ်၊ဘောဇဉ်ရသာ အဖြာဖြာတို့ကို
                <br />
                ဆက်ကပ်လှူဒါန်းမည်ဖြစ်ပါ၍
                <br />
                အလှူရှင် မိသားစုတို့နှင့် တရားတော်နာကြွရောက်ပါရန်
                <br />
                ခင်မင်လေးစားစွာဖြင့် ဖိတ်ကြားအပ်ပါသည်။
              </p>

              <p className="invitation-text">
                လူကြီးမင်းတို့၏ လာရောက်မှုသည်
                ကျွန်ုပ်တို့မိသားစုအတွက် မင်္ဂလာတစ်ပါး
                ဖြစ်စေမည်ဖြစ်ပါသည်။
              </p>

              <div className="family-names">
                {eventDetails.family}
              </div>

              <Heart className="heart-icon" size={20} />
            </motion.div>
          </section>

          {/* Countdown */}
          <section className="section countdown-section">
            <p className="section-kicker">THE SPECIAL DAY</p>
            <h2 className="section-title">မင်္ဂလာနေ့အချိန်</h2>

            <Countdown />

            <p className="countdown-caption">
              အိမ်သစ်မှာ ပျော်ရွှင်ခြင်းများ စတင်ဖို့
              စောင့်မျှော်နေပါသည်။
            </p>
          </section>

          {/* Event Details */}
          <section className="section details-section">
            <p className="section-kicker">SAVE THE DATE</p>
            <h2 className="section-title">အခမ်းအနား အချက်အလက်</h2>

            <div className="details-grid">
              <div className="detail-card">
                <CalendarDays size={30} />
                <h3>ရက်စွဲ</h3>
                <p>{eventDetails.myanamrdate}</p>
                <p className="mt-1">{eventDetails.englishdate}</p>
              </div>

              <div className="detail-card">
                <Clock size={30} />
                <h3>အချိန်</h3>
                <p>{eventDetails.time}</p>
              </div>

              <div className="detail-card">
                <House size={30} />
                <h3>အခမ်းအနား</h3>
                <p>
                  ဘုရားအနေကဇာတင်၊ အိမ်သစ်တတ်
                  <br />
                  အာရုဏ်ဆွမ်းကပ်အလှူမင်္ဂလာ
                </p>
              </div>

              <div className="detail-card">
                <MapPin size={30} />
                <h3>နေရာ</h3>
                <p>{eventDetails.address}</p>
              </div>
            </div>
          </section>

          {/* Schedule */}
          <section className="section schedule-section">
            <p className="section-kicker">OUR PROGRAM</p>
            <h2 className="section-title">အခမ်းအနားအစီအစဉ်</h2>

            <div className="timeline">
              <div className="timeline-item">
                <span className="timeline-time">၅:၃၀ AM</span>
                <div className="timeline-content">
                  <h3>ဧည့်သည်တော်များ ကြွရောက်ခြင်း</h3>
                  <p>ဧည့်သည်တော်များအား ကြိုဆိုဧည့်ခံခြင်း</p>
                </div>
              </div>

              <div className="timeline-item">
                <span className="timeline-time">၆:၀၀ AM</span>
                <div className="timeline-content">
                  <h3>သံဃာတော်များ ပင့်ဖိတ်ခြင်း</h3>
                  <p>ဆွမ်းနှင့် လှူဖွယ်ပစ္စည်းများ ဆက်ကပ်လှူဒါန်းခြင်း</p>
                </div>
              </div>

              <div className="timeline-item">
                <span className="timeline-time">၇:၃၀ AM</span>
                <div className="timeline-content">
                  <h3>ပရိတ်တရားတော် ရွတ်ဖတ်ခြင်း</h3>
                  <p>အိမ်သစ်အတွက် မင်္ဂလာပရိတ် ရွတ်ဖတ်ပူဇော်ခြင်း</p>
                </div>
              </div>

              <div className="timeline-item">
                <span className="timeline-time">၈:၃၀ AM</span>
                <div className="timeline-content">
                  <h3>ဧည့်ခံကျွေးမွေးခြင်း</h3>
                  <p>ဧည့်သည်တော်များအား နေ့လယ်စာဖြင့် ဧည့်ခံခြင်း</p>
                </div>
              </div>
            </div>
          </section>

          {/* Gallery
          <section className="section gallery-section">
            <p className="section-kicker">OUR NEW HOME</p>
            <h2 className="section-title">အမှတ်တရများ</h2>

            <div className="gallery-grid">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
                alt="အိမ်သစ်"
              />

              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
                alt="အိမ်အတွင်းပိုင်း"
              />

              <img
                src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80"
                alt="အိမ်အလှဆင်"
              />

              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
                alt="အိမ်အပြင်ပိုင်း"
              />
            </div>
          </section> */}

          {/* Location */}
          <section className="section location-section">
            <p className="section-kicker">COME & CELEBRATE</p>
            <h2 className="section-title">အခမ်းအနားကျင်းပမည့်နေရာ</h2>

            <div className="location-card">
              <MapPin size={35} />

              <p className="location-address">{eventDetails.address}</p>

              <a
                href={eventDetails.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="map-button"
              >
                <MapPin size={18} />
                Google Maps တွင် ကြည့်ရန်
              </a>
            </div>
          </section>

          {/* Footer */}
          <footer className="footer">
            <div className="footer-flower">❀</div>

            <h2>လာရောက်ချီးမြှင့်ပေးပါရန်</h2>

            <p>
              လူကြီးမင်းတို့၏ ချစ်ခြင်းမေတ္တာနှင့်
              ဆုမွန်ကောင်းများကို မျှဝေပေးပါရန်
              လေးစားစွာ ဖိတ်ကြားအပ်ပါသည်။
            </p>

            <div className="footer-line" />

            <p className="footer-family">{eventDetails.family}</p>

            <span className="footer-note">
              MADE WITH LOVE
            </span>
          </footer>
        </motion.main>
      )}
    </div>
  );
}

export default App;
