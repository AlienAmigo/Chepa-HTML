function ready(fn) {
  if (document.attachEvent ? document.readyState === "complete" : document.readyState !== "loading"){
    fn();
  } else {
    document.addEventListener('DOMContentLoaded', fn);
  }
}

ready(function(){
  // Кнопка «Наверх»
  function trackScroll() {
    let scrolled = window.pageYOffset;
    let coords = document.documentElement.clientHeight;

    // if (scrolled > coords) {
    //   goTopBtn.classList.add('upbtn--show');
    // }
    // if (scrolled < coords) {
    //   goTopBtn.classList.remove('upbtn--show');
    // }
  }

  function backToTop() {
    if (window.pageYOffset > 0) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      setTimeout(backToTop, 0);
    }
  }

  const goTopBtn = document.querySelectorAll('.up-btn');
  console.log(goTopBtn);
  // window.addEventListener('scroll', trackScroll);

  goTopBtn.forEach(item => {
    item.addEventListener('click', backToTop);
  });

  //
    // Табы на страницах
    const myTabs = document.querySelectorAll('.tabs__item');
    const myTabsButtons = document.querySelectorAll('.tabs__button');
    const myTabActiveClass = 'active';
    const myTabButtonActiveClass = 'active';

    if (myTabs && myTabsButtons) {
      const showTab = (index) => {
        myTabs.forEach(el => {
          el.classList.remove(myTabActiveClass);
          if (el.getAttribute('data-tab') === index) {
            el.classList.add(myTabActiveClass);
          }
        });
      };

      myTabsButtons.forEach( el => {
        el.addEventListener('click', ev => {
          let myActiveButton = ev.target;
          if (myActiveButton.classList.contains(myTabButtonActiveClass)) {
            return
          };
          myTabsButtons.forEach(el => {
            el.classList.remove(myTabButtonActiveClass);
          });
          myActiveButton.classList.add(myTabButtonActiveClass);
          let myTabIndex = myActiveButton.getAttribute('data-tab');
          showTab(myTabIndex);
        });
      });
    }

});
