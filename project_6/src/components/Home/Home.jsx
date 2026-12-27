function Home() {
  return (
    <>
      <style>{`
        .app-content {
          height: 558px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding-bottom: 18px;
          box-sizing: border-box;
          background: #ffffff;
        }

        .hero-art {
          width: 470px;
          max-width: 75vw;
          height: 310px;
          display: block;
        }

        .hero-title {
          margin: 18px 0 0;
          color: #050505;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 52px;
          line-height: 1;
          font-weight: 700;
          text-align: center;
        }

        @media (max-width: 700px) {
          .app-content {
            height: 520px;
          }

          .hero-art {
            height: 270px;
          }

          .hero-title {
            font-size: 38px;
          }
        }
      `}</style>

      <main className="app-content">
        <svg className="hero-art" viewBox="0 0 520 330" role="img" aria-label="Person riding a bicycle beside a webpage">
          <g fill="none" stroke="#111" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="125" cy="266" r="57" />
            <circle cx="365" cy="266" r="57" />
            <path d="M125 266l85-103 52 103H125l48-61h119l73 61M210 163l37 103M258 266l107 0M163 205h48" />
            <path d="M267 266l62-96h58" />
            <path d="M329 170l38 8" />
          </g>
          <rect x="257" y="54" rx="18" width="238" height="205" fill="#fff" stroke="#111" strokeWidth="5" />
          <path d="M257 90h238M278 72h2M300 72h2M322 72h2" stroke="#111" strokeWidth="5" strokeLinecap="round" />
          <path d="M280 108h92v55h-92zM386 108h83M386 127h65M386 146h46" fill="none" stroke="#111" strokeWidth="4" />
          <path d="M280 108l92 55M372 108l-92 55" stroke="#111" strokeWidth="3" />
          <rect x="280" y="185" width="190" height="57" rx="5" fill="#ffd400" />
          <path d="M297 203h156M297 220h60M368 220h60M440 220h27" stroke="#fff" strokeWidth="5" />
          <g fill="#fff" stroke="#111" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="196" cy="110" r="22" />
            <path d="M177 128l-17 18 28 16 45 49-22 21-51-54-26-48z" />
            <path d="M181 161l51 18 27-1" />
            <path d="M232 179l-22 50M210 229l-11 37M210 229l45 37" />
          </g>
          <path d="M177 128l-25 53M152 181l35 1" fill="none" stroke="#111" strokeWidth="5" />
          <path d="M196 88c18 0 27 11 28 25M174 94c-10 2-17 10-18 21" fill="none" stroke="#111" strokeWidth="5" />
          <path d="M208 106h16M211 116h13" stroke="#111" strokeWidth="3" />
          <path d="M149 96l-34 5M123 80l-30 5" fill="none" stroke="#111" strokeWidth="5" />
        </svg>
        <h1 className="hero-title">Lorem Ipsum Yojo</h1>
      </main>
    </>
  );
}

export default Home;
