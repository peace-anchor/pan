import Image from "next/image";
import Header from "@/components/frontpage/Header";
import Hero from "@/components/frontpage/Hero";
import Footer from "@/components/frontpage/Footer";
import About from "@/components/frontpage/About";


export default function Home() {
  return (
    <>
    <Header/>
    <Hero/>
    <About/>
    <Footer/>
    </>
  );
}
