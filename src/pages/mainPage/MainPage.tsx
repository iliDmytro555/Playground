import React from "react";
import { Parallax } from "../../components/Parallax/Parallax";
import { Header } from "../../components/Header/Header";
import { Slider } from "../../components/Slider/Slider";

export const MainPage: React.FC = () => {
  return (
    <>
      <header>
        <Header />
      </header>
      <main>
        <Parallax />
        <Slider
          width={50}
          direction="horizontal"
          isCircular={false}
          delay={0}
        />
      </main>
    </>
  );
};
