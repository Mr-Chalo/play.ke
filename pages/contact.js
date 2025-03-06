import Head from "next/head";

export default function Contact() {
    return <>
        <Head>
            <title>Contact Us</title>
        </Head>
        <div className="contact_page">
            <div className="top_contact">
                <div className="container">
                    <div className="w-100" data-aos="fade-right">
                        <div className="subtitle mtb-1" >Do you have</div>
                        <h2 className="title mb-1">Any questions?</h2>
                    </div>
                </div>
                <div className="de-gradient-edge-bottom"></div>
            </div>
            <div className="contact_us_form">
                <div className="container contact_form">
                    <p>If you got any questions, Please do not hesitate to send us a message.</p>
                    <form>
                        <div className="left_contact">
                            <div className="login_input" data-aos="fade-right">
                                <label htmlFor="name">Name:</label>
                                <input type="text" name='name' placeHolder="Your Name" required />
                            </div>
                            <div className="login_input" data-aos="fade-right">
                                <label htmlFor="email">Email:</label>
                                <input type="email" name='email' placeHolder="Your Email" required />
                            </div>
                            <div className="login_input" data-aos="fade-right">
                                <label htmlFor="phone">Phone:</label>
                                <input type="text" name='phone' placeHolder="Your Phone" required />
                            </div>
                            <div className="login_button">
                                <button type="submit">SEND MESSAGE</button>
                            </div>
                        </div>
                        <div className="right_textara_contact" data-aos="fade-left">
                            <label htmlFor="message" >Message:</label>
                            <textarea name="message" placeHolder="Meassage" cols="30" rows="10" required></textarea>
                        </div>

                    </form>
                </div>
            </div>

        </div>
    </>
}