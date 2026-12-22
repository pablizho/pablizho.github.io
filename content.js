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
      does: 'Что я умею', doesNote: 'Мой основной инструмент сейчас: нейросети. Я понимаю, как устроено то, что они делают, и проверяю результат замерами, а не на глаз.',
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
        text: 'Переношу уровень мобильной игры из Unity в браузер: модели, анимации, баланс и звук беру из самой игры. На выходе один HTML-файл до 1 МБ, который принимают рекламные сети. Делаю и свои игры, в том числе онлайн на шестерых с сервером и ботами.',
        tools: 'three.js, WebGL, GLSL, JavaScript, Vite, Node.js, Unity, Blender, MRAID' },
      { name: 'Оптимизация под слабые телефоны',
        text: 'Меряю FPS, рывки и холодный запуск на настоящем Redmi Note 11, а не на компьютере. Нахожу, что тормозит: шейдеры, отрисовка, размер. Ночная версия Water Power стала вдвое легче: 0,98 МБ вместо 1,93.',
        tools: 'adb, профилирование GPU и CPU, сжатие моделей, текстур и звука' },
      { name: 'Разработка с ИИ-агентами',
        text: 'Ставлю задачу с измеримым критерием, веду несколько агентов параллельно, а результат проверяют отдельный агент и автотесты. Собрал для этого библиотеку из 18 своих скиллов и хуков, которые не дают агенту сломать проект.',
        tools: 'Claude Code, Codex, MCP, субагенты, скиллы, хуки, Git' },
      { name: 'Видео, картинки и звук нейросетями',
        text: 'Делаю рекламные ролики для мобильных игр: сценарий, раскадровка, стартовые кадры, промпт и разбор результата по кадрам. С сентября 2026 провёл больше 700 генераций видео и веду журнал того, что сработало и почему.',
        tools: 'Seedance, MiniMax, GPT Image, ElevenLabs, FFmpeg' },
      { name: 'Сервисы на открытых моделях',
        text: 'Разворачиваю нейросети на арендованных видеокартах и собираю из них рабочие программы. Пример: голосовой переводчик для живого разговора. Он распознаёт речь, переводит и отвечает голосом говорящего.',
        tools: 'Whisper, Qwen, llama.cpp, Python, FastAPI, WebSocket, Cloudflare' },
      { name: 'Тестирование и автоматизация',
        text: 'Регресс, клиент-сервер, аналитика, A/B-тесты и релизы в сторы. Если готового инструмента нет, пишу свой: <a href="https://github.com/pablizho/adb-bot" target="_blank" rel="noopener">adb-bot</a> повторяет записанный тест на любом Android, <a href="https://github.com/pablizho/screen-recorder" target="_blank" rel="noopener">screen-recorder</a> снимает экран вместе с курсором.',
        tools: 'Charles, Postman, adb logcat, iMazing, Appium, Firebase, GameAnalytics, Jira' }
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
      does: 'What I do', doesNote: 'AI is my main tool. I understand how the things it makes work, and I check the result by measuring, not by eye.',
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
        text: 'I bring a level of a mobile game from Unity to the browser, with the models, animations, balance and sound taken from the game itself. The result is one HTML file under 1 MB that ad networks accept. I also make my own games, including an online one for six players with a server and bots.',
        tools: 'three.js, WebGL, GLSL, JavaScript, Vite, Node.js, Unity, Blender, MRAID' },
      { name: 'Optimisation for low-end phones',
        text: 'I measure FPS, stutters and cold start on a real Redmi Note 11, not on a desktop, and find what slows the game down: shaders, drawing or size. The night version of Water Power is now half the weight: 0.98 MB instead of 1.93.',
        tools: 'adb, GPU and CPU profiling, model, texture and audio compression' },
      { name: 'Development with AI agents',
        text: 'I set a task with a measurable criterion and run several agents in parallel; a separate agent and automated tests check the result. For this I built a library of 18 skills of my own, plus hooks that keep an agent from breaking the project.',
        tools: 'Claude Code, Codex, MCP, subagents, skills, hooks, Git' },
      { name: 'Video, images and sound with AI',
        text: 'I make ad videos for mobile games: script, storyboard, start frames, prompt and a frame-by-frame review of the result. Since September 2026 I have run more than 700 video generations and keep a log of what worked and why.',
        tools: 'Seedance, MiniMax, GPT Image, ElevenLabs, FFmpeg' },
      { name: 'Services on open models',
        text: 'I deploy neural networks on rented GPUs and build working software from them. One example is a voice interpreter for live conversation: it recognises speech, translates it and answers in the speaker\'s own voice.',
        tools: 'Whisper, Qwen, llama.cpp, Python, FastAPI, WebSocket, Cloudflare' },
      { name: 'Testing and automation',
        text: 'Regression, client-server, analytics, A/B tests and store releases. When there is no ready tool, I write one: <a href="https://github.com/pablizho/adb-bot" target="_blank" rel="noopener">adb-bot</a> replays a recorded test on any Android, <a href="https://github.com/pablizho/screen-recorder" target="_blank" rel="noopener">screen-recorder</a> captures the screen together with the cursor.',
        tools: 'Charles, Postman, adb logcat, iMazing, Appium, Firebase, GameAnalytics, Jira' }
    ]
  }};
