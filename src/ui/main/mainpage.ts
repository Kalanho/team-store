import './stylemain.css';
import productsData from '../../data/products.json';
import { CATEGORIES, ADVANTAGES, TEAM } from '../../types/main';
import type { Category, Advantage, TeamMember } from '../../types/main';
import type { Product } from '../../types/product';
import { addProductToCart } from '../../core/cart/itemsActions';
import { updateCartCountBadge } from '../components/header';

const renderCategory = (cat: Category): string => `
  <a href="/team-store/pages/catalog/" class="category-card">
    <div class="category-image-wrap">
      <img src="/team-store/${cat.image}" alt="${cat.name}" loading="lazy" />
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

const createTopProductsCards = (products: Product[] = productsData): DocumentFragment => {
  const topProductCards = new DocumentFragment();
  const topProducts = products.toSorted(() => Math.random() - Math.random()).slice(0, 4);

  topProducts.forEach((product) => {
    const cardContainer = document.createElement('div');
    const cardProductImage = new Image();
    const cardProductName = document.createElement('h3');
    const cardProductPrice = document.createElement('span');
    const addToCartButton = document.createElement('button');

    cardContainer.classList.add('product-card-stub');

    cardProductName.textContent = product.name;
    cardProductPrice.textContent = `${product.price} ₽`;

    cardProductImage.src = `/team-store/${product.image}`;
    cardProductImage.alt = product.name;

    addToCartButton.classList.add('btn-buy');
    addToCartButton.textContent = 'В корзину';
    addToCartButton.addEventListener('click', () => {
      addProductToCart(product);
      updateCartCountBadge();
    });

    cardContainer.append(cardProductImage, cardProductName, cardProductPrice, addToCartButton);
    topProductCards.append(cardContainer);
  });

  return topProductCards;
};

export const renderHomePage = (): DocumentFragment => {
  setTimeout(() => {
    const video = document.querySelector('.hero-video') as HTMLVideoElement;
    if (video) {
      video.playbackRate = 0.5;
    }
  }, 100);

  const homePageLayout = new DocumentFragment();
  const homePageTemplate = document.createElement('template');
  homePageTemplate.innerHTML = `
    <div class="home-page">
      <section class="hero-section">
        <video
          class="hero-video"
          autoplay
          loop
          muted
          playsinline
        >

          <source src="/team-store/images/video_2026-11-24_21-55-17.mp4" type="video/mp4" />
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
          <a href="/team-store/pages/catalog/" class="btn-primary">Смотреть каталог</a>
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
            <img src="/team-store/images/der.jpg" alt="Ручная работа с кожей" loading="lazy" />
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
          <a href="/team-store/pages/catalog/" class="view-all">Смотреть все →</a>
        </div>
        <div class="products-grid">
        </div>
      </section>

    </div>
  `;
  homePageLayout.append(homePageTemplate.content);

  const topProductsContainer = homePageLayout.querySelector('.products-grid');
  if (topProductsContainer !== null) {
    topProductsContainer.append(createTopProductsCards());
  }

  return homePageLayout;
};
