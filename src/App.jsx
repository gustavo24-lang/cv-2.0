import React from "react";
import yo from "./assets/yo.jpg";
import Instagram from "./assets/instagram.png";
import Cursos from "./Cursos";
function Header() {
  return (
    <div>
    <header className="text-center pt-10 pb-1">
      <img
        src={yo}
        alt="Mi foto"
        className="mx-auto w-40 sm:w-52 md:w-64 rounded-2xl shadow-lg hover:scale-105 transition-transform"
      />
      <div className="mt-6 flex items-center justify-center">
        <div className="flex items-center space-x-2 border-2 border-white rounded-2xl px-3 py-1 hover:scale-105 transition-transform">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white cursor-crosshair">
            Gustavo Leal
          </h1>
          <img
            src="https://img.icons8.com/color/48/instagram-verification-badge.png"
            alt="Verificado"
            className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6"
          />
        </div>
      </div>
      <p className="cursor-crosshair mt-4 font-bold text-white text-lg sm:text-xl hover:scale-105 transition-transform inline-block">
        Links de contacto
      </p>
      <div className="flex justify-center flex-wrap gap-4 mt-4">
        <a href="https://www.instagram.com/_.gustyezequiel._/">
          <div className="bg-white rounded-full w-10 h-10 sm:w-12 sm:h-12 hover:scale-110 transition-transform p-1">
            <img className="rounded-full" src={Instagram} alt="Instagram" />
          </div>
        </a>
        <a href="mailto:lealgustavoezequiel@gmail.com">
          <div className="bg-white rounded-full w-10 h-10 sm:w-12 sm:h-12 hover:scale-110 transition-transform p-2">
            <img
              src="https://img.icons8.com/color/48/gmail-new.png"
              alt="Gmail"
            />
          </div>
        </a>
        <a href="https://github.com/gustavo24-lang">
          <div className="bg-white rounded-full w-10 h-10 sm:w-12 sm:h-12 hover:scale-110 transition-transform p-2">
            <img
              src="https://img.icons8.com/ios-filled/50/github.png"
              alt="GitHub"
            />
          </div>
        </a>
        <a href="https://www.linkedin.com/feed/?trk=guest_homepage-basic_google-one-tap-submit">
          <div className="bg-white rounded-full w-10 h-10 sm:w-12 sm:h-12 hover:scale-110 transition-transform p-2">
            <img
              src="https://img.icons8.com/fluency/48/linkedin.png"
              alt="LinkedIn"
            />
          </div>
        </a>
      </div>
    </header>
    <Cursos className="-mt-4"/>
    </div>
  );
}

export default Header;
