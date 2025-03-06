import Head from "next/head";
import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { IoLogoYoutube } from "react-icons/io";
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import { FaTwitch } from "react-icons/fa";
import 'aos/dist/aos.css';

export default function Home() {

  const [activeSection, setActiveSection] = useState(null);
  const toggleAccordion = (sectionId) => {
    setActiveSection((prevActiveSection) =>
      prevActiveSection === sectionId ? null : sectionId
    )
  };


  return (
    <>
      <Head>
        <title>Pro Gaming Website</title>
        <meta name="description" content="Pro Gaming Website" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />

      </Head>
      <section className="headerbgdata">
        <div className="headerbg">
          <Swiper
            autoplay={{
              delay: 3000,
              disableOnInteraction: false
            }}
            direction="horizontal"
            loop={true}
            speed={1200}
            watchSlidesProgress={true}
            parallax={true}
            pagination={{
              clickable: true,
              type: "fraction",
              el: ".swiper-pagination"
            }}
            modules={[Pagination, Navigation, Autoplay]}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            }}
            scrollbar={{ draggable: true }}
          >
            {/* Slide 1 */}
            <SwiperSlide >
              <div className="swiper-inner" style={{ background: "url('https://www.teahub.io/photos/full/25-259042_pubg-wallpaper-4k.jpg') no-repeat center center/cover" }}>
                <div className="sw-caption">
                  <div className="container" >
                    <div className="con_data" >
                      <div>
                        <div className="h_blink mb-15" data-aos="fade-up" >Tournament Available</div>
                        <h1 className="slider-title text-uppercase mb-1" data-aos="fade-up">PUBG MOBILE</h1>
                      </div>
                      <div>
                        <p className="slider_text" data-aos="fade-up">Aute esse non magna elit dolore dolore dolor sit
                          est. Ea occaecat ea duis laborum reprehenderit id cillum tempor
                          cupidatat qui nisi proident nostrud dolore.</p>
                        <div className="mt-1">
                          <div className="d_starting" data-aos="fade-up">
                            Starting at
                          </div>
                          <div data-aos="fade-up">
                            <span className="d-cur">Ksh</span>
                            <span className="d-val">200</span>
                            <span className="d-period">/monthly</span>
                          </div>
                        </div>
                        <a className="btn mt-1" href="/" >Book Game Tournament Now</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="sw-overlay"></div>
              </div>
            </SwiperSlide>

            {/* Slide 2 */}
            <SwiperSlide >
              <div className="swiper-inner" style={{ background: "url('https://akm-img-a-in.tosshub.com/businesstoday/images/story/202202/untitled_design_6-sixteen_nine.png?size=948:533') no-repeat center center/cover" }}>
                <div className="sw-caption">
                  <div className="container" >
                    <div className="con_data" >
                      <div>
                        <div className="h_blink mb-15" data-aos="fade-up" >Tournament Available</div>
                        <h1 className="slider-title text-uppercase mb-1" data-aos="fade-up">FREE FIRE</h1>
                      </div>
                      <div>
                        <p className="slider_text" data-aos="fade-up">Aute esse non magna elit dolore dolore dolor sit
                          est. Ea occaecat ea duis laborum reprehenderit id cillum tempor
                          cupidatat qui nisi proident nostrud dolore.</p>
                        <div className="mt-1">
                          <div className="d_starting" data-aos="fade-up">
                            Starting at
                          </div>
                          <div data-aos="fade-up">
                            <span className="d-cur">Ksh</span>
                            <span className="d-val">200</span>
                            <span className="d-period">/monthly</span>
                          </div>
                        </div>
                        <a className="btn mt-1" href="/" >Book Game Tournament Now</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="sw-overlay"></div>
              </div>
            </SwiperSlide>

            {/* Slide 3 */}
            <SwiperSlide>
              <div className="swiper-inner" style={{ background: "url('https://www.callofduty.com/content/dam/atvi/callofduty/cod-touchui/blog/body/mw-wz/WZM-LIMITEDRELEASE-1128-001.jpg') no-repeat center center/cover" }}>
                <div className="sw-caption">
                  <div className="container" >
                    <div className="con_data" >
                      <div>
                        <div className="h_blink mb-15" data-aos="fade-up" >Tournament Available</div>
                        <h1 className="slider-title text-uppercase mb-1" data-aos="fade-up">CALL OF DUTY</h1>
                      </div>
                      <div>
                        <p className="slider_text" data-aos="fade-up">Aute esse non magna elit dolore dolore dolor sit
                          est. Ea occaecat ea duis laborum reprehenderit id cillum tempor
                          cupidatat qui nisi proident nostrud dolore.</p>
                        <div className="mt-1">
                          <div className="d_starting" data-aos="fade-up">
                            Starting at
                          </div>
                          <div data-aos="fade-up">
                            <span className="d-cur">Ksh</span>
                            <span className="d-val">200</span>
                            <span className="d-period">/monthly</span>
                          </div>
                        </div>
                        <a className="btn mt-1" href="/" >Book Game Tournament Now</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="sw-overlay"></div>
              </div>
            </SwiperSlide>

            {/* Slide 4 */}
            <SwiperSlide>
              <div className="swiper-inner" style={{ background: "url('https://cdn-www.bluestacks.com/bs-images/Wallpaper_com.netease.newspike.jpg') no-repeat center center/cover" }}>
                <div className="sw-caption">
                  <div className="container" >
                    <div className="con_data" >
                      <div>
                        <div className="h_blink mb-15" data-aos="fade-up" >Tournament Available</div>
                        <h1 className="slider-title text-uppercase mb-1" data-aos="fade-up">BLOOD STRIKE</h1>
                      </div>
                      <div>
                        <p className="slider_text" data-aos="fade-up">Aute esse non magna elit dolore dolore dolor sit
                          est. Ea occaecat ea duis laborum reprehenderit id cillum tempor
                          cupidatat qui nisi proident nostrud dolore.</p>
                        <div className="mt-1">
                          <div className="d_starting" data-aos="fade-up">
                            Starting at
                          </div>
                          <div data-aos="fade-up">
                            <span className="d-cur">Ksh</span>
                            <span className="d-val">200</span>
                            <span className="d-period">/monthly</span>
                          </div>
                        </div>
                        <a className="btn mt-1" href="/" >Book Game Tournament Now</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="sw-overlay"></div>
              </div>
            </SwiperSlide>

            <div className="swiper-pagination"></div>

            <div className="swiper-button-prev"></div>
            <div className="swiper-button-next"></div>

            <div className="swiper-scrollbar"></div>
          </Swiper>
        </div>
      </section >
      <section className="premiumserver">
        <div className="container">
          <div className="flex flex-wrap">
            <div className="w-100" data-aos="fade-right">
              <div className="subtitle mtb-1" >Incredibly features</div>
              <h2 className="title mb-1">Premium Game Services</h2>
            </div>
            <div className="w-100 flex mt-1 p_de_cont">
              <div className="p_details" data-aos="fade-up">
                <div>
                  <img src="/images/icons/1.png" className="mb20" alt="" />
                  <h4>Super Quick Booking</h4>
                  <p>Dolor minim in pariatur in deserunt laboris eu pariatur labore excepteur cupidatat
                    cupidatat duis dolor in.</p>
                </div>
              </div>

              <div className="p_details" data-aos="fade-down">
                <div>
                  <img src="/images/icons/2.png" className="mb20" alt="" />
                  <h4>Premium user Badge</h4>
                  <p>Dolor minim in pariatur in deserunt laboris eu pariatur labore excepteur cupidatat
                    cupidatat duis dolor in.</p>
                </div>
              </div>

              <div className="p_details" data-aos="fade-up">
                <div>
                  <img src="/images/icons/3.png" className="mb20" alt="" />
                  <h4>DDos Protection</h4>
                  <p>Dolor minim in pariatur in deserunt laboris eu pariatur labore excepteur cupidatat
                    cupidatat duis dolor in.</p>
                </div>
              </div>

              <div className="p_details" data-aos="fade-down">
                <div>
                  <img src="/images/icons/4.png" className="mb20" alt="" />
                  <h4>Fast Support System</h4>
                  <p>Dolor minim in pariatur in deserunt laboris eu pariatur labore excepteur cupidatat
                    cupidatat duis dolor in.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="startgame">
        <div className="container p-relative">
          <div className="flex p-relative">
            <div className="wh-100 p-relative">
              <div className="p-relative wh-100" data-aos="zoom-out-up">
                <div className="flex game_bg">
                  <div className="w-50">
                    <div className="subtitle mb-1" data-aos="fade-right">Start your game</div>
                    <h2 className="title" data-aos="fade-up">Unlock Your Gaming Full Potential</h2>
                    <p className="mb-15" data-aos="fade-left">Aute esse non magna elit dolore dolore dolor sit est. Ea occaecat
                      ea duis laborum reprehenderit id cillum tempor cupidatat qui nisi proident
                      nostrud dolore id do eiusmod. Lorem ipsum non labore.</p>
                    <a className="btn_2" href="/">Book a 1 v 1</a>
                  </div>
                  <img src="/images/misc/avatar.webp" className="s_img2" alt="gameimg" data-aos="zoom-out" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="s-locations">
        <div className="container">
          <div className="flex gap-1">
            <div className="w-50" data-aos="fade-right">
              <img src="/images/misc/server.webp" className="img-fluid mb-sm-30 wow fadeIn" alt="" />
            </div>

            <div className="w-50 gap-1" data-aos="fade-left">
              <div className="subtitle mb-1">Server locations</div>
              <h2 className="title"><span className="text-gradient">25</span> servers available worldwide for your
                game.</h2>
              <p className="mt-1">Our collection of game server hosting options encompasses the most in-demand
                platforms of today. Within our offerings, you'll discover an extensive array of specialized
                tools and features tailored to each game, all of which
                we diligently keep up to date in sync with game and mod updates.</p>

              <ul className="de-server mt-1">
                <li>London, England</li>
                <li>Paris, France</li>
                <li>Frankut, Germany</li>
                <li>Amsterdam, Netherlands</li>
                <li>Stockholm, Sweden</li>
                <li>Helsinki, Finland</li>
                <li>Los Angeles, USA</li>
                <li><a href="/">View all available servers</a></li>
              </ul>

            </div>
          </div>
        </div>
      </section>
      <section className="section upcoming" aria-labelledby="upcoming-label" id="tournament">
        <div className="de-gradient-edge-top"></div>
        <div className="de-gradient-edge-bottom"></div>
        <div className="container">
          <div className="upcoming_cards_sec">
            <p className="section-subtitle" data-aos="fade-up" id="upcoming-label" >
              Upcoming Matches
            </p>

            <h2 className="section-title" data-aos="fade-up">
              Battles Extreme <br /> Masters <span>Tournament</span>
            </h2>

            <p className="section-text" >
              Our success in creating business solutions is due in large part to our talented and highly committed team.
            </p>

            <ol className="upcoming-list">

              <li className="upcoming-item">

                <div className="upcoming-card left has-before revealed" data-aos="fade-right">

                  <img src="/images/team-logo-1.png" width="86" height="81" loading="lazy" alt="Purple Death Cadets" className="card-banner" />

                  <h3 className="card-title">Purple Death Cadets</h3>

                  <div className="card-meta">Group 04 | Match 06th</div>

                </div>

                <div className="upcoming-time revealed" data-aos="fade-up">
                  <time className="time" dateTime="10:00">10:00</time>

                  <time className="date" dateTime="2022-05-25">25TH May 2024</time>

                  <div className="social-wrapper">
                    <a href="#" className="social-link">
                      <IoLogoYoutube />
                    </a>

                    <a href="#" className="social-link">
                      <FaTwitch />
                    </a>
                  </div>
                </div>

                <div className="upcoming-card right has-before revealed" data-aos="fade-left">

                  <img src="/images/team-logo-2.png" width="86" height="81" loading="lazy" alt="Trigger Brain Squad" className="card-banner" />

                  <h3 className="h3 card-title">Trigger Brain Squad</h3>

                  <div className="card-meta">Group 04 | Match 06th</div>

                </div>

              </li>

              <li className="upcoming-item">

                <div className="upcoming-card left has-before revealed" data-aos="fade-right">

                  <img src="/images/team-logo-3.png" width="86" height="81" loading="lazy" alt="The Black Hat Hackers" className="card-banner" />

                  <h3 className="h3 card-title">The Black Hat Hackers</h3>

                  <div className="card-meta">Group 05 | Match 02nd</div>

                </div>

                <div className="upcoming-time revealed" data-aos="fade-up">
                  <time className="time" dateTime="12:30">12:30</time>

                  <time className="date" dateTime="2024-01-10">10TH Jan 2024</time>

                  <div className="social-wrapper">
                    <a href="#" className="social-link">
                      <IoLogoYoutube />
                    </a>

                    <a href="#" className="social-link">
                      <FaTwitch />
                    </a>
                  </div>
                </div>

                <div className="upcoming-card right has-before revealed" data-aos="fade-left">

                  <img src="/images/team-logo-4.png" width="86" height="81" loading="lazy" alt="Your Worst Nightmare" className="card-banner" />

                  <h3 className="h3 card-title">Your Worst Nightmare</h3>

                  <div className="card-meta">Group 05 | Match 02nd</div>

                </div>

              </li>

              <li className="upcoming-item">

                <div className="upcoming-card left has-before revealed" data-aos="fade-right">

                  <img src="/images/team-logo-5.png" width="86" height="81" loading="lazy" alt="Witches And Quizards" className="card-banner" />

                  <h3 className="h3 card-title">Witches And Quizards</h3>

                  <div className="card-meta">Group 02 | Match 03rd</div>

                </div>

                <div className="upcoming-time revealed" data-aos="fade-up">
                  <time className="time" dateTime="04:20">04:20</time>

                  <time className="date" dateTime="2024-12-15">15th Dec 2024</time>

                  <div className="social-wrapper">
                    <a href="#" className="social-link">
                      <IoLogoYoutube />
                    </a>

                    <a href="#" className="social-link">
                      <FaTwitch />
                    </a>
                  </div>
                </div>

                <div className="upcoming-card right has-before revealed" data-aos="fade-left">

                  <img src="/images/team-logo-6.png" width="86" height="81" loading="lazy" alt="Resting Bitch Faces" className="card-banner" />

                  <h3 className="h3 card-title">Resting Bitch Faces</h3>

                  <div className="card-meta">Group 02 | Match 03rd</div>

                </div>

              </li>

            </ol>
          </div>


        </div>
      </section>
      <section className="jarallax">
        <div className="de-gradient-edge-top"></div>
        <div className="de-gradient-edge-bottom"></div>
        <div className="container mt-3 game-cards">
          <div className="flex flex-sb">
            <div>
              <div className="subtitle" data-aos="fade-right">Most complete</div>
              <h2 className="title mt-15" data-aos="fade-left">Game Collection</h2>
            </div>
            <div data-aos="fade-left">
              <a className="btn_2" href="game-server-1.html">View all games</a>
            </div>
          </div>
          <div className="flex flex-wrap flex-sb g-cards">
            <div className="gallery-item" data-aos="zoom-in-down" data-aos-duration="1500">
              <div className="d-overlay">
                <div className="d-label">
                  20% OFF
                </div>
                <div className="d-text">
                  <h4>Call of Duty</h4>
                  <p>Starting at <span className="price">Ksh14.99</span></p>
                  <a className="btn_2 w-100" href="pricing-table-one.html">Book Now</a>
                </div>
              </div>
              <img src="https://upload.wikimedia.org/wikipedia/en/1/18/Call_of_Duty_WWII_Cover_Art.jpg" className="img-fluid" alt="" />
            </div>

            <div className="gallery-item" data-aos="zoom-in-down" data-aos-duration="1800">
              <div className="d-overlay">
                <div className="d-label">
                  20% OFF
                </div>
                <div className="d-text">
                  <h4>FREE FIRE</h4>
                  <p>Starting at <span className="price">Ksh14.99</span></p>
                  <a className="btn_2 w-100" href="pricing-table-one.html">Book Now</a>
                </div>
              </div>
              <img src="https://m.media-amazon.com/images/M/MV5BM2U5ZTIxMzUtMmQ5MC00YTdhLThjOWYtODUzNDQ0MThmMmQ4XkEyXkFqcGdeQXVyNzg5OTk2OA@@._V1_.jpg" className="img-fluid " alt="" />
            </div>

            <div className="gallery-item" data-aos="zoom-in-down" data-aos-duration="2000">
              <div className="d-overlay">
                <div className="d-label">
                  20% OFF
                </div>
                <div className="d-text">
                  <h4>PUBG Mobile</h4>
                  <p>Starting at <span className="price">Ksh14.99</span></p>
                  <a className="btn_2 w-100" href="pricing-table-one.html">Book Now</a>
                </div>
              </div>
              <img src="https://images.g2a.com/newlayout/323x433/1x1x0/74e66c9db9fc/5f60934346177c244b47c552" className="img-fluid " alt="" />
            </div>

            <div className="gallery-item" data-aos="zoom-in-down" data-aos-duration="2200">
              <div className="d-overlay">
                <div className="d-label">
                  20% OFF
                </div>
                <div className="d-text">
                  <h4>BLOODSTRIKE</h4>
                  <p>Starting at <span className="price">Ksh14.99</span></p>
                  <a className="btn_2 w-100" href="pricing-table-one.html">Book Now</a>
                </div>
              </div>
              <img src="/images/covers/bloodstrike.jpg" className="img-fluid " alt="" />
            </div>

            <div className="gallery-item" data-aos="fade-right">
              <div className="d-overlay">
                <div className="d-label">
                  20% OFF
                </div>
                <div className="d-text">
                  <h4>Galactic Odyssey</h4>
                  <p>Starting at <span className="price">Ksh14.99</span></p>
                  <a className="btn_2 w-100" href="pricing-table-one.html">Book Now</a>
                </div>
              </div>
              <img src="/images/covers/5.webp" className="img-fluid " alt="" />
            </div>

            <div className="gallery-item" data-aos="fade-right">
              <div className="d-overlay">
                <div className="d-label">
                  20% OFF
                </div>
                <div className="d-text">
                  <h4>Warfare Legends</h4>
                  <p>Starting at <span className="price">Ksh14.99</span></p>
                  <a className="btn_2 w-100" href="pricing-table-one.html">Book Now</a>
                </div>
              </div>
              <img src="/images/covers/6.webp" className="img-fluid " alt="" />
            </div>

            <div className="gallery-item" data-aos="fade-right" >
              <div className="d-overlay">
                <div className="d-label">
                  20% OFF
                </div>
                <div className="d-text">
                  <h4>Raceway Revolution</h4>
                  <p>Starting at <span className="price">Ksh14.99</span></p>
                  <a className="btn_2 w-100" href="pricing-table-one.html">Book Now</a>
                </div>
              </div>
              <img src="/images/covers/7.webp" className="img-fluid " alt="" />
            </div>

            <div className="gallery-item sandbox" data-aos="fade-right">
              <div className="d-overlay">
                <div className="d-label">
                  20% OFF
                </div>
                <div className="d-text">
                  <h4>Starborne Odyssey</h4>
                  <p>Starting at <span className="price">Ksh14.99</span></p>
                  <a className="btn_2 w-100" href="pricing-table-one.html">Book Now</a>
                </div>
              </div>
              <img src="/images/covers/8.webp" className="img-fluid" alt="" />
            </div>

          </div>
        </div>
      </section>
      <section className="prize_pool">
        <div className="de-gradient-edge-top"></div>
        <div className="de-gradient-edge-bottom"></div>
        <div className="container">
          <h2 data-aos="fade-up">TOTAL PRIZEPOOL</h2>
          <h1 data-aos="fade-up">Ksh75,000</h1>
          <div className="prize_sec">
            <div className="prize_data" data-aos="fade-up">
              <h4>1ST PLACE</h4>
              <h3>Ksh28,000</h3>
            </div>
            <div className="second_t_prize flex flex-ar">
              <div className="prize_data" data-aos="fade-right">
                <h4>2ND PLACE</h4>
                <h3>Ksh18,000</h3>
              </div>
              <div className="prize_data" data-aos="fade-left">
                <h4>3RD PLACE</h4>
                <h3>Ksh12,000</h3>
              </div>
            </div>
            <div className="second_t_prize flex flex-center gap-3" data-aos="fade-up">
              <div className="prize_data">
                <h4>4TH PLACE</h4>
                <h3>Ksh8,000</h3>
              </div>
              <div className="prize_data">
                <h4>5TH PLACE</h4>
                <h3>Ksh4,000</h3>
              </div>
            </div>
            <div className="tourmvp" data-aos="fade-up">TOURNAMENT MVP : Ksh5000</div>
           
          </div>
        </div>

      </section>
      <section className="anyquestion">
        <div className="container">
          <div className="flex flex-col flex-left flex-wrap">
            <div className="w-100" data-aos="zoom-in-left">
              <div className="subtitle mb-1">Do you have</div>
              <h2 className="title mt-1">Any questions?</h2>
            </div>
            <div className="flex mt-15 gap-15" id="accordionContainer">
              <div className="w-50">
                <div className="accordion-section" data-aos="fade-up">
                  <div className="accordion-section-title" onClick={() => toggleAccordion('section1')} >
                    <div className="accordion-header" >
                      How to Join Tournaments?
                    </div>
                    <div className={`accordion-section-content Ksh{activeSection === 'section1' && 'active'}`} id="section1" >
                      <p>Game hosting refers to the process of renting or setting up servers to run
                        multiplayer online games. These servers allow players to connect and play
                        together in the same game world.</p>
                    </div>
                  </div>
                  <div className="accordion-section-title" onClick={() => toggleAccordion('section2')}>
                    <div className="accordion-header" >
                      Why do I need game hosting?
                    </div>
                    <div className={`accordion-section-content Ksh{activeSection === 'section2' && 'active'}`} id="section2">
                      <p>Game hosting is essential for multiplayer gaming. It provides a dedicated
                        server
                        where players can join, ensuring a smooth and lag-free gaming experience. It
                        also allows you to customize game settings and mods.</p>
                    </div>
                  </div>
                  <div className="accordion-section-title" onClick={() => toggleAccordion('section3')}>
                    <div className="accordion-header">
                      How do I choose a game hosting provider?
                    </div>
                    <div className={`accordion-section-content Ksh{activeSection === 'section3' && 'active'}`} id="section3">
                      <p>Consider factors like server location, performance, scalability, customer
                        support, and price when choosing a game hosting provider. Read reviews and
                        ask
                        for recommendations from fellow gamers.</p>
                    </div>
                  </div>
                  <div className="accordion-section-title" onClick={() => toggleAccordion('section4')}>
                    <div className="accordion-header">
                      What types of games can I host?
                    </div>
                    <div className={`accordion-section-content Ksh{activeSection === 'section4' && 'active'}`} id="section4">
                      <p>You can host various types of games, including first-person shooters,
                        role-playing games, survival games, strategy games, and more. The type of
                        game
                        hosting you need depends on the game's requirements.</p>
                    </div>
                  </div>
                  <div className="accordion-section-title" onClick={() => toggleAccordion('section5')}>
                    <div className="accordion-header">
                      What is server latency or ping?
                    </div>
                    <div className={`accordion-section-content Ksh{activeSection === 'section5' && 'active'}`} id="section5">
                      <p>Server latency or ping measures the time it takes for data to travel between
                        your
                        computer and the game server. Lower ping values indicate better
                        responsiveness
                        and less lag.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-50">
                <div className="accordion-section">
                  <div className="accordion-section" data-aos="fade-down">
                    <div className="accordion-section-title" onClick={() => toggleAccordion('section6')}>
                      <div className="accordion-header">
                        How do I manage a game server?
                      </div>
                      <div className={`accordion-section-content Ksh{activeSection === 'section6' && 'active'}`} id="section6">
                        <p>Game server management varies depending on the hosting provider and game
                          type.
                          Typically, you'll have access to a control panel or command-line
                          interface to
                          configure settings, mods, and player access.</p>
                      </div>
                    </div>
                    <div className="accordion-section-title" onClick={() => toggleAccordion('section7')}>
                      <div className="accordion-header">
                        Can I run mods on my game server?
                      </div>
                      <div className={`accordion-section-content Ksh{activeSection === 'section7' && 'active'}`} id="section7">
                        <p>Yes, many game hosting providers support mods. You can install and manage
                          mods to
                          enhance gameplay or customize the game to your liking.</p>
                      </div>
                    </div>
                    <div className="accordion-section-title" onClick={() => toggleAccordion('section8')}>
                      <div className="accordion-header">
                        What is DDoS protection, and do I need it?
                      </div>
                      <div className={`accordion-section-content Ksh{activeSection === 'section8' && 'active'}`} id="section8">
                        <p>DDoS (Distributed Denial of Service) protection helps defend your game
                          server
                          from malicious attacks that could disrupt gameplay. It's essential for
                          maintaining server stability, especially for popular games.</p>
                      </div>
                    </div>
                    <div className="accordion-section-title" onClick={() => toggleAccordion('section9')}>
                      <div className="accordion-header">
                        How much does game hosting cost?
                      </div>
                      <div className={`accordion-section-content Ksh{activeSection === 'section9' && 'active'}`} id="section9">
                        <p>Game hosting costs vary depending on the provider, server type, and game.
                          Prices
                          can range from a few dollars per month for small servers to hundreds for
                          high-performance dedicated servers.</p>
                      </div>
                    </div>
                    <div className="accordion-section-title" onClick={() => toggleAccordion('section10')}>
                      <div className="accordion-header">
                        Is there 24/7 customer support?
                      </div>
                      <div className={`accordion-section-content Ksh{activeSection === 'section10' && 'active'}`} id="section10">
                        <p>Many reputable game hosting providers offer 24/7 customer support to
                          assist with
                          technical issues and server management.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>
      <section className="downloadnow">
        <div className="container">
          <div className="donwloadbg flex p-relative" >
            <div className="w-50" data-aos="fade-up">
              <div className="subtitle mb-1">Download now</div>
              <h2 className="title mb-1">Manage your server from mobile device</h2>
              <p className="mb-1">Enim sit laborum enim ut in excepteur aliqua consequat est ut aliquip nostrud
                sunt
                deserunt consequat fugiat adipisicing minim aliquip do adipisicing cupidatat esse ut
                irure incididunt ullamco dolor laboris anim
                ea do ut anim.</p>
              <a href="download.html"><img src="/images/misc/download-appstore.webp" alt="download" /></a>&nbsp;
              <a href="download.html"><img src="/images/misc/download-playstore.webp" alt="download" /></a>
            </div>

            <img src="/images/misc/man-with-phone.webp" className="dw-img" alt="" data-aos="zoom-out" />
          </div>
        </div>
      </section>
      <section className="paymentmethods">
        <div className="container">
          <div className="flex flex-sb">
            <div data-aos="fade-right">
              <div className="subtitle mb-1">Payment Methods</div>
              <h2 className="title">We accept</h2>
            </div>
            <div data-aos="fade-left">
              <div className="flex gap-15">
                <div className="py-img" data-bgcolor="rgba(255, 255, 255, .05)">
                  <img src="/images/payments/visa.webp" className="img-fluid" alt="" />
                </div>

                <div className="py-img" data-bgcolor="rgba(255, 255, 255, .05)">
                  <img src="/images/payments/mastercard.webp" className="img-fluid" alt="" />
                </div>

                <div className="py-img" data-bgcolor="rgba(255, 255, 255, .05)">
                  <img src="/images/payments/paypal.webp" className="img-fluid" alt="" />
                </div>

                <div className="py-img" data-bgcolor="rgba(255, 255, 255, .05)">
                  <img src="/images/payments/skrill.webp" className="img-fluid" alt="" />
                </div>

                <div className="py-img" data-bgcolor="rgba(255, 255, 255, .05)">
                  <img src="/images/payments/jcb.webp" className="img-fluid" alt="" />
                </div>

                <div className="py-img" data-bgcolor="rgba(255, 255, 255, .05)">
                  <img src="/images/payments/american-express.webp" className="img-fluid" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section >
    </>
  );
}