
/* =========================
   トップへ戻るボタン
========================= */
const toTopBtn = document.querySelector('.to-top');
const serviceSection = document.querySelector('#service');

if (toTopBtn && serviceSection) {
  window.addEventListener('scroll', () => {
    const triggerPoint =
      serviceSection.offsetTop + serviceSection.offsetHeight * 0.2;

    if (window.scrollY >= triggerPoint) {
      toTopBtn.classList.add('is-show');
    } else {
      toTopBtn.classList.remove('is-show');
    }
  });
}





/* =========================
   クリックした画像を拡大表示
========================= */
const workButtons = document.querySelectorAll('.js-work-open');
const workModal = document.getElementById('workModal');
const workModalImage = document.querySelector('.work-modal-image');
const modalCloseButtons = document.querySelectorAll('.js-modal-close');

if (workButtons.length && workModal && workModalImage) {
  function closeWorkModal() {
    workModal.classList.remove('is-open');
    workModal.setAttribute('aria-hidden', 'true');
    workModalImage.src = '';
    workModalImage.alt = '';
    document.body.style.overflow = '';
  }

  workButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const imagePath = button.dataset.image;
      const imageAlt = button.dataset.alt || '';

      workModalImage.src = imagePath;
      workModalImage.alt = imageAlt;
      workModal.classList.add('is-open');
      workModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  modalCloseButtons.forEach((closeButton) => {
    closeButton.addEventListener('click', closeWorkModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && workModal.classList.contains('is-open')) {
      closeWorkModal();
    }
  });
}


/* =========================
   セクションアニメーション
========================= */
const animatedSections = document.querySelectorAll('#for-you, #service, #works, #price, #about');

if (animatedSections.length) {
  const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -5% 0px'
  });

  animatedSections.forEach((section) => {
    sectionObserver.observe(section);
  });
}


/* =========================
   すすみかたセクション（統合版）
========================= */
const processSection = document.querySelector('#process');
const processLine = document.querySelector('.process-line');
const processTrack = document.querySelector('.process-track');
const processSteps = document.querySelectorAll('.process-step');
const prevBtn = document.querySelector('.process-prev');
const nextBtn = document.querySelector('.process-next');

if (processSection && processTrack && processSteps.length && prevBtn && nextBtn) {

  let currentIndex = 0;
  const totalSteps = processSteps.length;

  function updateProcessSlider() {
    const stepWidth = processSteps[0].offsetWidth;
    const trackStyle = window.getComputedStyle(processTrack);
    const gap = parseFloat(trackStyle.gap) || 0;
    const moveX = (stepWidth + gap) * currentIndex;

    processTrack.style.transform = `translateX(-${moveX}px)`;

    processSteps.forEach((step, index) => {
      step.classList.toggle('is-active', index === currentIndex);
      step.classList.toggle('is-next', index === currentIndex + 1);
    });

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === totalSteps - 1;

    if (currentIndex === 0) {
      nextBtn.classList.add('is-hint');
    } else {
      nextBtn.classList.remove('is-hint');
    }
  }
  let startX = 0;
  let endX = 0;

  processTrack.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  });

  processTrack.addEventListener('touchmove', (e) => {
    endX = e.touches[0].clientX;
  });

  processTrack.addEventListener('touchend', () => {
    const diff = startX - endX;



    // スワイプの感度（ここ調整できる）
    if (diff > 50) {
      // 左にスワイプ → 次へ
      if (currentIndex < totalSteps - 1) {
        currentIndex++;
        updateProcessSlider();
      }
    } else if (diff < -50) {
      // 右にスワイプ → 前へ
      if (currentIndex > 0) {
        currentIndex--;
        updateProcessSlider();
      }
    }
  });


  
  // =========================
  // すすみかた セクション表示トリガー
  // =========================
  const processObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');

        // ラインのアニメーション開始（あれば）
        if (processLine) {
          processLine.style.animation = 'lineDraw 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards';
        }

        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.03, // ← 早く表示させる
    rootMargin: '0px 0px -5% 0px'
  });

  // 監視スタート
  if (processSection) {
    processObserver.observe(processSection);
  }




  /* ボタン操作 */
  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateProcessSlider();
    }
  });

  nextBtn.addEventListener('click', () => {
    if (currentIndex < totalSteps - 1) {
      currentIndex++;
      updateProcessSlider();
    }
  });

  /* 初期表示 */
  updateProcessSlider();

  /* 最初だけ右ボタンを目立たせる */
  // if (currentIndex === 0) {
  //   nextBtn.classList.add('is-hint');
  // }




  /* =========================
     スクロールで発火
  ========================= */
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {

        // セクション表示
        processSection.classList.add('is-visible');

        // ラインアニメーション
        if (processLine) {
          processLine.classList.add('is-visible');
        }

        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.3
  });

  observer.observe(processSection);
}




// フッターナビゲーションアニメーション
const fadeUpItems = document.querySelectorAll('.js-fade-up');

if (fadeUpItems.length) {
  const contactObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      fadeUpItems.forEach((item, index) => {
        setTimeout(() => {
          item.classList.add('is-show');
        }, 800 + index * 350);
      });

      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.2
  });

  contactObserver.observe(document.querySelector('#contact'));
}

const footerNavItems = document.querySelectorAll('.footer-nav-list li');
const footerNav = document.querySelector('.footer-nav');

if (footerNavItems.length && footerNav) {
  const navObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      footerNavItems.forEach((item, index) => {
        setTimeout(() => {
          item.classList.add('is-show');
        }, index * 300);
      });

      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.3
  });

  navObserver.observe(footerNav);
}


