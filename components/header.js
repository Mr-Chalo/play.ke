import Link from "next/link";
import { IoSearchOutline } from "react-icons/io5";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaGooglePlusG } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitch } from "react-icons/fa";
import { useState, useEffect, useRef } from 'react';
import { FaBars } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";

export default function Header() {

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isDropdownOpen2, setIsDropdownOpen2] = useState(false);
    const dropdownRef = useRef(null);
    const dropdownRef2 = useRef(null); // New ref for the second dropdown

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
        setIsDropdownOpen2(false); // Close the second dropdown when the first one is clicked
    };

    const toggleDropdown2 = () => {
        setIsDropdownOpen2(!isDropdownOpen2);
        setIsDropdownOpen(false); // Close the first dropdown when the second one is clicked
    };

    const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setIsDropdownOpen(false);
        }
        if (dropdownRef2.current && !dropdownRef2.current.contains(event.target)) {
            setIsDropdownOpen2(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // mobile menu state

    const [mobile, setMobile] = useState(false);

    const mobileOpen = () => {
        setMobile(!mobile);
    }
    const mobileClose = () => {
        setMobile(!mobile);
    }

    return <>

        <header>
            <nav className="container">
                <div className="nav1 flex">
                    <div className="icons flex">
                        <IoSearchOutline />
                        <FaFacebookF />
                        <FaTwitter />
                        <FaGooglePlusG />
                        <FaYoutube />
                        <FaInstagram />
                        <FaTwitch />
                    </div>
                    <div className="lsbtn flex">
                        <Link href="/auth/login"><button>LOGIN</button></Link>
                        <Link href="/auth/signup"><button>SIGN UP</button></Link>
                    </div>
                </div>
                <div className="mainnav flex">
                    <div className="logo">
                        <h1><img src="/images/logo.png" alt="logo" /></h1>
                    </div>
                    <div className="navlist">
                        <ul className="flex">
                            <li><Link href="/" className="active">Home</Link></li>
                            <li><Link href="/news/">News</Link></li>
                            <li className="dropdown_games"  onClick={toggleDropdown}>
                                <Link href="#">Games</Link>
                                {isDropdownOpen && (
                                    <ul>
                                        <li><Link href="/commingsoon">Call of Duty</Link></li>
                                        <li><Link href="/commingsoon">PUBG Mobile</Link></li>
                                        <li><Link href="/commingsoon">FREE FIRE</Link></li>
                                        <li><Link href="/commingsoon">BLOODSTRIKE</Link></li>
                                    </ul>
                                )}
                            </li>
                            <li className="dropdown_games"  onClick={toggleDropdown2}>
                                <Link href="#">Tournaments</Link>
                                {isDropdownOpen2 && (
                                    <ul>
                                        <li><Link href="/commingsoon/">Call of Duty</Link></li>
                                        <li><Link href="/commingsoon/">PUBG Mobile</Link></li>
                                        <li><Link href="/commingsoon/">FREE FIRE</Link></li>
                                        <li><Link href="/commingsoon/">BLOODSTRIKE</Link></li>
                                    </ul>
                                )}
                            </li>
                            <li><Link href="/community/">Community</Link></li>
                            <li><Link href="/contact/">Contact</Link></li>
                        </ul>
                    </div>
                    <div className="mobilemenubar">
                        <FaBars onClick={mobileOpen} />
                    </div>

                </div>
            </nav>
            <div className={mobile ? "navlistmobile active" : 'navlistmobile'}>
                <div className="flex flex-sb mobilebarlogo">
                    <h1><img src="/images/logo.png" alt="logo" /></h1>
                    <IoClose onClick={mobileClose} />
                </div>
                <ul className="flex flex-col flex-left gap-1 mt-2"  >
                    <li><Link href="/" className="active" onClick={mobileClose}>Home</Link></li>
                    <li><Link href="/news/" onClick={mobileClose}>News</Link></li>
                    <li className="dropdown_gamesmobile" ref={dropdownRef} onClick={toggleDropdown}>
                        <Link href="#">Games</Link>
                        {isDropdownOpen && (
                            <ul onClick={mobileClose}>
                                <li><Link href="/commingsoon/">Call of Duty</Link></li>
                                <li><Link href="/commingsoon/">PUBG Mobile</Link></li>
                                <li><Link href="/commingsoon/">FREE FIRE</Link></li>
                                <li><Link href="/commingsoon/">BLOODSTRIKE</Link></li>
                            </ul>
                        )}
                    </li>
                    <li className="dropdown_gamesmobile" ref={dropdownRef2} onClick={toggleDropdown2}>
                        <Link href="#">Tournaments</Link>
                        {isDropdownOpen2 && (
                            <ul onClick={mobileClose}>
                                <li><Link href="/commingsoon/">Call of Duty</Link></li>
                                <li><Link href="/commingsoon/">PUBG Mobile</Link></li>
                                <li><Link href="/commingsoon/">FREE FIRE</Link></li>
                                <li><Link href="/commingsoon/">BLOODSTRIKE</Link></li>
                            </ul>
                        )}
                    </li>
                    <li><Link href="/community/">Community</Link></li>
                    <li><Link href="/contact/">Contact</Link></li>
                </ul>
            </div>
        </header>
    </>
}