// Все тексты сайта. Страницу по ним собирает app.js.
// Правите русский текст: поправьте рядом и английский, структура у них одна.

// Плейблы на первом экране. Файлы лежат в projects/<id>/, обложки и иконки в Image/.
const PLAYABLES = [
  {
    id: 'water-power',
    name: 'Water Power',
    store: 'https://play.google.com/store/apps/details?id=com.mountaincreekgames.waterpower',
    extra: 'projects/water-power-night/',
    text: {
      ru: 'Ставьте водяные колёса, расширяйте реку и смотрите, как вокруг растёт город.',
      en: 'Build water wheels, widen the river and watch the town grow around it.'
    },
    extraText: { ru: 'Ночная версия', en: 'Night version' }
  },
  {
    id: 'moon-pioneer',
    name: 'Moon Pioneer',
    store: 'https://play.google.com/store/apps/details?id=com.norwichsidegames.tothemoon',
    text: {
      ru: 'Сядьте на Луну, добудьте нефть, запустите завод пластика и улетите на ракете.',
      en: 'Land on the Moon, pump oil, start a plastic plant and leave on the rocket.'
    }
  },
  {
    id: 'oil-miner',
    name: 'Oil Miner',
    store: 'https://play.google.com/store/apps/details?id=com.lilacwoodgames.oilman',
    text: {
      ru: 'Спуститесь в шахту с киркой, соберите кристаллы, поставьте насосы и уплывите с острова.',
      en: 'Go down the mine with a pick, collect crystals, set up pumps and sail off the island.'
    }
  }
];

// Игры, которые тестировал. Скачивания: Google Play, декабрь 2026.
const GAMES = [
  { name: 'Moon Pioneer', image: 'Image/Pioner.jpg', downloads: { ru: '10 млн+ скачиваний', en: '10M+ downloads' }, link: 'https://play.google.com/store/apps/details?id=com.norwichsidegames.tothemoon' },
  { name: 'Idle Lumberjack 2', image: 'Image/Lumberjack.jpg', downloads: { ru: '10 млн+ скачиваний', en: '10M+ downloads' }, link: 'https://play.google.com/store/apps/details?id=by.hitbox.magicwoods' },
  { name: 'Oil Miner', image: 'Image/Oilman.jpg', downloads: { ru: '5 млн+ скачиваний', en: '5M+ downloads' }, link: 'https://play.google.com/store/apps/details?id=com.lilacwoodgames.oilman' },
  { name: 'Water Power', image: 'Image/Water_power.jpg', downloads: { ru: '5 млн+ скачиваний', en: '5M+ downloads' }, link: 'https://play.google.com/store/apps/details?id=com.mountaincreekgames.waterpower' },
  { name: 'Camp Defense', image: 'Image/Camp_Defense.jpg', downloads: { ru: '1 млн+ скачиваний', en: '1M+ downloads' }, link: 'https://play.google.com/store/apps/details?id=com.stereo7games.tl' },
  { name: 'Arcane Crystals', image: 'Image/PuzzlerPG.jpg', downloads: { ru: '50 тыс.+ скачиваний', en: '50K+ downloads' }, link: 'https://play.google.com/store/apps/details?id=com.finiki.ac.puzzlerpg' },
  { name: 'Beekeeper', image: 'Image/Beekeeper.jpg', downloads: { ru: 'Снята с Google Play', en: 'No longer on Google Play' } }
];

const CONTENT = {
  ru: {
    title: 'Павел Бадмаев, QA-инженер мобильных игр',
    description: 'QA-инженер в мобильных играх с 2021 года: Stereo 7, Playphoria, Finiki Games. На сайте можно поиграть в playable-рекламу, посмотреть опыт и инструменты.',
    ui: {
      navDoes: 'Что умею', navExperience: 'Опыт', navGames: 'Игры', navContact: 'Контакты',
      name: 'Павел Бадмаев',
      lead: 'QA-инженер. Тестирую мобильные игры с 2021 года и делаю playable-рекламу для Playphoria.',
      write: 'Написать в Telegram', mail: 'Почта',
      pick: 'Поиграйте прямо здесь',
      play: 'Играть', stop: 'Остановить игру', full: 'На весь экран', store: 'Игра в Google Play',
      playableNote: 'Каждая реклама умещается в один HTML-файл до 1 МБ и не обращается к сети. Сделаны на three.js под слабые Android-телефоны.',
      experience: 'Опыт', games: 'Игры, которые я тестировал',
      gamesNote: 'Вместе их скачали больше 30 миллионов раз. Данные Google Play, декабрь 2026.',
      does: 'Что я умею', doesNote: 'Работаю с нейросетями, понимаю, как устроен результат, и проверяю его замерами.',
      contact: 'Контакты',
      contactText: 'Открыт к позициям в игровом и продуктовом QA, удалённо или с релокацией. Тестовое задание сделаю.',
      more: 'Показать ещё', less: 'Свернуть', now: 'сейчас'
    },
    facts: ['5+ лет в QA', '10+ релизов', 'Работаю удалённо'],
    jobs: [
      { company: 'Playphoria', url: 'https://www.playphoria.io/', role: 'Разработчик playable-рекламы', from: '2026-08', items: [
        'Сделал плейблы для Water Power, Moon Pioneer и Oil Miner: three.js, один HTML-файл до 1 МБ',
        'Собираю их под требования рекламных сетей: AppLovin, Mintegral, Google, Meta, Unity Ads, TikTok',
        'Оптимизирую загрузку, FPS и размер под слабые Android-телефоны'
      ] },
      { company: 'Finiki Games', url: 'https://finiki.games/', role: 'QA Engineer', from: '2024-09', to: '2026-09', items: [
        'Тестировал match-3 RPG <a href="https://play.google.com/store/apps/details?id=com.finiki.ac.puzzlerpg" target="_blank" rel="noopener">Arcane Crystals</a> (раньше PuzzlerPG)',
        'Проверял клиент-серверную часть с обеих сторон, правил и валидировал JSON на сервере',
        'Принимал фичи и тестировал их в редакторе Unity'
      ] },
      { company: 'Playphoria', url: 'https://www.playphoria.io/', role: 'QA', from: '2021-12', to: '2024-08', items: [
        'Тестировал готовые игры, прототипы и внутреннюю платформу компании на Android, iOS и в Unity',
        'Регрессионное, интеграционное, функциональное и нефункциональное тестирование, A/B-тесты',
        'Автоматизация на Appium',
        'Загрузка билдов в Google Play и App Store, скриншоты для сторов',
        'Сбор логов через Charles, adb logcat и iMazing',
        'Интеграция с GameAnalytics',
        'Подготовка и актуализация тестовой документации',
        'Идеи для новых и текущих проектов',
        'Модерация Discord-серверов, загрузка ассетов из Asset Store на сервер компании'
      ] },
      { company: 'Stereo 7', url: 'https://www.stereo7.com/', role: 'QA Engineer', from: '2021-02', to: '2021-12', items: [
        'Искал и описывал баги в новых фичах',
        'Проверял клиент-серверную архитектуру через Postman',
        'Выпускал новые версии в Google Play, проводил A/B-тесты',
        'Работал с Firebase, собирал логи через Charles, adb logcat и iMazing',
        'Отвечал игрокам в поддержке, частично вёл проекты'
      ] },
      { company: 'VK Testers', role: 'Тестировщик', from: '2020-12', to: '2021-01', items: ['Тестирование приложений ВКонтакте'] },
      { company: 'uTest', role: 'Краудтестер', from: '2020-06', to: '2020-11', items: ['Тест-кейсы и баг-репорты'] }
    ],
    does: [
      { name: 'Playable-реклама и браузерные игры',
        text: 'Переношу уровень игры из Unity в один HTML-файл до 1 МБ. Делаю и свои игры, в том числе онлайн.',
        tools: 'three.js, WebGL, JavaScript, Unity, Blender' },
      { name: 'Оптимизация под слабые телефоны',
        text: 'Меряю FPS и загрузку на настоящем Redmi Note 11, нахожу и убираю то, что тормозит.',
        tools: 'adb, профилирование, шейдеры, сжатие' },
      { name: 'Разработка с ИИ-агентами',
        text: 'Веду несколько агентов параллельно. Результат проверяют отдельный агент и автотесты.',
        tools: 'Claude Code, Codex, MCP, свои скиллы и хуки' },
      { name: 'Видео, картинки и звук нейросетями',
        text: 'Делаю рекламные ролики для игр, от сценария до монтажа. Больше 700 генераций видео.',
        tools: 'Seedance, GPT Image, ElevenLabs, FFmpeg' },
      { name: 'Сервисы на открытых моделях',
        text: 'Собрал голосовой переводчик, который отвечает голосом говорящего.',
        tools: 'Whisper, Qwen, FastAPI, аренда GPU' },
      { name: 'Тестирование и автоматизация',
        text: 'Регресс, клиент-сервер, аналитика, релизы в сторы. Пишу свои инструменты: <a href="https://github.com/pablizho/adb-bot" target="_blank" rel="noopener">adb-bot</a>, <a href="https://github.com/pablizho/screen-recorder" target="_blank" rel="noopener">screen-recorder</a>.',
        tools: 'Charles, Postman, Appium, Firebase, Jira' }
    ]
  },

  en: {
    title: 'Pavel Badmaev, mobile games QA engineer',
    description: 'QA engineer in mobile games since 2021: Stereo 7, Playphoria, Finiki Games. Play the playable ads right on the page, then see the experience and the tools.',
    ui: {
      navDoes: 'What I do', navExperience: 'Experience', navGames: 'Games', navContact: 'Contact',
      name: 'Pavel Badmaev',
      lead: 'QA engineer. I have tested mobile games since 2021, and I build playable ads for Playphoria.',
      write: 'Message on Telegram', mail: 'Email',
      pick: 'Play one right here',
      play: 'Play', stop: 'Stop the game', full: 'Full screen', store: 'The game on Google Play',
      playableNote: 'Each ad is a single HTML file under 1 MB that makes no network requests. Built with three.js for low-end Android phones.',
      experience: 'Experience', games: 'Games I tested',
      gamesNote: 'Downloaded more than 30 million times in total. Google Play data, December 2026.',
      does: 'What I do', doesNote: 'I work with AI, understand how the result is built, and check it by measuring.',
      contact: 'Contact',
      contactText: 'Open to QA roles in games and product, remote or with relocation. Test assignments are welcome.',
      more: 'Show more', less: 'Show less', now: 'now'
    },
    facts: ['5+ years in QA', '10+ releases', 'Working remotely'],
    jobs: [
      { company: 'Playphoria', url: 'https://www.playphoria.io/', role: 'Playable ads developer', from: '2026-08', items: [
        'Built the playables for Water Power, Moon Pioneer and Oil Miner: three.js, a single HTML file under 1 MB each',
        'Package them to the ad networks\' requirements: AppLovin, Mintegral, Google, Meta, Unity Ads, TikTok',
        'Optimise loading, FPS and file size for low-end Android phones'
      ] },
      { company: 'Finiki Games', url: 'https://finiki.games/', role: 'QA Engineer', from: '2024-09', to: '2026-09', items: [
        'Tested the match-3 RPG <a href="https://play.google.com/store/apps/details?id=com.finiki.ac.puzzlerpg" target="_blank" rel="noopener">Arcane Crystals</a> (formerly PuzzlerPG)',
        'Checked the client-server part from both sides, edited and validated JSON on the server',
        'Accepted features and tested them in the Unity editor'
      ] },
      { company: 'Playphoria', url: 'https://www.playphoria.io/', role: 'QA', from: '2021-12', to: '2024-08', items: [
        'Tested released games, prototypes and the company\'s internal platform on Android, iOS and in Unity',
        'Regression, integration, functional and non-functional testing, A/B tests',
        'Test automation with Appium',
        'Build uploads to Google Play and the App Store, store screenshots',
        'Log capture with Charles, adb logcat and iMazing',
        'GameAnalytics integration',
        'Wrote and maintained test documentation',
        'Ideas for new and current projects',
        'Discord server moderation, Asset Store uploads to the company server'
      ] },
      { company: 'Stereo 7', url: 'https://www.stereo7.com/', role: 'QA Engineer', from: '2021-02', to: '2021-12', items: [
        'Found and documented bugs in new features',
        'Tested the client-server architecture with Postman',
        'Released new versions on Google Play, ran A/B tests',
        'Worked with Firebase, captured logs with Charles, adb logcat and iMazing',
        'Handled customer support and part of the project management'
      ] },
      { company: 'VK Testers', role: 'Tester', from: '2020-12', to: '2021-01', items: ['Testing VKontakte apps'] },
      { company: 'uTest', role: 'Crowd tester', from: '2020-06', to: '2020-11', items: ['Test cases and bug reports'] }
    ],
    does: [
      { name: 'Playable ads and browser games',
        text: 'I turn a level of a Unity game into one HTML file under 1 MB. I make my own games too, online ones included.',
        tools: 'three.js, WebGL, JavaScript, Unity, Blender' },
      { name: 'Optimisation for low-end phones',
        text: 'I measure FPS and loading on a real Redmi Note 11, then find and remove what slows it down.',
        tools: 'adb, profiling, shaders, compression' },
      { name: 'Development with AI agents',
        text: 'I run several agents in parallel. A separate agent and automated tests check the result.',
        tools: 'Claude Code, Codex, MCP, my own skills and hooks' },
      { name: 'Video, images and sound with AI',
        text: 'I make ad videos for games, from script to editing. More than 700 video generations so far.',
        tools: 'Seedance, GPT Image, ElevenLabs, FFmpeg' },
      { name: 'Services on open models',
        text: 'I built a voice interpreter that answers in the speaker\'s own voice.',
        tools: 'Whisper, Qwen, FastAPI, rented GPUs' },
      { name: 'Testing and automation',
        text: 'Regression, client-server, analytics, store releases. I write my own tools: <a href="https://github.com/pablizho/adb-bot" target="_blank" rel="noopener">adb-bot</a>, <a href="https://github.com/pablizho/screen-recorder" target="_blank" rel="noopener">screen-recorder</a>.',
        tools: 'Charles, Postman, Appium, Firebase, Jira' }
    ]
  }};
