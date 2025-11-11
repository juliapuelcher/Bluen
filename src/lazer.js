import React, { useEffect } from "react";
import "./lazer.css";

// Importar Font Awesome via CDN
const FontAwesome = () => (
  <link
    rel="stylesheet"
    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
  />
);

export default function Lazer() {
  useEffect(() => {
    const carouselContainer = document.querySelector(".carousel-container");
    const carousel = document.getElementById("projectCarousel");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");
    const items = carousel?.querySelectorAll(".carousel-item") || [];

    let currentIndex = 0;
    const itemScrollDuration = 5000;
    let autoScrollInterval;

    function getItemFullWidth() {
      const item = items[0];
      if (!item) return 0;
      const itemWidth = item.getBoundingClientRect().width;
      const gapStyle = getComputedStyle(carousel).getPropertyValue("gap");
      const gapValue = gapStyle ? parseFloat(gapStyle) : 0;
      return itemWidth + gapValue;
    }

    function updateCarousel() {
      const width = getItemFullWidth();
      const offset = -currentIndex * width;
      carousel.style.transform = `translateX(${offset}px)`;
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex === items.length - 1;
    }

    function nextSlide() {
      if (currentIndex >= items.length - 1) {
        currentIndex = 0;
      } else {
        currentIndex++;
      }
      updateCarousel();
    }

    function startAutoScroll() {
      clearInterval(autoScrollInterval);
      if (window.innerWidth > 768) {
        autoScrollInterval = setInterval(nextSlide, itemScrollDuration);
      }
    }

    prevBtn?.addEventListener("click", (e) => {
      e.preventDefault();
      clearInterval(autoScrollInterval);
      if (currentIndex > 0) currentIndex--;
      updateCarousel();
      startAutoScroll();
    });

    nextBtn?.addEventListener("click", (e) => {
      e.preventDefault();
      clearInterval(autoScrollInterval);
      if (currentIndex < items.length - 1) currentIndex++;
      updateCarousel();
      startAutoScroll();
    });

    carousel?.addEventListener("mouseover", () =>
      clearInterval(autoScrollInterval)
    );
    carousel?.addEventListener("mouseout", startAutoScroll);

    updateCarousel();
    startAutoScroll();

    window.addEventListener("resize", () => {
      updateCarousel();
      startAutoScroll();
    });

    return () => {
      clearInterval(autoScrollInterval);
      window.removeEventListener("resize", updateCarousel);
    };
  }, []);

  return (
    <>
      <FontAwesome />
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
          <h1 className="hero-title">Área de Lazer</h1>
        </div>
      </header>

      <section className="projects-carousel-section">
        <div className="carousel-header">
          <h2 className="section-title">Nossos Projetos de Área de Lazer</h2>
          <a href="#" className="btn-ver-tudo">VER TUDO</a>
        </div>

        <div className="carousel-container">
          <button className="nav-btn prev-btn" aria-label="Anterior">
            <i className="fas fa-chevron-left"></i>
          </button>

          <div className="project-carousel" id="projectCarousel">
            <div className="carousel-item">
              <img
                src="./imagens/lazer2.png"
                alt="Projeto Sala de Estar Moderno"
              />
              <div className="project-info">
                <h3>Home Theater</h3>
                <p>
                  Design luxuoso em azul e cinza para entretenimento, com bar e
                  iluminação cênica.
                </p>
              </div>
            </div>

            <div className="carousel-item">
              <img
                src="./imagens/lazer3.png"
                alt="Projeto Sala de Estar Rústico Chic"
              />
              <div className="project-info">
                <h3>Área de Lazer</h3>
                <p>
                  Ambiente de living elegante e moderno, com foco no conforto e
                  na paleta de cores frias.
                </p>
              </div>
            </div>

            <div className="carousel-item">
              <img
                src="./imagens/lazer4.png"
                alt="Projeto Sala de Estar Compacta"
              />
              <div className="project-info">
                <h3>Área de Churrasco</h3>
                <p>
                  Espaço gourmet Industrial-Chic e funcional, ideal para
                  confraternizações.
                </p>
              </div>
            </div>
          </div>

          <button className="nav-btn next-btn" aria-label="Próximo">
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      </section>

      <footer className="footer-bluen">
        <div className="footer-grid">
          <div className="col-info">
            <h2>BLUEN</h2>
            <h3>SOBRE NÓS</h3>
            <p>
              Na Bluen, acreditamos que cada espaço conta uma história — e a
              nossa missão é ajudar você a contá-la da melhor forma.  Combinamos
              design inteligente, funcionalidade e estética para criar ambientes
              que refletem quem você é e como você vive. Seja transformando lares
              ou repensando espaços de trabalho, nosso foco é unir beleza,
              conforto e propósito em cada projeto. Bluen — design que inspira,
              transforma e acolhe.
            </p>
          </div>

          <div className="col-social col-separator">
            <h3>NOS SIGA</h3>
            <ul>
              <li>
                <a href="#"><i className="fab fa-instagram"></i> @bluen</a>
              </li>
              <li>
                <a href="#"><i className="fab fa-facebook-f"></i> @bluenbook</a>
              </li>
              <li>
                <a href="#"><i className="fab fa-linkedin-in"></i> @bluein</a>
              </li>
              <li>
                <a href="#"><i className="fab fa-youtube"></i> @blueen</a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
