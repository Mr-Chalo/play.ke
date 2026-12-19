import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// The original play-ke scrolling hero, with the same four game pictures.
const SLIDES = [
  { game: "pubg", title: "PUBG MOBILE", image: "https://www.teahub.io/photos/full/25-259042_pubg-wallpaper-4k.jpg" },
  {
    game: "freefire",
    title: "FREE FIRE",
    image: "https://akm-img-a-in.tosshub.com/businesstoday/images/story/202202/untitled_design_6-sixteen_nine.png?size=948:533",
  },
  {
    game: "codm",
    title: "CALL OF DUTY",
    image: "https://www.callofduty.com/content/dam/atvi/callofduty/cod-touchui/blog/body/mw-wz/WZM-LIMITEDRELEASE-1128-001.jpg",
  },
  { game: "bloodstrike", title: "BLOOD STRIKE", image: "https://cdn-www.bluestacks.com/bs-images/Wallpaper_com.netease.newspike.jpg" },
];

export default function HeroSlider({ tournaments }) {
  // "Starting at" shows the cheapest open entry fee for that game.
  const from = (game) => {
    const fees = (tournaments || []).filter((t) => t.game === game && t.status === "open").map((t) => t.entry_fee);
    return fees.length ? Math.min(...fees) : 200;
  };
  return (
    <section className="headerbgdata pk_slider">
      <div className="headerbg">
        <Swiper
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop
          speed={1200}
          pagination={{ clickable: true, type: "fraction", el: ".swiper-pagination" }}
          modules={[Pagination, Navigation, Autoplay]}
          navigation={{ nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" }}
        >
          {SLIDES.map((s) => (
            <SwiperSlide key={s.game}>
              <div className="swiper-inner" style={{ background: `#141416 url('${s.image}') no-repeat center center/cover` }}>
                <div className="sw-caption">
                  <div className="container">
                    <div className="con_data">
                      <div>
                        <div className="h_blink mb-15">Tournament Available</div>
                        <h1 className="slider-title text-uppercase mb-1">{s.title}</h1>
                      </div>
                      <div>
                        <p className="slider_text">
                          Register your squad, pay entry by M-Pesa in seconds and follow the bracket live as results come in.
                        </p>
                        <div className="mt-1">
                          <div className="d_starting">Starting at</div>
                          <div>
                            <span className="d-cur">Ksh</span>
                            <span className="d-val">{from(s.game)}</span>
                            <span className="d-period">/entry</span>
                          </div>
                        </div>
                        <Link className="btn mt-1" href={`/tournaments/?game=${s.game}`}>
                          Book Game Tournament Now
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="sw-overlay"></div>
              </div>
            </SwiperSlide>
          ))}
          <div className="swiper-pagination"></div>
          <div className="swiper-button-prev"></div>
          <div className="swiper-button-next"></div>
        </Swiper>
      </div>
    </section>
  );
}
