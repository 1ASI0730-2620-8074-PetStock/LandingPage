let currentLang =
  localStorage.getItem("petstock-language") || "en";
let translations = {};


function flattenTranslations(object, prefix = "") {

  return Object.keys(object).reduce((result, key) => {

    const fullKey =
      prefix
        ? `${prefix}.${key}`
        : key;

    if (
      typeof object[key] === "object" &&
      object[key] !== null
    ) {

      Object.assign(
        result,
        flattenTranslations(
          object[key],
          fullKey
        )
      );

    } else {

      result[fullKey] =
        object[key];

    }

    return result;

  }, {});
}


async function loadTranslations(lang) {

  const response =
    await fetch(
      `assets/i18n/${lang}.json`
    );

  if (!response.ok) {
    throw new Error(
      `Could not load ${lang}.json`
    );
  }

  const data =
    await response.json();

  return flattenTranslations(data);
}


function applyTranslations() {

  document
    .querySelectorAll("[data-i18n]")
    .forEach(element => {

      const key =
        element.getAttribute(
          "data-i18n"
        );

      if (
        translations[key] !== undefined
      ) {

        if (
          key.endsWith("_html")
        ) {

          element.innerHTML =
            translations[key];

        } else {

          element.textContent =
            translations[key];

        }

      }

    });


  document
    .querySelectorAll("[data-i18n-alt]")
    .forEach(element => {

      const key =
        element.getAttribute(
          "data-i18n-alt"
        );

      if (
        translations[key] !== undefined
      ) {

        element.setAttribute(
          "alt",
          translations[key]
        );

      }

    });


  document
    .querySelectorAll("[data-i18n-title]")
    .forEach(element => {

      const key =
        element.getAttribute(
          "data-i18n-title"
        );
    
      if (
        translations[key] !== undefined
      ) {

        element.setAttribute(
          "title",
          translations[key]
        );

        
        

      }

    });


  document.documentElement.lang =
    currentLang;



  document
    .querySelectorAll("[data-i18n-aria-label]")
    .forEach(element => {

      const key =
        element.getAttribute(
          "data-i18n-aria-label"
        );

      if (
        translations[key] !== undefined
      ) {

        element.setAttribute(
          "aria-label",
          translations[key]
        );

      }

    });
  updateVideoTitles();

  updateFooterModalCache();

}




function updateVideoTitles() {

  const productTitle =
    translations[
      "videos.product.titleIframe"
    ];

  const teamTitle =
    translations[
      "videos.team.titleIframe"
    ];


  const productVideo =
    document.getElementById(
      "product-video"
    );

  const teamVideo =
    document.getElementById(
      "team-video"
    );


  if (productVideo && productTitle) {
    productVideo.title =
      productTitle;
  }

  if (teamVideo && teamTitle) {
    teamVideo.title =
      teamTitle;
  }

}


function updateFooterModalCache() {

  const modalKeys = [
    "terms",
    "help",
    "privacy",
    "email"
  ];


  modalKeys.forEach(type => {

    const title =
      translations[
        `footer.modal.${type}_title`
      ];

    const content =
      translations[
        `footer.modal.${type}_text_html`
      ];


    if (!title || !content) {
      return;
    }


    const titleElement =
      document.querySelector(
        `[data-i18n="footer.modal.${type}_title"]`
      );

    const contentElement =
      document.querySelector(
        `[data-i18n="footer.modal.${type}_text_html"]`
      );


    if (!titleElement) {

      const hiddenTitle =
        document.createElement(
          "span"
        );

      hiddenTitle
        .setAttribute(
          "data-i18n",
          `footer.modal.${type}_title`
        );

      hiddenTitle.className =
        "visually-hidden";

      hiddenTitle.textContent =
        title;

      document.body.appendChild(
        hiddenTitle
      );

    }


    if (!contentElement) {

      const hiddenContent =
        document.createElement(
          "div"
        );

      hiddenContent
        .setAttribute(
          "data-i18n",
          `footer.modal.${type}_text_html`
        );

      hiddenContent.className =
        "visually-hidden";

      hiddenContent.innerHTML =
        content;

      document.body.appendChild(
        hiddenContent
      );

    }

  });

}


async function toggleLanguage() {

  currentLang =
    currentLang === "en"
      ? "es"
      : "en";
    localStorage.setItem(
    "petstock-language",
    currentLang
    );

  try {

    translations =
      await loadTranslations(
        currentLang
      );

    applyTranslations();

    updateLanguageButton();

    announceLanguageChange();

  } catch (error) {

    console.error(
      "Language change failed:",
      error
    );

  }

}


function updateLanguageButton() {

  const langCode =
    document.getElementById(
      "lang-code"
    );

  const langFlag =
    document.getElementById(
      "lang-flag"
    );

  const langButton =
    document.getElementById(
      "lang-toggle-btn"
    );


  if (
    currentLang === "es"
  ) {

    if (langCode) {
      langCode.textContent =
        "EN";
    }

    if (langFlag) {
      langFlag.textContent =
        "🇺🇸";
    }

    if (langButton) {
      langButton.setAttribute(
        "aria-label",
        "Switch to English"
      );
    }

  } else {

    if (langCode) {
      langCode.textContent =
        "ES";
    }

    if (langFlag) {
      langFlag.textContent =
        "🇵🇪";
    }

    if (langButton) {
      langButton.setAttribute(
        "aria-label",
        "Cambiar a español"
      );
    }

  }

}


function announceLanguageChange() {

  const announcer =
    document.getElementById(
      "lang-announcer"
    );


  if (!announcer) {
    return;
  }


  announcer.textContent =
    currentLang === "es"
      ? "Idioma cambiado a español"
      : "Language changed to English";

}


async function initI18n() {

  try {

    translations =
      await loadTranslations(
        currentLang
      );

    applyTranslations();

    updateLanguageButton();

  } catch (error) {

    console.error(
      "Could not initialize i18n:",
      error
    );

  }

}


document.addEventListener(
  "DOMContentLoaded",
  initI18n
);