// Main JavaScript
document.addEventListener('DOMContentLoaded', () => {
  // Burger Menu Toggle
  const burger = document.querySelector('.header__burger');
  const nav = document.querySelector('.header__nav');

  if (burger && nav) {
    burger.addEventListener('click', () => {
      const isExpanded = burger.getAttribute('aria-expanded') === 'true';

      burger.setAttribute('aria-expanded', !isExpanded);
      nav.classList.toggle('header__nav--mobile-open');

      // Animate burger lines
      burger.classList.toggle('header__burger--active');
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (!burger.contains(e.target) && !nav.contains(e.target)) {
        burger.setAttribute('aria-expanded', 'false');
        nav.classList.remove('header__nav--mobile-open');
        burger.classList.remove('header__burger--active');
      }
    });
  }

  // Tag Filtering (Multiple Selection)
  const tags = document.querySelectorAll('.tag');
  const articles = document.querySelectorAll('.article-card');

  if (tags.length > 0 && articles.length > 0) {
    // Find "Все" tag (with or without emoji)
    const allTag = Array.from(tags).find(t => t.textContent.trim().includes('Все'));

    tags.forEach(tag => {
      tag.addEventListener('click', () => {
        const tagText = tag.textContent.trim();

        if (tagText.includes('Все')) {
          // If "Все" clicked - deactivate all others and activate only "Все"
          tags.forEach(t => t.classList.remove('tag--active'));
          tag.classList.add('tag--active');
        } else {
          // Toggle clicked tag
          tag.classList.toggle('tag--active');

          // Deactivate "Все" if any other tag is selected
          if (allTag) {
            allTag.classList.remove('tag--active');
          }

          // If no tags active, activate "Все"
          const activeTags = document.querySelectorAll('.tag--active');
          if (activeTags.length === 0 && allTag) {
            allTag.classList.add('tag--active');
          }
        }

        // Get all active tags
        const activeTags = Array.from(document.querySelectorAll('.tag--active'))
          .map(t => t.textContent.trim());

        // Check if "Все" tag is active
        const isAllActive = activeTags.some(tag => tag.includes('Все'));

        // Show/hide articles based on active tags
        articles.forEach(article => {
          const articleCategory = article.querySelector('.article-card__category');

          if (isAllActive || activeTags.length === 0) {
            // Show all articles
            article.style.display = 'flex';
            article.style.opacity = '0';
            setTimeout(() => {
              article.style.transition = 'opacity 0.3s ease';
              article.style.opacity = '1';
            }, 10);
          } else {
            // Check if article matches any active tag
            const matches = activeTags.some(activeTag =>
              articleCategory && articleCategory.textContent.includes(activeTag.substring(0, 10))
            );

            if (matches) {
              article.style.display = 'flex';
              article.style.opacity = '0';
              setTimeout(() => {
                article.style.transition = 'opacity 0.3s ease';
                article.style.opacity = '1';
              }, 10);
            } else {
              article.style.display = 'none';
            }
          }
        });
      });
    });
  }

  // Smooth Scroll for Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#' && document.querySelector(href)) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  // Newsletter Form Submission
  const newsletterForm = document.querySelector('.footer__newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterForm.querySelector('input[type="email"]').value;
      alert(`Спасибо за подписку! Письмо отправлено на: ${email}`);
      newsletterForm.reset();
    });
  }
});
