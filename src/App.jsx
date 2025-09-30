import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./components/header";
import Heroes from "./components/heroes";
import Features from "./components/features";
import Pricing from "./components/pricing";
import Footer from "./components/footer";
import Album from "./components/album";

function App() {
  return (
    <>
      <Header />
      <Heroes />
      <Features />
      <Album />
      <Pricing />
      <Footer />
    </>
  );
}

export default App;
