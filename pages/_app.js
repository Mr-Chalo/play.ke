import Head from "next/head";
import Aoslayout from "@/components/Aoslayout";
import Footer from "@/components/Footer";
import InstallApp from "@/components/InstallApp";
import TopLoadingLine from "@/components/TopLoadingLine";
import Header from "@/components/header";
import "@/styles/globals.css";
import "@/styles/booking.css";
import "@/styles/theme.css";

export default function App({ Component, pageProps }) {
  return <>
    <Head>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
    </Head>
    <Header />
    <main>
      <TopLoadingLine />
      <Aoslayout>
        <Component {...pageProps} />
      </Aoslayout>
    </main>
    <Footer />
    <InstallApp />
  </>
}
