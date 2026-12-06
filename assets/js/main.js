document.body.classList.add('js-enabled');

const interfaceText = {
  en: {
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    projectCount: (count) => `${count} project${count === 1 ? '' : 's'} shown.`,
    mailTopic: 'Enquiry type',
    mailName: 'Name',
    mailEmail: 'Email',
    mailStatus: 'Your email application will open to prepare the message. It will only be sent after you confirm.',
    required: 'Please complete this field.',
    invalidEmail: 'Please enter a valid email address.'
  },
  fr: {
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    projectCount: (count) => `${count} projet${count === 1 ? '' : 's'} affiché${count === 1 ? '' : 's'}.`,
    mailTopic: 'Type de demande',
    mailName: 'Nom',
    mailEmail: 'E-mail',
    mailStatus: 'Votre application de messagerie va préparer le message. Il ne sera envoyé qu’après votre confirmation.',
    required: 'Veuillez remplir ce champ.',
    invalidEmail: 'Veuillez saisir une adresse e-mail valide.'
  }
};

const languageButtons = document.querySelectorAll('[data-language]');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-navigation');
const filterStatus = document.querySelector('.filter-status');
let activeLanguage = new URLSearchParams(window.location.search).get('lang') === 'fr' ? 'fr' : 'en';
let lastVisibleProjectCount = null;

const localizedText = Array.from(document.querySelectorAll('[data-fr]')).map((element) => {
  const textNode = Array.from(element.childNodes).find(
    (node) => node.nodeType === Node.TEXT_NODE && node.nodeValue.trim()
  );
  return textNode ? { element, textNode, english: textNode.nodeValue } : null;
}).filter(Boolean);

const localizedAttributes = [];
document.querySelectorAll('[data-fr-alt], [data-fr-aria-label], [data-fr-content]').forEach((element) => {
  ['alt', 'aria-label', 'content'].forEach((attribute) => {
    const french = element.getAttribute(`data-fr-${attribute}`);
    if (french !== null) {
      localizedAttributes.push({
        element,
        attribute,
        english: element.getAttribute(attribute),
        french
      });
    }
  });
});

function updateFilterStatus(count) {
  lastVisibleProjectCount = count;
  if (filterStatus) filterStatus.textContent = interfaceText[activeLanguage].projectCount(count);
}

function applyLanguage(language, updateAddress) {
  activeLanguage = language;
  const isFrench = language === 'fr';
  document.documentElement.lang = language;

  localizedText.forEach(({ element, textNode, english }) => {
    const leadingSpace = textNode.nodeValue.match(/^\s*/)[0];
    const trailingSpace = textNode.nodeValue.match(/\s*$/)[0];
    const text = isFrench ? element.dataset.fr : english.trim();
    textNode.nodeValue = `${leadingSpace}${text}${trailingSpace}`;
  });

  localizedAttributes.forEach(({ element, attribute, english, french }) => {
    element.setAttribute(attribute, isFrench ? french : english);
  });

  languageButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });

  if (menuButton) {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-label', isOpen ? interfaceText[language].closeMenu : interfaceText[language].openMenu);
  }

  if (lastVisibleProjectCount !== null) updateFilterStatus(lastVisibleProjectCount);

  if (updateAddress) {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', language);
    window.history.replaceState(null, '', url);
  }
}

applyLanguage(activeLanguage, false);

languageButtons.forEach((button) => {
  button.addEventListener('click', () => applyLanguage(button.dataset.language, true));
});

function closeMenu() {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', interfaceText[activeLanguage].openMenu);
  navigation.classList.remove('is-open');
}

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? interfaceText[activeLanguage].openMenu : interfaceText[activeLanguage].closeMenu);
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });
}

const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle('is-active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });

    projectCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category.split(/\s+/).includes(filter);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    updateFilterStatus(visibleCount);
  });
});

document.querySelectorAll('#contact-form [required]').forEach((control) => {
  control.addEventListener('invalid', () => {
    const messages = interfaceText[activeLanguage];
    control.setCustomValidity(
      control.validity.typeMismatch && control.type === 'email' ? messages.invalidEmail : messages.required
    );
  });
  control.addEventListener('input', () => control.setCustomValidity(''));
  control.addEventListener('change', () => control.setCustomValidity(''));
});

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
const contactAddress = document.querySelector('.contact-email');
const requestType = document.querySelector('#request-type');

document.querySelectorAll('[data-contact-topic]').forEach((link) => {
  link.addEventListener('click', () => {
    if (requestType instanceof HTMLSelectElement) {
      requestType.value = link.dataset.contactTopic;
    }
  });
});

if (contactForm instanceof HTMLFormElement && contactAddress instanceof HTMLAnchorElement) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const selectedOption = requestType instanceof HTMLSelectElement ? requestType.selectedOptions[0] : null;
    const topic = selectedOption ? selectedOption.textContent.trim() : '';
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const subject = String(formData.get('subject') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const labels = interfaceText[activeLanguage];
    const body = `${labels.mailTopic}: ${topic}\n${labels.mailName}: ${name}\n${labels.mailEmail}: ${email}\n\n${message}`;
    const mailto = `${contactAddress.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    if (formStatus) formStatus.textContent = labels.mailStatus;
    window.location.href = mailto;
  });
}

const year = document.querySelector('#current-year');
if (year) year.textContent = String(new Date().getFullYear());
