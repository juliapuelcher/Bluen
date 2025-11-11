import React, { useEffect, useRef, useState } from "react";
import "./corredor.css";
import { FaBars, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa";

export default function App() {
  const carouselRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemScrollDuration = 5000;
  const autoScrollRef = useRef(null);

  const items = [
    {
      img: "./imagens/corre1.png",
      title: "Entrada Contemporânea",
      desc: "Hall moderno e iluminado, com espelho circular e detalhes em azul que trazem equilíbrio e sofisticação.",
    },
    {
      img: "./imagens/corre2.png",
      title: "Elegância em Azul",
      desc: "Ambiente em tons de azul e cinza, com tapete geométrico e decoração artística que reforçam o estilo e a harmonia.",
    },
    {
      img: "./imagens/corre3.png",
      title: "Minimalismo e Natureza",
      desc: "Espaço clean integrado ao jardim, com móveis lineares e toques de azul que destacam leveza e elegância.",
    },
  ];

  // Função para calcular largura total de um item
  const getItemFullWidth = () => {
    const carousel = carouselRef.current;
    const item = carousel?.querySelector(".carousel-item");
    if (!item) return 0;
    const itemWidth = item.getBoundingClientRect().width;
    const gapValue = parseFloat(getComputedStyle(carousel).getPropertyValue("gap")) || 0;
    return itemWidth + gapValue;
  };

  const updateCarousel = () => {
    const carousel = carouselRef.current;
    if (carousel) {
      const offset = -currentIndex * getItemFullWidth();
      carousel.style.transform = `translateX(${offset}px)`;
    }
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= items.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const startAutoScroll = () => {
    clearInterval(autoScrollRef.current);
    if (window.innerWidth > 768) {
      autoScrollRef.current = setInterval(nextSlide, itemScrollDuration);
    }
  };

  // Efeitos de montagem
  useEffect(() => {
    updateCarousel();
  }, [currentIndex]);

  useEffect(() => {
    startAutoScroll();
    window.addEventListener("resize", () => {
      updateCarousel();
      startAutoScroll();
    });
    return () => clearInterval(autoScrollRef.current);
  }, []);

  return (
    <div className="App">
      {/* HEADER */}
      <header className="main-header">
        <nav className="navbar">
          <div className="logo">BLUEN</div>
          <ul className="nav-links">
            <li><a href="#">SERVIÇOS</a></li>
            <li><a href="#">PROJETOS</a></li>
            <li><a href="#">CONTATE-NOS</a></li>
          </ul>
          <div className="menu-toggle">
            <FaBars />
          </div>
        </nav>

        <div className="hero-content">
          <p className="project-tag">PROJETO EM DESTAQUE</p>
          <h1 className="hero-title">Corredor</h1>
        </div>
      </header>

      {/* CARROSSEL */}
      <section className="projects-carousel-section">
        <div className="carousel-header">
          <h2 className="section-title">Nossos Projetos de Corredor</h2>
          <a href="#" className="btn-ver-tudo">VER TUDO</a>
        </div>

        <div className="carousel-container">
          <button className="nav-btn prev-btn" onClick={prevSlide} aria-label="Anterior">
            <FaChevronLeft />
          </button>

          <div className="project-carousel" id="projectCarousel" ref={carouselRef}>
            {items.map((item, index) => (
              <div className="carousel-item" key={index}>
                <img src={item.img} alt={item.title} />
                <div className="project-info">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="nav-btn next-btn" onClick={nextSlide} aria-label="Próximo">
            <FaChevronRight />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer-bluen">
        <div className="footer-grid">
          <div className="col-info">
            <h2>BLUEN</h2>
            <h3>SOBRE NÓS</h3>
            <p>
              Na Bluen, acreditamos que cada espaço conta uma história — e a nossa missão é ajudar você a contá-la da melhor forma.
              Combinamos design inteligente, funcionalidade e estética para criar ambientes que refletem quem você é e como você vive.
              Seja transformando lares ou repensando espaços de trabalho, nosso foco é unir beleza, conforto e propósito em cada projeto.
              Bluen — design que inspira, transforma e acolhe.
            </p>
          </div>

          <div className="col-social col-separator">
            <h3>NOS SIGA</h3>
            <ul>
              <li><a href="#"><FaInstagram /> @bluen</a></li>
              <li><a href="#"><FaFacebookF /> @bluenbook</a></li>
              <li><a href="#"><FaLinkedinIn /> @bluein</a></li>
              <li><a href="#"><FaYoutube /> @blueen</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
