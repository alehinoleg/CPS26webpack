import '../scss/style.scss'
import Swiper, { Pagination } from 'swiper'
import 'swiper/swiper-bundle.min.css'

Swiper.use([Pagination])

const swiper = new Swiper('.services-slider', {
  slidesPerView: 'auto',
  spaceBetween: 16,
  pagination: {
    el: '.swiper-pagination',
    clickable: true
  },
  breakpoints: {
    768: {
      enabled: false
    }
  },
  on: {
    disable() {
      this.wrapperEl.style.transitionDuration = '0ms'
      this.wrapperEl.style.transitionDelay = '0ms'
      this.pagination.render()
      this.pagination.update()
    }
  }
})

const buttonContentExpand = document.querySelector('.content__button--expand')
const buttonContentNarrow = document.querySelector('.content__button--narrow')
const contentDescriptionSecond = document.querySelector(
  '.content__description-second'
)

buttonContentExpand.addEventListener('click', () => {
  contentDescriptionSecond.classList.add('content__description-second--visible')
  buttonContentExpand.classList.add('content__button--none')
  buttonContentNarrow.classList.add('content__button--visible')
})

buttonContentNarrow.addEventListener('click', () => {
  contentDescriptionSecond.classList.remove(
    'content__description-second--visible'
  )
  buttonContentExpand.classList.remove('content__button--none')
  buttonContentNarrow.classList.remove('content__button--visible')
})

const buttonSwiperExpand = document.querySelector(
  '.content__button--swiper-expand'
)
const buttonSwiperNarrow = document.querySelector(
  '.content__button--swiper-narrow'
)
const swiperBlock = document.querySelector('.swiper-wrapper-flex')

buttonSwiperExpand.addEventListener('click', () => {
  swiperBlock.classList.add('swiper-wrapper-flex--expanded')
  buttonSwiperExpand.classList.add('hidden')
  buttonSwiperNarrow.classList.add('visible')
})

buttonSwiperNarrow.addEventListener('click', () => {
  swiperBlock.classList.remove('swiper-wrapper-flex--expanded')
  buttonSwiperExpand.classList.remove('hidden')
  buttonSwiperNarrow.classList.remove('visible')
})

const buttonExpandRepair = document.querySelector(
  '.content__button--expand-repair'
)
const buttonNarrowRepair = document.querySelector(
  '.content__button--narrow-repair'
)
const repairBlock = document.querySelector('.repair-block')

buttonExpandRepair.addEventListener('click', () => {
  buttonExpandRepair.classList.add('hidden')
  buttonNarrowRepair.classList.add('visible')
  repairBlock.classList.add('swiper-wrapper-flex--expanded')
})

buttonNarrowRepair.addEventListener('click', () => {
  buttonExpandRepair.classList.remove('hidden')
  buttonNarrowRepair.classList.remove('visible')
  repairBlock.classList.remove('swiper-wrapper-flex--expanded')
})

/* ===================== Всплывающие панели (меню / feedback / request-call) ===================== */

function bindPanel({
  openButtons,
  closeButton,
  panelEl,
  overlayEl,
  openClass,
  overlayVisibleClass
}) {
  function open() {
    panelEl.classList.add(openClass)
    overlayEl.classList.add(overlayVisibleClass)
    document.body.style.overflow = 'hidden'
  }

  function close() {
    panelEl.classList.remove(openClass)
    overlayEl.classList.remove(overlayVisibleClass)
    document.body.style.overflow = ''
  }

  openButtons.forEach((button) => button.addEventListener('click', open))
  closeButton.addEventListener('click', close)
  overlayEl.addEventListener('click', close)

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close()
  })
}

// --- меню ---
bindPanel({
  openButtons: document.querySelectorAll('.button--open-menu'),
  closeButton: document.querySelector('.button--close-menu'),
  panelEl: document.querySelector('.menu'),
  overlayEl: document.querySelector('.menu-overlay'),
  openClass: 'menu--open',
  overlayVisibleClass: 'menu-overlay--visible'
})

// --- форма обратной связи ---
bindPanel({
  openButtons: document.querySelectorAll('.button__chat'),
  closeButton: document.querySelector('.feedback__button-close'),
  panelEl: document.querySelector('.feedback'),
  overlayEl: document.querySelector('.feedback-overlay'),
  openClass: 'feedback--open',
  overlayVisibleClass: 'feedback-overlay--visible'
})

// --- заказать звонок ---
bindPanel({
  openButtons: document.querySelectorAll('.button__call'),
  closeButton: document.querySelector('.request-call__button-close'),
  panelEl: document.querySelector('.request-call'),
  overlayEl: document.querySelector('.request-call-overlay'),
  openClass: 'request-call--open',
  overlayVisibleClass: 'request-call-overlay--visible'
})
