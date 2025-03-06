import Aoslayout from "@/components/Aoslayout";
import Footer from "@/components/Footer";
import TopLoadingLine from "@/components/TopLoadingLine";
import Header from "@/components/header";
import "@/styles/globals.css";

export default function App({ Component, pageProps }) {
  return <>
    <Header />
    <main>
      <TopLoadingLine />
      <Aoslayout>
        <Component {...pageProps} />
      </Aoslayout>
    </main>
    <Footer />
  </>
}
