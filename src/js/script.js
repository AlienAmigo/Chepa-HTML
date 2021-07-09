function ready(fn) {
  if (
    document.attachEvent
      ? document.readyState === "complete"
      : document.readyState !== "loading"
  ) {
    fn();
  } else {
    document.addEventListener("DOMContentLoaded", fn);
  }
}

// ==================== READY function ===================
ready(function () {

  // библиотека popup
  const popupLibrary = {
    popUp: null,
    trigger: null,
    popupClose: null,
    isActive: false,

    // инициализация popup
    init(trig) {
      this.popUp = document.querySelector('.popup');
      this.popUpWindow = document.querySelector('.popup-body');
      const that = this;

      this.popUp.addEventListener('click', function(e) { that.close(e); });
      this.popUpWindow.addEventListener('click', function(e) { e.stopPropagation(); } );

      this.popUpClose = document.querySelector('.popup-close');
      this.popUpClose.addEventListener('click', function(e) {
        that.close(e);
      });

      if (trig) {
        this.trigger = trig;
        this.trigger.addEventListener('click', function(e) {
          that.open(e, popupHTML);
        });
      }

      window.addEventListener("keyup", function(e) {
        if (e.key === 'Escape') {
          that.close();
        }
      }, true);
    },

    // открытие popup
    open(someHTML) {
      if (someHTML) {
        this.popUp
          .querySelector('.popup-inner')
          .innerHTML = someHTML;
      }

      this.popUp.style.display = 'block';
      this.isActive = true;
    },

    // закрытие popup
    close() {
      this.popUp.style.display = 'none';
      this.isActive = false;
    },

    // сброс popup
    reset() {
      this.popUp = null;
      this.trigger.removeEventListener('click', this.open);
      this.trigger = null;
    }

  };

  popupLibrary.init();

  // кнопка «Присоединиться» в главном меню
  function joinBtnPopup() {
    let joinFormInnerHTML = document.querySelector('template#tmp-message-form');
    popupLibrary.open(joinFormInnerHTML.innerHTML);
  }

 // поведение меню второго уровня
  const mySubmenu = document.querySelector('.submenu');
  if (mySubmenu) {
    // получение координаты Y меню относительно документа
    const mySubmenuTopCoordinate = mySubmenu.getBoundingClientRect().y + pageYOffset;
    const extendSubmenu = () => {
      if (window.pageYOffset >= mySubmenuTopCoordinate - 54) {
        mySubmenu.classList.add('submenu--pinned');
      }
      else {
        mySubmenu.classList.remove('submenu--pinned');
      };
    }
    window.addEventListener('scroll', extendSubmenu);

    const moveSubmenuAtTop = () => {
      window.scrollTo(0, mySubmenuTopCoordinate);
    };
    moveSubmenuAtTop();
    const mySubmenuLinks = mySubmenu.querySelectorAll('.submenu__link');

    // mySubmenuLinks.forEach((el, index) => {
    //   (index > 0) &&
    //   el.addEventListener('click', moveSubmenuAtTop),
    // });
  }

  const myJoinBtn = document.querySelector('#header-join-btn');

  if(myJoinBtn) {
    myJoinBtn.addEventListener('click', () => {
      joinBtnPopup();
    });
  }

  // Кнопка «Наверх»
  const scrollToTop = () => {
    window.scrollTo(0, 0);
  };

  console.log(window.innerHeight);

  const showUpBtn = () => {
    if (window.pageYOffset > 120) {
      myUpBtn.classList.add('active');
    }
    else {
      myUpBtn.classList.remove('active');
    }
  }

  const myUpBtn = document.querySelector('#up-btn');
  if (myUpBtn) {
    console.log(myUpBtn);
    myUpBtn.addEventListener('click', scrollToTop);
    window.addEventListener('scroll', showUpBtn);
  }


  // Табы на страницах
  const myTabs = document.querySelectorAll(".tabs__item");
  const myTabsButtons = document.querySelectorAll(".tabs__button");
  const myTabActiveClass = "active";
  const myTabButtonActiveClass = "active";

  if (myTabs && myTabsButtons) {
    const showTab = (index) => {
      myTabs.forEach((el) => {
        el.classList.remove(myTabActiveClass);
        if (el.getAttribute("data-tab") === index) {
          el.classList.add(myTabActiveClass);
        }
      });
    };

    myTabsButtons.forEach((el) => {
      el.addEventListener("click", (ev) => {
        let myActiveButton = ev.target;
        if (myActiveButton.classList.contains(myTabButtonActiveClass)) {
          return;
        }
        myTabsButtons.forEach((el) => {
          el.classList.remove(myTabButtonActiveClass);
        });
        myActiveButton.classList.add(myTabButtonActiveClass);
        let myTabIndex = myActiveButton.getAttribute("data-tab");
        showTab(myTabIndex);
      });
    });
  }

  // Плавная прокрутка

  // const anchors = document.querySelectorAll('a[href*="#"]');

  // for (let item of anchors) {
  //   item.addEventListener("click", function (e) {
  //     e.preventDefault();

  //     const blockID = item.getAttribute("href").substr(1);
  //     const targetElem = document.getElementById(blockID);

  //     document.getElementById(blockID).scrollIntoView({
  //       behavior: "smooth",
  //       block: "start",
  //     });

  //     let targetCoordinates = targetElem.getBoundingClientRect().top;

  //     window.scrollBy({
  //       top: targetCoordinates - 170,
  //       left: 0,
  //       behavior: "smooth",
  //     });
  //   });
  // }


  // Аккордион
  const myAccordions = document.querySelectorAll('.accordion');
  if (myAccordions) {
    myAccordions.forEach(item => {
      const myAcordionTrigger = item.querySelector('.accordion__head');
      const myAcordionCloseBtn = item.querySelector('.accordion__close-btn');
      const myAcordionContentWrapper = item.querySelector('.accordion__content-wrapper');
      myAcordionTrigger.addEventListener('click', () => {
        myAcordionContentWrapper.classList.toggle('accordion__content-wrapper--closed');
      });
      myAcordionCloseBtn.addEventListener('click', () => {
        myAcordionContentWrapper.classList.toggle('accordion__content-wrapper--closed');
      });
    });
  }

  // слайдер на стр. «Результаты работы»
  // слайдер «Законотворчество»
  const myResultsLawsSlider = document.querySelector("#results-laws-slider");
  if (myResultsLawsSlider) {
    let myLawsGlideSlider = new Glide(myResultsLawsSlider, {
      type: "carousel",
      startAt: 0,
      perView: 1,
      animationDuration: 0,
    });
    myLawsGlideSlider.mount();
  }

  // слайдер Общественные дела»
  const myResultsCommonSlider = document.querySelector(
    "#results-common-slider"
  );

  if (myResultsCommonSlider) {
    let myCommonGlideSlider = new Glide(myResultsCommonSlider, {
      type: "carousel",
      startAt: 0,
      perView: 2,
      animationDuration: 0,
    });
    myCommonGlideSlider.mount();
    console.log(myCommonGlideSlider);
  }

  // слайдер «Благотворительность»
  const myResultsCharitySlider = document.querySelector(
    "#results-charity-slider"
  );
  if (myResultsCharitySlider) {
  }
  //======= end of ready() function
});
