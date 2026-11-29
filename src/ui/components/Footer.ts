export const createFooter = (): HTMLElement => {
  const footer = document.createElement('footer');
  footer.className = 'footer';
  const currentYear = new Date().getFullYear();

  footer.innerHTML = `
        <div class="footerInner">
            <div>
                <div class="footerLogo">MANTICORE</div>
                <p class="footerText">
                    Изделия ручной работы из натуральной кожи.<br />
                </p>
                <a href="/admin/login" class="adminLink">Панель управления</a>
            </div>

            <div class="footerCol">
                <h4>Контакты</h4>
                <a href="mailto:info@manticore.shop">info@manticore.shop</a>
            </div>

            <div class="footerCol">
                <h4>Наша команда</h4>
                <a href="https://github.com/Seloodka" target="_blank" rel="noreferrer">Разработчик 1 (Seloodka)</a>
                <a href="https://github.com/Kalanho" target="_blank" rel="noreferrer">Разработчик 2 (Kalanho)</a>
                <a href="https://github.com/Kalanho/team-store" target="_blank" rel="noreferrer" style="margin-top: 10px; font-size: 0.8rem;">Репозиторий проекта</a>
                <a href="https://rs.school/courses/javascript" target="_blank" rel="noreferrer" style="font-size: 0.8rem;">RS School</a>
            </div>
        </div>
        <div class="copy">© ${currentYear} Manticore.shop</div>
    `;

  return footer;
};
