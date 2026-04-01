"use client"

import Header from "@/components/frontpage/Header";
import Hero from "@/components/frontpage/Hero";
import Footer from "@/components/frontpage/Footer";
import Body from "@/components/frontpage/Body";
import News from "@/components/frontpage/News";

export default function Home() {
  return (
    <>
    <Header/>
    <Hero/>
    <News/>
    <Body/>
    <Footer/>
    </>
  );
}