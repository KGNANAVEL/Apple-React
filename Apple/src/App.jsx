import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/hero"; // ✅ Correct path/case
import Fooder from "./components/Fooder/fooder";

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Fooder />

    </>
  );
};

export default App;
