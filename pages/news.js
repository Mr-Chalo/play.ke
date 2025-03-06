import Head from "next/head";

export default function News() {
    return <>
    <Head>
        <title>Gaming News</title>
    </Head>
        <div className="news_page">
            <div className="top_news_title">
                <div className="container">
                    <div className="w-100" data-aos="fade-right">
                        <div className="subtitle mtb-1" >Latest From Us</div>
                        <h2 className="title mb-1">News & Promo</h2>
                    </div>
                </div>
                <div className="de-gradient-edge-bottom"></div>
            </div>
            <div className="news_cards_sec">
                <div className="container news_cards">
                    <div className="news_card" data-aos="fade-up">
                        <div className="news_card_img">
                            <img src="/images/slider/1.webp" alt="" />
                        </div>
                        <span>30.03.2024</span>
                        <h2>How to Protecting Your Online World</h2>
                        <p>Dolore officia sint incididunt non excepteur ea mollit commodo ut enim reprehenderit cupidatat labore ad laborum consectetur consequat...</p>
                    </div>
                    <div className="news_card" data-aos="fade-up">
                        <div className="news_card_img">
                            <img src="/images/slider/2.webp" alt="" />
                        </div>
                        <span>30.03.2024</span>
                        <h2>How to Protecting Your Online World</h2>
                        <p>Dolore officia sint incididunt non excepteur ea mollit commodo ut enim reprehenderit cupidatat labore ad laborum consectetur consequat...</p>
                    </div>
                    <div className="news_card" data-aos="fade-up">
                        <div className="news_card_img">
                            <img src="/images/slider/3.webp" alt="" />
                        </div>
                        <span>30.03.2024</span>
                        <h2>How to Protecting Your Online World</h2>
                        <p>Dolore officia sint incididunt non excepteur ea mollit commodo ut enim reprehenderit cupidatat labore ad laborum consectetur consequat...</p>
                    </div>
                    <div className="news_card" data-aos="fade-up">
                        <div className="news_card_img">
                            <img src="/images/slider/4.webp" alt="" />
                        </div>
                        <span>30.03.2024</span>
                        <h2>How to Protecting Your Online World</h2>
                        <p>Dolore officia sint incididunt non excepteur ea mollit commodo ut enim reprehenderit cupidatat labore ad laborum consectetur consequat...</p>
                    </div>
                    <div className="news_card" data-aos="fade-up">
                        <div className="news_card_img">
                            <img src="/images/slider/1.webp" alt="" />
                        </div>
                        <span>30.03.2024</span>
                        <h2>How to Protecting Your Online World</h2>
                        <p>Dolore officia sint incididunt non excepteur ea mollit commodo ut enim reprehenderit cupidatat labore ad laborum consectetur consequat...</p>
                    </div>
                    <div className="news_card" data-aos="fade-up">
                        <div className="news_card_img">
                            <img src="/images/slider/4.webp" alt="" />
                        </div>
                        <span>30.03.2024</span>
                        <h2>How to Protecting Your Online World</h2>
                        <p>Dolore officia sint incididunt non excepteur ea mollit commodo ut enim reprehenderit cupidatat labore ad laborum consectetur consequat...</p>
                    </div>
                </div>
            </div>
        </div>
    </>
}