import './stylemain.css';
import { CATEGORIES, ADVANTAGES, TEAM } from '../../types/main';
import type { Category, Advantage, TeamMember } from '../../types/main';

const renderCategory = (cat: Category): string => `
  <!-- Ссылка ведет в каталог и сразу передает категорию в URL -->
  <a href="/team-store/pages/catalog/index.html?category=${cat.slug}" class="category-card">
    <div class="category-image-wrap">
      <img src="${cat.image}" alt="${cat.name}" loading="lazy" />
    </div>
    <h3 class="category-name">${cat.name}</h3>
  </a>
`;

const renderAdvantage = (adv: Advantage): string => `
  <div class="advantage-item">
    <h4>${adv.title}</h4>
    <p>${adv.text}</p>
  </div>
`;

const renderTeamMember = (member: TeamMember): string => `
  <div class="team-card">
    <h3>${member.name}</h3>
    <span class="team-role">${member.role}</span>
    <ul class="team-contribution">
      ${member.contribution.map((item) => `<li>${item}</li>`).join('')}
    </ul>
  </div>
`;

export const renderHomePage = (): string => {
  setTimeout(() => {
    const video = document.querySelector('.hero-video') as HTMLVideoElement;
    if (video) {
      video.playbackRate = 0.5;
    }
  }, 100);

  return `
    <div class="home-page">
  
      <section class="hero-section">
  ы
        <video 
          class="hero-video" 
          autoplay 
          loop 
          muted 
          playsinline
        >
         
          <source src="images/video_2026-11-24_21-55-17.mp4" type="video/mp4" />
        </video>
        
        
        <div class="hero-overlay"></div>

        <div class="container hero-content">
          <span class="hero-badge">MANTICORE Workshop</span>
          <h1 class="hero-title">
            Изделия из кожи,<br />
            которые <em>стареют красиво</em>
          </h1>
          <p class="hero-text">
            Брутальные ремни, стильные кошельки и сумки ручной работы. 
            Натуральные материалы, благородная патина времени.
          </p>
          <a href="http://localhost:5173/team-store/pages/catalog/" class="btn-primary">Смотреть каталог</a>
        </div>
      </section>

       <section class="container section-block">
        <div class="section-header">
          <h2>Изделия из кожи</h2>
          <p>Выберите то, что подчеркнёт ваш стиль</p>
        </div>
        <div class="categories-grid">
          ${CATEGORIES.map(renderCategory).join('')}
        </div>
      </section>

      <section class="advantages-block">
        <div class="container advantages-inner">
          ${ADVANTAGES.map(renderAdvantage).join('')}
        </div>
      </section>

      <section class="about-block">
        <div class="container about-inner">
          <div class="about-text">
            <h2>Что вы покупаете у мастерской?</h2>
            <p>
              Мы не производим товары на конвейере. Каждый ремень, кошелёк или сумка — 
              это результат часов ручной работы, внимания к швам, краям и фурнитуре.
            </p>
            <p>
              Натуральная кожа со временем становится только лучше — она покрывается 
              благородной патиной, хранящей следы вашей истории.
            </p>
            <a href="#team" class="btn-outline">Узнать больше о нас</a>
          </div>
          <div class="about-image">
            <img src="images/der.jpg" alt="Ручная работа с кожей" loading="lazy" />
          </div>
        </div>
      </section>

      <section class="container section-block" id="team">
  <div class="section-header">
    <h2>Наша команда</h2>
    <p>Люди, которые создают этот проект</p>
  </div>
  <div class="team-grid">
    ${TEAM.map(renderTeamMember).join('')}
  </div>
</section>
      <section class="container section-block">
        <div class="section-header">
          <h2>ТОП продаж</h2>
          <a href="http://localhost:5173/team-store/pages/catalog/" class="view-all">Смотреть все →</a>
        </div>
        <div class="products-grid">
          ${[1, 2, 3, 4]
            .map(
              () => `
            <div class="product-card-stub">
              <div class="product-img-stub"></div>
              <h3>Название товара</h3>
              <span>5 000 ₽</span>
              <button class="btn-buy" disabled>В корзину</button>
            </div>
          `,
            )
            .join('')}
        </div>
      </section>

    </div>
  `;
};
