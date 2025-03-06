import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaDiscord } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";

export default function Footer() {
    return <>
        <footer>
            <div className="container">
                <div className="flex gap-2 flex-left">
                    <div className="w-33">
                        <img src="/images/logo.png" alt="" data-aos="fade-right" />
                        <p className="mt-1">Lorem ipsum culpa tempor tempor eu laboris adipisicing sunt excepteur enim laborum
                            officia
                            eiusmod laborum sint do aliqua incididunt est aute deserunt in elit non sed ut velit ullamco
                            aliquip. Nulla cupidatat elit amet sed labore
                            ut et consequat nostrud laboris aliqua ex est fugiat quis aliqua duis quis esse dolor laboris
                            non duis sunt.</p>
                    </div>
                    <div className="w-33">
                        <div className="flex flex-left gap-2">
                            <div className="w-66">
                                <div className="widget">
                                    <h5 className="mb-1">Game Server</h5>
                                    <ul>
                                        <li><a href="#">Thunder and City</a></li>
                                        <li><a href="#">Mystic Racing Z</a></li>
                                        <li><a href="#">Silent Wrath</a></li>
                                        <li><a href="#">Funk Dungeon</a></li>
                                        <li><a href="#">Galactic Oddsey</a></li>
                                        <li><a href="#">Warfare Legend</a></li>
                                    </ul>
                                </div>
                            </div>
                            <div className="w-66">
                                <div className="widget">
                                    <h5 className="mb-1">Pages</h5>
                                    <ul>
                                        <li><a href="#">Game Server</a></li>
                                        <li><a href="#">Knowledgebase</a></li>
                                        <li><a href="#">About Us</a></li>
                                        <li><a href="#">Affliates</a></li>
                                        <li><a href="#">Locations</a></li>
                                        <li><a href="#">News</a></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-33">
                        <div className="widget">
                            <h5 className="mb-1">Newsletter</h5>
                            <form action="blank.php" className="form-dark" id="form_subscribe" method="post"
                                name="form_subscribe" data-aos="fade-left">
                                <div className="text-center">
                                    <input className="form-control" id="txt_subscribe" name="txt_subscribe"
                                        placeholder="enter your email" type="text" />
                                    <button type="submit" className="btn_2 p-absolute">$</button>
                                </div>
                            </form>
                            <small>Your email is safe with us. We don't spam.</small>
                            <div className="widget mt-2">
                                <h5>Follow Us on</h5>
                                <div className="social-icons flex gap-1 mt-1">
                                    <a href="#"><i><FaFacebookF /></i></a>
                                    <a href="#"><i><FaTwitter /></i></a>
                                    <a href="#"><i><FaDiscord /></i></a>
                                    <a href="#"><i><FaTiktok /></i></a>
                                    <a href="#"><i><FaYoutube /></i></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="subfooter">
                <div className="container">
                    <div className="flex flex-sb">
                        <div>
                            Copyright &copy; 2023 - Playhost by VBM Coder
                        </div>
                        <ul className="menu-simple flex gap-2">
                            <li><a href="#">Terms &amp; Conditions</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    </>
}