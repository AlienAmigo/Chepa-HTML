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

  function disableScrolling() {
    let x = window.scrollX;
    let y = window.scrollY;
    window.onscroll = function () {
      window.scrollTo(x, y);
    };
  }

  function enableScrolling() {
    window.onscroll = function () {};
  }
  const popupLibrary = {
    popUp: null,
    trigger: null,
    popupClose: null,
    isActive: false,

    // инициализация popup
    init(trig) {
      this.popUp = document.querySelector(".popup");
      this.popUpWindow = document.querySelector(".popup-body");
      const that = this;

      this.popUp.addEventListener("click", function (e) {
        that.close(e);
      });
      this.popUpWindow.addEventListener("click", function (e) {
        e.stopPropagation();
      });

      this.popUpClose = document.querySelector(".popup-close");
      this.popUpClose.addEventListener("click", function (e) {
        that.close(e);
      });

      if (trig) {
        this.trigger = trig;
        this.trigger.addEventListener("click", function (e) {
          that.open(e, popupHTML);
        });
      }

      window.addEventListener(
        "keyup",
        function (e) {
          if (e.key === "Escape") {
            that.close();
          }
        },
        true
      );
    },

    // открытие popup
    open(someHTML) {
      if (someHTML) {
        this.popUp.querySelector(".popup-inner").innerHTML = someHTML;
      }
      this.popUp.style.display = "block";
      this.isActive = true;
      this.popUp.querySelector(".popup-inner").scrollTop = 0;
      disableScrolling();
    },

    // закрытие popup
    close() {
      enableScrolling();
      this.popUp.querySelector(".popup-inner").innerHTML = null;
      this.popUp.style.display = "none";
      this.isActive = false;
    },

    // сброс popup
    reset() {
      enableScrolling();
      this.popUp = null;
      this.trigger.removeEventListener("click", this.open);
      this.trigger = null;
    },
  };

  popupLibrary.init();

  // приведение строки к массиву абзацев
  const stringToPara = (str) => str.split(/\s*\n\s*/);

  const clearStringFromNBSP = (str) => str.replace(/(&nbsp;)|(\u00A0)/gm, " ");

  // парсинг строки на абзацы
  const slitParagraphs = (str, cl, listCl = cl) => {
    let rezHTML = "";
    str.split(/\s*\n\s*/).forEach((s) => {
      let myRegExp = /(^(\d+\.)+\)?)|(^[\-–—•])|(^[a-zA-Zа-яА-Я][\.\)])/;
      let myNum = s.trim().match(myRegExp);
      myNum
        ? (rezHTML += `<p class="${listCl}"><span>${myNum[0].replace(
            /[\-–—]/,
            "—"
          )}</span>${s.replace(myNum[0], "").trim()}</p>`)
        : (rezHTML += `<p class="${cl}">${s}</p>`);
    });
    return rezHTML;
  };

  // кнопка подменю в планшетном режиме
  const myMainMenuViewFullBtn = document.querySelector(
    "#main-menu-submenu-show-btn"
  );
  const myMainMenuSubmenuWrapper = document.querySelector(
    ".main-menu__md-submenu-wrapper"
  );
  const myMainMenuSubmenu = document.querySelector(".main-menu__md-submenu");

  if (myMainMenuViewFullBtn && myMainMenuSubmenuWrapper && myMainMenuSubmenu) {
    myMainMenuSubmenu.addEventListener("click", (ev) => {
      ev.stopPropagation();
    });
    myMainMenuSubmenuWrapper.addEventListener("click", (ev) => {
      ev.target.classList.toggle("active");
    });
    myMainMenuViewFullBtn.addEventListener("click", () => {
      myMainMenuSubmenuWrapper.classList.toggle("active");
    });
  }

  // кнопка мобильного меню («бургер»)
  const myMainMenuBurgerBtn = document.querySelector("#header-burger-menu-btn");
  const myMainMenu = document.querySelector("#main-menu");
  const myMainMenuList = document.querySelector("#main-menu .main-menu__list");

  myMainMenuList.addEventListener("click", (ev) => {
    ev.stopPropagation();
  });

  if (myMainMenuBurgerBtn && myMainMenu) {
    myMainMenu.addEventListener("click", (ev) => {
      ev.target.classList.toggle("main-menu--visible-xs");
      enableScrolling();
    });

    myMainMenuBurgerBtn.addEventListener("click", () => {
      if (myMainMenu.classList.contains("main-menu--visible-xs")) {
        enableScrolling();
        myMainMenu.classList.remove("main-menu--visible-xs");
      } else {
        disableScrolling();
        myMainMenu.classList.add("main-menu--visible-xs");
      }
    });
  }

  // поведение меню второго уровня
  const mySubmenu = document.querySelector(".submenu");
  const myHeader = document.querySelector(".header");

  if (mySubmenu && myHeader) {
    const extendSubmenu = () => {
      // получение координаты Y меню относительно документа
      let mySubmenuTopCoordinate =
        mySubmenu.getBoundingClientRect().y + window.pageYOffset;
      if (
        window.pageYOffset >=
        mySubmenuTopCoordinate - myHeader.offsetHeight
      ) {
        mySubmenu.classList.add("submenu--pinned");
      } else {
        mySubmenu.classList.remove("submenu--pinned");
      }
    };
    window.addEventListener("scroll", extendSubmenu);

    const moveSubmenuAtTop = () => {
      let mySubmenuTopCoordinate =
        mySubmenu.getBoundingClientRect().y + window.pageYOffset;
      window.scrollTo(0, mySubmenuTopCoordinate - myHeader.offsetHeight);
    };

    if (
      mySubmenu.hasAttribute("data-main-page") &&
      mySubmenu.getAttribute("data-main-page") == 0
    ) {
      moveSubmenuAtTop();
    }

    const mySubmenuLinks = mySubmenu.querySelectorAll(".submenu__link");
    mySubmenuLinks.forEach((el, index) => {
      if (
        el.classList.contains("tabs__button") ||
        el.classList.contains("active") ||
        index == 0
      ) {
        el.addEventListener("click", () => {
          moveSubmenuAtTop();
        });
      }
    });

    const mySubmenuAnchorLinks = mySubmenu.querySelectorAll(
      '.submenu__link[href*="#"]'
    );

    if (mySubmenuAnchorLinks) {
      mySubmenuAnchorLinks.forEach((el) => {
        el.addEventListener("click", (ev) => {
          ev.preventDefault();
          const blockID = ev.target.getAttribute("href").substr(1);
          const targetElem = document.getElementById(blockID);
          const getHeaderHeight = document.querySelector('header').clientHeight;
          const getSubmenuHeight = document.querySelector('.submenu').clientHeight;
          console.log(getHeaderHeight + getSubmenuHeight);
          let targetCoordinates =
            targetElem.getBoundingClientRect().y + window.pageYOffset;
          window.scrollTo(0, targetCoordinates - (getHeaderHeight + getSubmenuHeight));
        });
      });
    }

    // выделение активного пункта при прокрутке
    const myMainPageSubmenu = document.querySelector("#index-sections");
    if (myMainPageSubmenu) {
      let mySubmenuLinks = [...document.querySelectorAll(".submenu__link")];

      const setActiveLink = (el) => {
        mySubmenuLinks.forEach((item) => item.classList.remove("active"));
        el.classList.add("active");
      };

      let mySections = [];
      mySubmenuLinks.forEach((item) =>
        mySections.push(
          document
            .querySelector(`${item.getAttribute("href")}`)
            .closest("section")
        )
      );

      window.addEventListener("scroll", () => {
        const findActiveElement = (item) =>
          item.getBoundingClientRect().top > 0 ||
          item.getBoundingClientRect().bottom > window.innerHeight / 2;

        const findActiveSubmenuLink = (item) =>
          item.getAttribute("href").replace(/^#(.+)$/, "$1") ==
          mySections.find(findActiveElement).getAttribute("id");

        let activeSubmenuLink = mySubmenuLinks.find(findActiveSubmenuLink);

        setActiveLink(activeSubmenuLink);
      });
    }
  }

  // Кнопка «Наверх»
  const scrollToTop = () => {
    window.scrollTo(0, 0);
  };

  const showUpBtn = () =>
    window.pageYOffset > 120
      ? myUpBtn.classList.add("active")
      : myUpBtn.classList.remove("active");

  const myUpBtn = document.querySelector("#up-btn");
  if (myUpBtn) {
    myUpBtn.addEventListener("click", scrollToTop);
    window.addEventListener("scroll", showUpBtn);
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
        el.getAttribute("data-tab") === index &&
          el.classList.add(myTabActiveClass);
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

  // Ленивая загрузка видео с YouTube
  function findVideos() {
    let videos = document.querySelectorAll(".yt-video");

    for (let i = 0; i < videos.length; i++) {
      setupVideo(videos[i]);
    }
  }

  function setupVideo(video) {
    let link = video.querySelector(".yt-video__link");
    let media = video.querySelector(".yt-video__media");
    let button = video.querySelector(".yt-video__button");
    let id = parseMediaURL(media);

    video.addEventListener("click", () => {
      let iframe = createIframe(id);

      link.remove();
      button.remove();
      video.appendChild(iframe);
    });

    link.removeAttribute("href");
    video.classList.add("yt-video--enabled");
  }

  function parseMediaURL(media) {
    if (media.hasAttribute("data-video-id")) {
      return media.getAttribute("data-video-id");
    } else {
      let regexp =
        /https:\/\/i\.ytimg\.com\/vi\/([a-zA-Z0-9_-]+)\/maxresdefault\.jpg/i;
      let url = media.src;
      let match = url.match(regexp);

      return match[1];
    }
  }

  function createIframe(id) {
    let iframe = document.createElement("iframe");

    iframe.setAttribute("allowfullscreen", "");
    iframe.setAttribute("allow", "autoplay");
    iframe.setAttribute("src", generateURL(id));
    iframe.classList.add("yt-video__media");

    return iframe;
  }

  function generateURL(id) {
    let query = "?rel=0&showinfo=0&autoplay=1";

    return "https://www.youtube.com/embed/" + id + query;
  }

  findVideos();

  // Аккордион
  const myAccordions = document.querySelectorAll(".accordion");
  if (myAccordions) {
    myAccordions.forEach((item) => {
      const myAcordionTrigger = item.querySelector(".accordion__head");
      const myAcordionCloseBtn = item.querySelector(".accordion__close-btn");
      const myAcordionContentWrapper = item.querySelector(
        ".accordion__content-wrapper"
      );
      myAcordionTrigger.addEventListener("click", () => {
        myAcordionContentWrapper.classList.toggle(
          "accordion__content-wrapper--closed"
        );
        myAcordionCloseBtn.classList.toggle("accordion__close-btn--closed");
      });
      myAcordionCloseBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        myAcordionContentWrapper.classList.toggle(
          "accordion__content-wrapper--closed"
        );
        ev.target.classList.toggle("accordion__close-btn--closed");
      });
    });
  }

  // попап «Обращение»
  const myAppealBlock = document.querySelector("#index-appeal");
  const myAppealShowBtn = document.querySelector("#view-full-appeal");

  if (myAppealBlock && myAppealShowBtn) {
    const myAppealUrl = "/data/data-appeal.json";

    myAppealShowBtn.addEventListener("click", () => {
      let myAppealPopupInnerHTML = `
      <div class="appeal__popup-wrapper">
      <h2 class='page__title appeal__title' id='index-appeal'>Обращение</h2>
      <div class="loader"></div>
      </div>
      `;
      popupLibrary.open(myAppealPopupInnerHTML);
      let myAppealWrapper = document.querySelector(".appeal__popup-wrapper");
      let myAppealLoader = document.querySelector(
        ".appeal__popup-wrapper > .loader"
      );

      fetch(myAppealUrl)
        .then((response) => {
          return response.json();
        })
        .then((json) => {
          let myAppealData = json;
          myAppealLoader.remove();
          myAppealWrapper.innerHTML += myAppealData[0].text;
        })
        .catch((e) => {
          console.log(e);
        });
    });
  }

  // попап «Парадигма»
  const myParadigmaViewAllBtn = document.querySelector(
    "#paradigma-view-all-btn"
  );
  const myParadigmaText = document.querySelector("#paradigma-text");

  myParadigmaText &&
    myParadigmaViewAllBtn &&
    myParadigmaViewAllBtn.addEventListener("click", () => {
      popupLibrary.open(
        `<div class="paradigma__popup-wrapper">${myParadigmaText.innerHTML}</div>`
      );
    });

  // Галлерея
  const myViewFullGaleryBtn = document.querySelector("#galery-view-more-btn");
  const myGaleryHiddenItems = document.querySelectorAll(
    ".chepa-galery__prev-item--hidden"
  );

  if (myViewFullGaleryBtn && myGaleryHiddenItems) {
    myViewFullGaleryBtn.addEventListener("click", (ev) => {
      ev.target.style.display = "none";
      myGaleryHiddenItems.forEach((el) => {
        el.classList.remove("chepa-galery__prev-item--hidden");
      });
    });
  }

  // попап закона в разделе «23 закона Алексея Чепы»
  const myLawCards = document.querySelectorAll(".law-card");
  const myLawCardsHidden = document.querySelectorAll(".law-card--hidden");
  const myViewLawBtns = document.querySelectorAll(".law-card__read-more-btn");
  const myShowLawCardsHiddenBtn = document.querySelector(
    ".position-laws__show-more-btn"
  );

  if (myLawCards && myViewLawBtns) {
    const showLawPopup = (id) => {
      const createTabs = (activeIndex) => {
        let myStr = "";
        for (let i = 0; i < 23; i++) {
          myStr += `<button class="law__tab${
            i == activeIndex ? " active" : ""
          }" data-law-id=${i}>Закон ${i + 1}</button>`;
        }
        return `<div class="law__tabs">${myStr}</div><div class="law__show-tabs-btn-wrapper"><button class="law__show-tabs-btn"><svg width="14" height="17" viewBox="0 0 14 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 11.5V7L7 12L0 7V11.5L7 16.5L14 11.5Z" fill="#EA4335"/><path d="M14 4.5V0L7 5L0 0V4.5L7 9.5L14 4.5Z" fill="#EA4335"/></svg></button></div>`;
      };
      let LawPopupInnerHTML = `<div class="position-laws__popup-wrapper">${createTabs(
        id
      )}<iframe class="position-laws__popup-iframe" src="/law-${
        +id + 1
      }.html"><iframe></div>`;
      popupLibrary.open(LawPopupInnerHTML);

      const myLawTabsBlock = document.querySelector(".law__tabs");
      const myShowLawTabsBtn = document.querySelectorAll(
        ".law__show-tabs-btn, .law__show-tabs-btn *"
      );

      if (myLawTabsBlock && myShowLawTabsBtn) {
        myShowLawTabsBtn.forEach((el) => {
          el.addEventListener("click", (ev) => {
            myLawTabsBlock.classList.toggle("open");
            el.classList.toggle("open");
          });
        });
      }

      const myLawPopupIFrame = document.querySelector(
        ".position-laws__popup-iframe"
      );
      const myLawTabs = document.querySelectorAll(".law__tab");
      if (myLawPopupIFrame && myLawTabs) {
        myLawTabs.forEach((el) => {
          el.addEventListener("click", (ev) => {
            if (!ev.target.classList.contains("active")) {
              myLawPopupIFrame.src = `/law-${
                +ev.target.getAttribute("data-law-id") + 1
              }.html`;
              myLawTabs.forEach((el) => {
                el.classList.remove("active");
              });
              ev.target.classList.add("active");
            }
          });
        });
      }
    };

    myViewLawBtns.forEach((item) => {
      item.addEventListener("click", (ev) => {
        let elem = ev.target;
        let lawId = elem.getAttribute("data-law-id");
        showLawPopup(lawId);
      });
    });
  }

  if (myLawCardsHidden && myShowLawCardsHiddenBtn) {
    myShowLawCardsHiddenBtn.addEventListener("click", (ev) => {
      myLawCardsHidden.forEach((el) => {
        el.classList.remove("law-card--hidden");
      });
      ev.target.style.display = "none";
    });
  }

  // попап «Национальная идея»
  const myViewFullNationalIdeaBtn = document.querySelector(
    "#position-idea-full-text-btn"
  );
  const myViewFullNationalIdeaText = document.querySelector(
    "#position-idea-full-text"
  );
  if (myViewFullNationalIdeaBtn && myViewFullNationalIdeaText) {
    myViewFullNationalIdeaBtn.addEventListener("click", () => {
      let myNationalIdeaPopupInnerHTML = `<div class="position-idea__idea-popup-wrapper"><h2 class="page__title idea__title">Российская Национальная&nbsp;идея</h2>${myViewFullNationalIdeaText.innerHTML}</div>`;
      popupLibrary.open(myNationalIdeaPopupInnerHTML);
    });
  }

  // ПЛАН ДЕЙСТВИЙ
  // попап с полным текстом плана
  const showPartyPlanPopupBtns = document.querySelectorAll(
    '[data-patry-plan-text-id*="-"]'
  );
  const partyPlanPopupTmp = document.querySelector(
    "template#plan-party-tmp-full-text"
  );
  if (showPartyPlanPopupBtns && partyPlanPopupTmp) {
    showPartyPlanPopupBtns.forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation;
        let textID = ev.target.getAttribute("data-patry-plan-text-id");
        let textFragment = partyPlanPopupTmp.content.querySelector(
          `section[id=${textID}]`
        );
        textFragment &&
          popupLibrary.open(
            `<div class="plan-party__text-popup-wrapper">${textFragment.innerHTML}</div>`
          );
      });
    });
  }

  // попап Посмотреть документы
  const myNotarialViewDocsBtn = document.querySelector(
    "#plan-notarial-view-all"
  );
  const myNotarialPopupInnerHTML =
    document.querySelector("#plan-notarial-tmp-popup-slider") &&
    document.querySelector("#plan-notarial-tmp-popup-slider").innerHTML;
  if (myNotarialViewDocsBtn && myNotarialPopupInnerHTML) {
    myNotarialViewDocsBtn.addEventListener("click", () => {
      popupLibrary.open(myNotarialPopupInnerHTML);
    });
  }

  // карточки Мероприятий
  const myActionCards = document.querySelectorAll(".action-card");
  const myActionCardsBtn = document.querySelectorAll(".action-card__more-btn");

  if (myActionCards && myActionCardsBtn) {
    myActionCardsBtn.forEach((el) => {
      el.addEventListener("click", (ev) => {
        let selectedCard = document.querySelector(
          `.action-card[data-action-id="${ev.target.getAttribute(
            "data-action-id"
          )}"]`
        );
        popupLibrary.open(
          `<div class="action-card__popup-wrapper">${selectedCard.innerHTML}</div>`
        );
      });
    });
  }

  // карточки проектов
  const myProjectTmpCards = document.querySelectorAll(
    "template.project-item__template"
  );
  const myProjectShowBtns = document.querySelectorAll(
    "button.project-item__more-btn"
  );
  if (myProjectTmpCards && myProjectShowBtns) {
    myProjectShowBtns.forEach((el) => {
      el.addEventListener("click", (ev) => {
        let myProjectTmp = document.querySelector(
          `template[data-project-id="${ev.target.getAttribute(
            "data-project-id"
          )}"]`
        );
        popupLibrary.open(myProjectTmp.innerHTML);
        findVideos();
      });
    });
  }

  // Новости
  // Видео
  const myShowMoreNewsVideosBtn = document.querySelector(
    "#news-show-more-videos"
  );
  const myVideosContainer = document.querySelector(
    ".news__small-video-wrapper"
  );

  if (myShowMoreNewsVideosBtn && myVideosContainer) {
    myShowMoreNewsVideosBtn.addEventListener("click", (ev) => {
      myVideosContainer.classList.remove("hidden");
      ev.target.style.display = "none";
    });
  }

  // Статьи
  const myNewsCardTmp = document.querySelector("#news-card-tmp");
  const myNewsPopupInnerTmp = document.querySelector("#news-popup-inner-tmp");
  const myNewsContainer = document.querySelector(".news__articles-wrapper");
  const myNewsMainPageContainer = document.querySelector(
    ".news__articles-wrapper.news__articles-wrapper--main-page"
  );

  if (
    myNewsCardTmp &&
    myNewsPopupInnerTmp &&
    (myNewsContainer || myNewsMainPageContainer)
  ) {
    const myShowMoreNewsArticlesBtnTmp = document.createElement("button");
    myShowMoreNewsArticlesBtnTmp.id = "news-show-more-articles";
    myShowMoreNewsArticlesBtnTmp.textContent = "Загрузить ещё";
    myShowMoreNewsArticlesBtnTmp.classList.add("news__load-more-btn");
    let myShowMoreNewsArticlesBtn = document.querySelector(
      "#news-show-more-articles"
    );

    let myNewsArticles = document.querySelectorAll(".news-article");
    const myNewsURL = "/data/data-news.json";
    const myArticlesBlockLength = 6;
    const myLoaderElement = document.createElement("div");
    myLoaderElement.classList.add("loader");

    let myNewsData = null;
    let myNewsLoader = null;

    const showDatePlace = (item, tmp) => {
      if (item.date || item.place) {
        item.date
          ? (tmp.querySelector(".news-article__date").textContent = item.date)
          : tmp.querySelector(".news-article__date").remove();
        item.place
          ? (tmp.querySelector(".news-article__place").innerHTML += item.place)
          : tmp.querySelector(".news-article__place").remove();
      } else {
        tmp.querySelector(".news-article__place-date-wrapper").remove();
      }
    };

    const createNewsPopupInnerHTML = (item) => {
      let myTmp = myNewsPopupInnerTmp.content.cloneNode(true);
      myTmp.querySelector(".news-article__title").textContent = item.title;
      showDatePlace(item, myTmp);
      item.pic.forEach((el) => {
        let picItem = document.createElement("a");
        picItem.target = "_blank";
        picItem.href = el;
        picItem.classList.add("news-article__pic-link");
        picItem.innerHTML = `<img src="${el}" alt="${clearStringFromNBSP(
          item.title
        )}" class="news-article__pic" loading="lazy">`;
        myTmp.querySelector(".news-article__pic-wrapper").appendChild(picItem);
      });
      myTmp.querySelector(".news-article__text-wrapper").innerHTML =
        slitParagraphs(item.text, "news-article__text", "news-article__list");
      item.link
        ? (myTmp.querySelector(
            ".news-article__link"
          ).innerHTML = `<span>Ссылка:&nbsp;</span><a href=${item.link}>${item.link} target="_blank"</a>`)
        : myTmp.querySelector(".news-article__link").remove();

      // TODO: пока нет новостей с видео. При появлении нужно будет дописать функционал
      if (item.video.length) {
        // myTmp.querySelector('.news-article__link');
      } else {
        // myTmp.querySelector('.news-article__link').remove();
      }
      return myTmp;
    };

    const createNewsCard = (item, index) => {
      let myTmp = myNewsCardTmp.content.cloneNode(true);
      myTmp.querySelector("article.news-article").dataset.id = index;
      index > myArticlesBlockLength - 3 &&
        index < myArticlesBlockLength &&
        myTmp
          .querySelector("article.news-article")
          .classList.add("news-article--hidden");
      myTmp.querySelector(".news-article__pic-link").href = item.pic[0];
      myTmp.querySelector(".news-article__pic").src = item.pic[0];
      myTmp.querySelector(".news-article__pic").alt = item.title;
      myTmp.querySelector(".news-article__title").textContent = item.title;
      showDatePlace(item, myTmp);
      return myTmp;
    };

    const renderNewsCard = (item, index) => {
      myShowMoreNewsArticlesBtn
        ? myNewsContainer.insertBefore(
            createNewsCard(item, index),
            myShowMoreNewsArticlesBtn
          )
        : myNewsContainer.appendChild(createNewsCard(item, index));
      document
        .querySelector(".news-article:last-of-type")
        .addEventListener("click", (ev) => {
          let currentItem =
            myNewsData[ev.target.closest(".news-article").dataset.id];
          popupLibrary.open();
          document
            .querySelector(".popup-inner")
            .append(createNewsPopupInnerHTML(currentItem));
        });
    };

    fetch(myNewsURL)
      .then((response) => {
        myNewsLoader = myNewsContainer.appendChild(myLoaderElement);
        return response.json();
      })
      .then((json) => {
        myNewsData = json;
        for (
          let i = 0;
          i < myArticlesBlockLength && i < myNewsData.length;
          i++
        ) {
          renderNewsCard(myNewsData[i], i);
        }
        myNewsArticles = document.querySelectorAll(".news-article");
        myNewsLoader.remove();
        if (myNewsData.length > 6 && !myNewsMainPageContainer) {
          myShowMoreNewsArticlesBtn = myNewsContainer.appendChild(
            myShowMoreNewsArticlesBtnTmp
          );
          myShowMoreNewsArticlesBtn.addEventListener("click", (ev) => {
            myNewsArticles = document.querySelectorAll(".news-article");
            myNewsArticles.forEach((el) => {
              el.classList.remove("news-article--hidden");
            });

            for (
              let i = myNewsArticles.length;
              i < myNewsArticles.length + myArticlesBlockLength &&
              i < myNewsData.length;
              i++
            ) {
              renderNewsCard(myNewsData[i], i);
            }
            myNewsArticles.length == myNewsData.length && ev.target.remove();
          });
        }
      })
      .catch((e) => {
        console.log(e);
      });
  }

  // слайдер на стр. «Результаты работы»
  // слайдер «Законотворчество»
  const myMainLawsSlider = document.querySelector("#main-laws-slider");
  if (myMainLawsSlider) {
    let myMainGlideSlider = new Glide(myMainLawsSlider, {
      type: "carousel",
      startAt: 0,
      perView: 1,
      animationDuration: 0,
    });
    myMainGlideSlider.mount();
  }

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

  // слайдер календаря в разделе «Мероприятия»
  const myActionCalendarSlider = document.querySelector(
    "#action-calendar-slider"
  );
  if (myActionCalendarSlider) {
    let myCalendarGlideSlider = new Glide(myActionCalendarSlider, {
      type: "carousel",
      startAt: 0,
      perView: 3,
      gap: 0,
      focusAt: "center",
      animationDuration: 0,
      bound: true,

      breakpoints: {
        1280: {
          perView: 2,
          focusAt: 0,
        },
        768: {
          perView: 1,
        },
      },
    });
    myCalendarGlideSlider.mount();
  }

  // обработка форм

  // попап «Присоединиться»
  // кнопка «Присоединиться» в главном меню
  // и кнопки «Присоединиться к команде»
  function joinBtnPopup() {
    let joinFormInnerHTML = document.querySelector("template#tmp-message-form");
    popupLibrary.open(joinFormInnerHTML.innerHTML);

    // предотвращение отправки формы
    const myJoinForm = document.querySelector("#popup-message-form");
    if (myJoinForm) {
      myJoinForm.addEventListener("submit", (ev) => {
        ev.preventDefault();
        popupLibrary.close();
      });
    }
  }

  const myJoinBtn = document.querySelectorAll(
    "#header-join-btn, button.position-idea__join-btn, #main-menu-join-btn"
  );

  if (myJoinBtn) {
    myJoinBtn.forEach((item) => {
      item.addEventListener("click", () => {
        joinBtnPopup();
      });
    });
  }

  // Цитаты на Главной странице
  const myQuotes = document.querySelector("#quotes");
  const myTmpQuote = document.querySelector("#tmp-quote");
  const myQuotesViewAllBtn = document.querySelector("#view-all-quotes");

  if (myQuotes && myTmpQuote) {
    const quotesUrl = "data/data-qoutes.json";
    let myQuotesData = null;

    const createQuoteCard = (data, index) => {
      let myTmpNode = myTmpQuote.content.cloneNode(true);
      myTmpNode.querySelector(".quote-card").dataset.id = `${index}`;
      myTmpNode.querySelector(".quote-card__num").textContent = `${index + 1}`;
      myTmpNode.querySelector(
        ".quote-card__slogan"
      ).textContent = `«${data["slogan"]}»`;
      myTmpNode.querySelector(
        ".quote-card__text"
      ).textContent = `${data["text"]}`;
      return myTmpNode;
    };

    fetch(quotesUrl)
      .then((response) => {
        return response.json();
      })
      .then((json) => {
        myQuotesData = json;

        if (myQuotesData) {
          for (let i = 0; i < 6 && i < myQuotesData.length; i++) {
            myQuotes.appendChild(createQuoteCard(myQuotesData[i], i));
          }
        }
      })
      .catch((e) => {
        console.log(e);
      });

    if (myQuotesViewAllBtn) {
      myQuotesViewAllBtn.addEventListener("click", (ev) => {
        fetch(quotesUrl)
          .then((response) => {
            return response.json();
          })
          .then((json) => {
            myQuotesData = json;
            popupLibrary.open('<div class="quotes__popup-wrapper"></div>');
            let myQuotesPopupWrapper = document.querySelector(
              ".quotes__popup-wrapper"
            );
            if (myQuotesData) {
              for (let i = 0; i < myQuotesData.length; i++) {
                myQuotesPopupWrapper.appendChild(
                  createQuoteCard(myQuotesData[i], i)
                );
              }
            }
          })
          .catch((e) => {
            console.log(e);
          });
      });
    }
  }

  // форма обращения в футере
  const myFooterMessageForm = document.querySelector("#footer-form");

  if (myFooterMessageForm) {
    myFooterMessageForm.onsubmit = (ev) => {
      ev.preventDefault();
    };
  }

  //======= end of ready() function
});
