import Head from "next/head";
import Aoslayout from "@/components/Aoslayout";
import InstallApp from "@/components/InstallApp";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import TopLoadingLine from "@/components/TopLoadingLine";
import "@/styles/globals.css";
import "@/styles/booking.css";

export default function App({ Component, pageProps }) {
  return <>
    <Head>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
    </Head>
    <SiteHeader />
    <main>
      <TopLoadingLine />
      <Aoslayout>
        <Component {...pageProps} />
      </Aoslayout>
    </main>
    <SiteFooter />
    <InstallApp />
  </>
}
