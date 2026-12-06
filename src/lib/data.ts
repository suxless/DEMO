export const PHONE_DISPLAY = '+7 (987) 104-40-20'
export const PHONE_RAW = '+79871044020'
export const PHONE_LINK = `tel:${PHONE_RAW}`
export const WHATSAPP_LINK = 'https://wa.me/79871044020'
export const ADDRESS = 'г. Кумертау, ул. Ломоносова, 20А'
export const MAP_ORG_ID = '180814848821'
export const MAPS_LINK =
  'https://yandex.ru/maps/org/avr/180814848821'

export const IMAGES = {
  hero: 'https://storage.yandexcloud.net/lovarus-cloud-prod-platform-20261111/vibebuilder/projects/cb95ead5-569b-437d-8de3-c7dc968a61a6/images/7930b9d8-ec69-4e6f-886e-057ac30d2b23.jpg',
  kitchen:
    'https://storage.yandexcloud.net/lovarus-cloud-prod-platform-20261111/vibebuilder/projects/cb95ead5-569b-437d-8de3-c7dc968a61a6/images/6c898fc7-ea64-4765-9d45-160a8cad2f53.jpg',
  wardrobe:
    'https://storage.yandexcloud.net/lovarus-cloud-prod-platform-20261111/vibebuilder/projects/cb95ead5-569b-437d-8de3-c7dc968a61a6/images/156867f0-e940-4e50-88d6-dc15bda045bc.jpg',
  bedroom:
    'https://storage.yandexcloud.net/lovarus-cloud-prod-platform-20261111/vibebuilder/projects/cb95ead5-569b-437d-8de3-c7dc968a61a6/images/b07bde71-9dd0-45cc-909b-b8133dd434e3.jpg',
}

export const NAV = [
  { href: '#catalog', label: 'Мебель' },
  { href: '#advantages', label: 'Почему мы' },
  { href: '#process', label: 'Как работаем' },
  { href: '#contacts', label: 'Контакты' },
]

export const PRODUCTS = [
  {
    id: 'kitchen',
    title: 'Кухни',
    desc: 'Угловые и прямые кухни по индивидуальным размерам. Столешницы, фартуки, точная подгонка под ваше помещение.',
    price: 'от 50 000 ₽',
    image: IMAGES.kitchen,
  },
  {
    id: 'wardrobe',
    title: 'Гардеробные',
    desc: 'Гардеробные системы под ваши размеры: корпус и фасады из ЛДСП Lamarty, надёжная фурнитура Boyard.',
    price: 'от 35 000 ₽',
    image: IMAGES.wardrobe,
  },
  {
    id: 'bedroom',
    title: 'Шкафы и спальни',
    desc: 'Шкафы-купе, комоды, кровати и мебель для спальни, гостиной и детской — в едином стиле и цвете.',
    price: 'по расчёту',
    image: IMAGES.bedroom,
  },
  {
    id: 'bath',
    title: 'Мебель для ванной и тумбы',
    desc: 'Влагостойкие тумбы, полки и фасады, а также мебельные щиты и фасады от производителя.',
    price: 'по расчёту',
    image:
      'https://images.pexels.com/photos/6585757/pexels-photo-6585757.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
]

export const ADVANTAGES = [
  {
    title: 'От производителя',
    desc: 'Собственное производство — без посредников и наценок салонов.',
  },
  {
    title: 'Бесплатный замер',
    desc: 'Замерщик приедет бесплатно и поможет определиться с проектом.',
  },
  {
    title: 'Качественные материалы',
    desc: 'ЛДСП Lamarty и фурнитура Boyard — проверенные поставщики.',
  },
  {
    title: 'Индивидуальные размеры',
    desc: 'Каждое изделие делаем точно под ваше помещение и задачи.',
  },
  {
    title: 'Скидки и акции',
    desc: 'Регулярные акции и скидки — уточняйте при заявке.',
  },
  {
    title: 'Оплата картой',
    desc: 'Удобные способы оплаты, работаем по предварительной записи.',
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Заявка',
    desc: 'Позвоните или напишите нам — обсудим задачу и пожелания.',
  },
  {
    step: '02',
    title: 'Замер',
    desc: 'Бесплатный замер на объекте, подбор материалов и фурнитуры.',
  },
  {
    step: '03',
    title: 'Проект',
    desc: 'Дизайн-проект и точный расчёт стоимости до начала работ.',
  },
  {
    step: '04',
    title: 'Производство',
    desc: 'Изготавливаем мебель на собственном производстве.',
  },
  {
    step: '05',
    title: 'Установка',
    desc: 'Доставка, сборка и установка — мебель готова к использованию.',
  },
]

export const REVIEWS = [
  {
    id: 'review-1',
    author: 'Елизавета Л.',
    text: 'Заказывали кухню по своим размерам — всё сделали аккуратно, замер приехал делать быстро. Кухня стоит отлично, спасибо!',
  },
  {
    id: 'review-2',
    author: 'Клиент с Яндекс.Карт',
    text: 'Хорошее соотношение цены и качества. Фасады ровные, фурнитура не заедает, установили в срок.',
  },
  {
    id: 'review-3',
    author: 'Клиент с Яндекс.Карт',
    text: 'Делали гардеробную. Приятные в общении, помогли с выбором материалов, результатом довольны.',
  },
]
