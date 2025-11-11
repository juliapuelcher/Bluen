import React, { useEffect } from "react";
import "./lavabo.css";

function App() {
  useEffect(() => {
    const carousel = document.getElementById("projectCarousel");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");
    const items = carousel.querySelectorAll(".carousel-item");
    let currentIndex = 0;

    function updateCarousel() {
      const width = items[0].getBoundingClientRect().width + 30;
      carousel.style.transform = `translateX(-${currentIndex * width}px)`;
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex === items.length - 1;
    }

    nextBtn.addEventListener("click", () => {
      if (currentIndex < items.length - 1) currentIndex++;
      updateCarousel();
    });

    prevBtn.addEventListener("click", () => {
      if (currentIndex > 0) currentIndex--;
      updateCarousel();
    });

    updateCarousel();
  }, []);

  return (
    <>
      {/* Cabeçalho */}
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
          <h1 className="hero-title">Lavabo</h1>
        </div>
      </header>

      {/* Seção do carrossel */}
      <section className="projects-carousel-section">
        <div className="carousel-header">
          <h2 className="section-title">Nossos Projetos de Lavabo</h2>
          <a href="#" className="btn-ver-tudo">VER TUDO</a>
        </div>

        <div className="carousel-container">
          <button className="nav-btn prev-btn" aria-label="Anterior">
            <i className="fas fa-chevron-left"></i>
          </button>

          <div className="project-carousel" id="projectCarousel">
            <div className="carousel-item">
              <img src="./imagens/lava2.png" alt="Projeto Sala de Estar Moderno" />
              <div className="project-info">
                <h3>Elegância Minimalista</h3>
                <p>
                  Lavabo moderno focado em cinza claro e uma luxuosa bancada de mármore azul-acinzentado.
                </p>
              </div>
            </div>

            <div className="carousel-item">
              <img src="./imagens/lava3.png" alt="Projeto Sala de Estar Rústico Chic" />
              <div className="project-info">
                <h3>Contraste Dramático</h3>
                <p>
                  Estilo contemporâneo com uma parede de destaque em azul marinho profundo,
                  equilibrada por cinza claro e o calor de detalhes em madeira clara.
                </p>
              </div>
            </div>

            <div className="carousel-item">
              <img src="./imagens/lava4.png" alt="Projeto Sala de Estar Compacta" />
              <div className="project-info">
                <h3>Clássico Renovado</h3>
                <p>
                  Design clássico que utiliza papel de parede azul suave e cinza
                  com um toque de glamour dado por metais (torneiras e acessórios).
                </p>
              </div>
            </div>
          </div>

          <button className="nav-btn next-btn" aria-label="Próximo">
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      </section>

      {/* Rodapé */}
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
    </>
  );
}

export default App;
