import React, { useEffect, useRef, useState } from "react";
import "./BluenPage.css";

const BluenPage = () => {
  const carouselRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const autoScrollInterval = useRef(null);

  const items = [
    {
      img: "./imagens/sala2.jpeg",
      title: "Design Moderno e Funcional",
      desc: "Um ambiente pensado para o conforto, utilizando paleta de cores neutras com toques vibrantes em azul, garantindo um espaço elegante e acolhedor."
    },
    {
      img: "./imagens/sala3.jpeg",
      title: "Estilo Rústico Chic",
      desc: "Combinamos a textura da madeira com o toque sofisticado do veludo azul-marinho. Perfeito para quem busca aconchego sem abrir mão da modernidade."
    },
    {
      img: "./imagens/sala4.jpeg",
      title: "Solução para Espaços Compactos",
      desc: "Otimização inteligente do espaço com móveis planejados e iluminação estratégica para ampliar visualmente a sala, mantendo a sensação de leveza."
    }
  ];

  const updateCarousel = () => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const item = carousel.querySelector(".carousel-item");
    if (!item) return;

    const itemWidth = item.getBoundingClientRect().width;
    const gapStyle = getComputedStyle(carousel).getPropertyValue("gap");
    const gapValue = gapStyle ? parseFloat(gapStyle) : 0;
    const offset = -(currentIndex * (itemWidth + gapValue));

    carousel.style.transform = `translateX(${offset}px)`;
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= items.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : 0));
  };

  useEffect(() => {
    updateCarousel();
  }, [currentIndex]);

  useEffect(() => {
    const startAutoScroll = () => {
      clearInterval(autoScrollInterval.current);
      if (window.innerWidth > 768) {
        autoScrollInterval.current = setInterval(() => {
          nextSlide();
        }, 5000);
      }
    };

    startAutoScroll();

    window.addEventListener("resize", () => {
      updateCarousel();
      startAutoScroll();
    });

    const carousel = carouselRef.current;
    if (carousel) {
      carousel.addEventListener("mouseover", () => clearInterval(autoScrollInterval.current));
      carousel.addEventListener("mouseout", startAutoScroll);
    }

    return () => {
      clearInterval(autoScrollInterval.current);
      window.removeEventListener("resize", updateCarousel);
    };
  }, []);

  return (
    <div>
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
            <i className="fas fa-bars"></i>
          </div>
        </nav>

        <div className="hero-content">
          <p className="project-tag">PROJETO EM DESTAQUE</p>
          <h1 className="hero-title">Sala de Estar</h1>
        </div>
      </header>

      {/* CARROSSEL */}
      <section className="projects-carousel-section">
        <div className="carousel-header">
          <h2 className="section-title">Nossos Projetos de Sala de Estar</h2>
          <a href="#" className="btn-ver-tudo">VER TUDO</a>
        </div>

        <div className="carousel-container">
          <button className="nav-btn prev-btn" onClick={prevSlide} disabled={currentIndex === 0}>
            <i className="fas fa-chevron-left"></i>
          </button>

          <div className="project-carousel" ref={carouselRef}>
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

          <button className="nav-btn next-btn" onClick={nextSlide}>
            <i className="fas fa-chevron-right"></i>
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
              <li><a href="#"><i className="fab fa-instagram"></i> @bluen</a></li>
              <li><a href="#"><i className="fab fa-facebook-f"></i> @bluenbook</a></li>
              <li><a href="#"><i className="fab fa-linkedin-in"></i> @bluein</a></li>
              <li><a href="#"><i className="fab fa-youtube"></i> @blueen</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BluenPage;
