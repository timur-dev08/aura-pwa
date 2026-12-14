(function (global) {
  'use strict';

  var language = 'ru';
  var originalTitle = null;
  var textOriginals = new Map();
  var attrOriginals = new Map();
  var observer = null;

  var EXACT = {
    'атмосфера вокруг и внутри тебя': 'the atmosphere around you and within you',
    'Как тебя зовут?': "What's your name?",
    'Что про тебя? Можно несколько': 'What about you? Pick any',
    'Начать ✨': 'Start ✨',
    '📊 Статистика': '📊 Statistics',
    'Статистика Ауры': 'Aura statistics',
    'AURA — Статистика': 'AURA — Statistics',
    'Пока недостаточно данных.': 'Not enough data yet.',
    'Заходи в приложение каждый день, чтобы увидеть график!': 'Open the app every day to see your chart!',
    'Средняя Аура': 'Average Aura',
    'Лучший день': 'Best day',
    'Динамика за последние 7 дней': 'Trend over the last 7 days',
    'Загрузка…': 'Loading…',
    'Индекс самочувствия': 'Wellbeing index',
    'АУРА': 'AURA',
    '💞 Круг заботы': '💞 Care circle',
    'Имя (например, мама)': 'Name (e.g., mom)',
    'Город (например, Сочи)': 'City (e.g., Sochi)',
    'Добавить': 'Add',
    'Отмена': 'Cancel',
    '➕ Добавить близкого человека': '➕ Add a loved one',
    '🛡 Щиты дня': '🛡 Daily shields',
    '🎯 Вызов дня': '🎯 Challenge of the day',
    '🗓 Ваш день — умный план': '🗓 Your day — a smart plan',
    '⏰ Следующие 24 часа': '⏰ Next 24 hours',
    '📅 На неделю': '📅 7-day forecast',
    '💧 Влажность': '💧 Humidity',
    '☀️ УФ-индекс': '☀️ UV index',
    '💨 Ветер': '💨 Wind',
    '🌡 Ощущается': '🌡 Feels like',
    '🌅 Солнце': '🌅 Sun',
    'Восход': 'Sunrise',
    'Закат': 'Sunset',
    '🌧 Вероятность осадков': '🌧 Chance of rain',
    '❤️ Здоровье': '❤️ Health',
    '📅 Планы на день': '📅 Plans for the day',
    'Введите город…': 'Enter a city…',
    'Найти': 'Search',
    'Популярные города:': 'Popular cities:',
    'Москва': 'Moscow',
    'Санкт-Петербург': 'Saint Petersburg',
    'Краснодар': 'Krasnodar',
    'Новосибирск': 'Novosibirsk',
    'Екатеринбург': 'Yekaterinburg',
    'Казань': 'Kazan',
    'Сочи': 'Sochi',
    'Ростов-на-Дону': 'Rostov-on-Don',
    'Настройки': 'Settings',
    'Язык': 'Language',
    'Русский': 'Russian',
    'Назад': 'Back',
    'Как тебя зовут': 'Your name',
    'Имя': 'Name',
    'Что про тебя': 'About you',
    'Тема оформления': 'Appearance',
    '🌙 Тёмная': '🌙 Dark',
    '☀️ Светлая': '☀️ Light',
    'AURA · атмосфера вокруг и внутри тебя': 'AURA · the atmosphere around you and within you',
    'Установить Aura': 'Install Aura',
    'Поделиться → На экран «Домой»': 'Share → Add to Home Screen',
    'Закрыть': 'Close',
    'Моя локация': 'My location',
    'Определяю…': 'Locating…',
    'Город не определён': 'City not found',
    'Выберите город из списка ниже': 'Choose a city from the list below',
    'Нужен доступ к геопозиции': 'Location access is needed',
    'Загружаю погоду…': 'Loading weather…',
    'Пробую резервный источник…': 'Trying a backup source…',
    'Город': 'City',
    'Данные повреждены': 'Data is corrupted',
    'Попробуйте позже': 'Please try again later',
    'Неверные координаты': 'Invalid coordinates',
    'Выберите город заново': 'Choose the city again',
    'Не удалось загрузить погоду': "Couldn't load the weather",
    'Проверьте интернет и выберите город ещё раз': 'Check your connection and choose the city again',
    'Нет связи — данные из кэша': 'Offline — cached data',
    'Город не найден': 'City not found',
    'Ошибка поиска': 'Search error',
    'Проверьте интернет и попробуйте ещё раз': 'Check your connection and try again',
    'Заполните оба поля': 'Fill in both fields',
    'Ищу город…': 'Searching for the city…',
    'Нет данных': 'No data',
    'Таймаут': 'Timeout',
    'Загружаю…': 'Loading…',
    'Осадков не ожидается': 'No precipitation expected',
    'низкий': 'low',
    'умеренный': 'moderate',
    'высокий': 'high',
    'оч. высокий': 'very high',
    'экстремальный': 'extreme',
    'Сегодня': 'Today',
    'Сейчас': 'Now',
    '✅ Всё спокойно': '✅ All calm',
    '☀️ Экстремальный УФ — напомни про защиту': '☀️ Extreme UV — remind them to protect themselves',
    '❗ Тяжёлый погодный день — позвони, поддержи': '❗ A tough weather day — call and cheer them up',
    '🥶 Сильный холод — проверь, тепло ли одеты': '🥶 Severe cold — check that they are dressed warmly',
    'Добавь родителей, детей, друзей — AURA будет следить за их погодой и подскажет, когда стоит позвонить ☎️': 'Add your parents, children and friends — AURA will follow their weather and tell you when it is worth calling ☎️',
    '✅ Опасных окон в ближайшие сутки нет': '✅ No dangerous periods in the next 24 hours',
    'Ясно': 'Clear',
    'Преимущественно ясно': 'Mainly clear',
    'Переменная облачность': 'Partly cloudy',
    'Пасмурно': 'Overcast',
    'Туман': 'Fog',
    'Изморозь': 'Freezing fog',
    'Морось': 'Drizzle',
    'Сильная морось': 'Heavy drizzle',
    'Ледяная морось': 'Freezing drizzle',
    'Небольшой дождь': 'Light rain',
    'Дождь': 'Rain',
    'Сильный дождь': 'Heavy rain',
    'Ледяной дождь': 'Freezing rain',
    'Небольшой снег': 'Light snow',
    'Снег': 'Snow',
    'Сильный снег': 'Heavy snow',
    'Снежная крупа': 'Snow grains',
    'Ливень': 'Rain shower',
    'Сильный ливень': 'Heavy rain shower',
    'Снегопад': 'Snow shower',
    'Сильный снегопад': 'Heavy snow shower',
    'Гроза': 'Thunderstorm',
    'Гроза с градом': 'Thunderstorm with hail',
    '💗 Метеочувствительный': '💗 Weather-sensitive',
    '🤧 Аллергик': '🤧 Allergy-prone',
    '🏃 Спортсмен': '🏃 Athlete',
    '👶 Гуляю с детьми': '👶 Out with kids',
    '🚗 Водитель': '🚗 Driver',
    '👵 Забочусь о пожилых': '👵 Caring for elders',
    'Отличное': 'Excellent',
    'Идеальный день для любых активностей на улице': 'A perfect day for any outdoor activity',
    'Хорошее': 'Good',
    'Комфортно почти всем — гуляй и тренируйся': 'Comfortable for almost everyone — go for a walk or work out',
    'Умеренное': 'Moderate',
    'Следуй советам ниже, и всё будет в порядке': 'Follow the tips below and you will be fine',
    'Тяжёлое': 'Difficult',
    'Погода давит — снизь нагрузку и пей воду': 'The weather is tough — take it easy and drink water',
    'Опасное': 'Dangerous',
    'Без необходимости не выходи на улицу': 'Stay indoors unless you really need to go out',
    'УФ': 'UV',
    'Жара': 'Heat',
    'Холод': 'Cold',
    'Ветер': 'Wind',
    'Осадки': 'Rain',
    'ок': 'ok',
    'внимание': 'caution',
    'риск': 'risk',
    'опасно': 'danger',
    'Лучшее окно для тренировки': 'Best window for a workout',
    'Идеальное время для прогулки': 'Perfect time for a walk',
    'Пик жары — будь в тени, пей воду': 'Peak heat — stay in the shade and drink water',
    'Жарко — пей больше воды': 'Hot — drink more water',
    'Максимальный УФ — крем и головной убор': 'Peak UV — sunscreen and a hat',
    'Высокая вероятность дождя': 'High chance of rain',
    'Сильный холод — минимум времени снаружи': 'Severe cold — keep time outdoors to a minimum',
    'Лучшее время проветрить дом': 'Best time to air out your home',
    'Возьми зонт и успей проветрить дом до дождя ☂️': 'Take an umbrella and air out your home before the rain ☂️',
    'Ходи осторожно: маленькие шаги, руки из карманов 🐧': 'Walk carefully: short steps, hands out of your pockets 🐧',
    'Погода идеальна — 20 минут прогулки на свежем воздухе 🌳': 'The weather is perfect — 20 minutes of fresh-air walking 🌳',
    '10 минут прогулки + стакан воды прямо сейчас 🚶': '10 minutes of walking + a glass of water right now 🚶',
    'Побереги себя: отдых, вода и никакой спешки 💙': 'Take care of yourself: rest, water and no rushing 💙',
    'УФ высокий: SPF 30+, загорать лучше до 11:00 или после 17:00': 'UV is high: SPF 30+, best to sunbathe before 11:00 or after 17:00',
    '🧴 УФ умеренный: лёгкой защиты кожи достаточно': '🧴 Moderate UV: light skin protection is enough',
    '🧴 УФ экстремальный: SPF 50, солнце только до 11:00 и после 17:00': '🧴 Extreme UV: SPF 50, sun only before 11:00 and after 17:00',
    '❤️ Опасная нагрузка на сердце: детям и пожилым лучше остаться дома': '❤️ Dangerous strain on the heart: children and older people should stay home',
    '❤️ Жара: пожилым и детям — минимум времени на улице': '❤️ Heat: older people and children should spend minimal time outdoors',
    '🥶 Сильный мороз: берегите лицо и руки, сократите время на улице': '🥶 Severe frost: protect your face and hands, limit time outdoors',
    '🌵 Воздух сухой: поможет увлажнитель и крем для кожи': '🌵 Dry air: a humidifier and skin cream will help',
    '🥵 Влажно и жарко: включите кондиционер или осушитель': '🥵 Humid and hot: turn on the air conditioner or dehumidifier',
    'Давление падает — метеочувствительным стоит снизить нагрузку': 'Pressure is falling — weather-sensitive people should reduce their load',
    '📈 Давление растёт — метеочувствительным пить больше воды': '📈 Pressure is rising — weather-sensitive people should drink more water',
    '🌿 Сухо и ветрено: пыльца разносится активнее — аллергикам быть осторожнее': '🌿 Dry and windy: pollen spreads faster — allergy-prone people should be careful',
    '🌪 Очень сильный ветер — берегите голову и глаза на улице': '🌪 Very strong wind — protect your head and eyes outdoors',
    '🤧 Пик пыльцы 05:00–10:00 — прогулки лучше планировать вечером': '🤧 Peak pollen 05:00–10:00 — plan walks for the evening',
    '👶 Ребёнку крем от солнца — детская кожа чувствительнее': '👶 Sunscreen for your child — kids’ skin is more sensitive',
    'На тренировке: +0,5 л воды на каждый час нагрузки': 'During a workout: +0.5 L of water per hour of exercise',
    '☂️ В ближайшие 12 часов возможен дождь — возьмите зонт': '☂️ Rain is possible in the next 12 hours — take an umbrella',
    '✅ Ближайшие 12 часов — без осадков': '✅ No precipitation in the next 12 hours',
    '🌳 Отличный день для прогулки на свежем воздухе': '🌳 A great day for a walk in the fresh air',
    '🏠 Прогулки лучше перенести на утро или вечер после 19:00': '🏠 Better to move walks to the morning or after 19:00',
    'Холодно для долгих прогулок — одевайтесь теплее': 'Too cold for long walks — dress warmer',
    '🚗 Выезжай с запасом времени, держи дистанцию': '🚗 Leave extra time, keep your distance',
    '🚗 Плавные манёвры, дистанция в два раза больше': '🚗 Smooth manoeuvres, double the following distance',
    '🚗 Ближний свет + противотуманки, скорость ниже': '🚗 Low beams + fog lights, lower speed',
    '🕶 Солнце может слепить — очки за рулём': '🕶 The sun can dazzle you — wear sunglasses while driving',
    '🚗 Дождь: держите дистанцию, дороги скользкие': '🚗 Rain: keep your distance, roads are slippery',
    'Снег: осторожно, возможен гололёд': 'Snow: be careful, ice is possible',
    '🚗 Туман: снизьте скорость, включите противотуманки': '🚗 Fog: slow down, turn on fog lights',
    '👕 Лёгкая одежда, головной убор обязателен': '👕 Light clothes, a hat is a must',
    '👕 Футболка и лёгкие брюки': '👕 T-shirt and light trousers',
    '🧥 Лёгкая кофта или ветровка': '🧥 Light sweater or windbreaker',
    '🧥 Куртка, защищающая от ветра': '🧥 Windproof jacket',
    '🧥 Тёплая куртка и закрытая обувь': '🧥 Warm jacket and closed shoes',
    '🧣 Тёплая куртка, шапка и перчатки': '🧣 Warm jacket, hat and gloves',
    'Пуховик, шапка, шарф и перчатки': 'Puffer jacket, hat, scarf and gloves',
    'Спортрежим: идеального окна сегодня нет — тренируйся в зале': 'Sport mode: no ideal window today — work out at the gym'
  };

  var UV_WORDS = {
    'низкий': 'low',
    'умеренный': 'moderate',
    'высокий': 'high',
    'оч. высокий': 'very high',
    'экстремальный': 'extreme'
  };

  var PATTERNS = [
    [/^(Доброе утро|Хорошего дня|Добрый вечер|Доброй ночи)(, .+)? 👋$/, function (m, g1, g2) {
      var words = {
        'Доброе утро': 'Good morning',
        'Хорошего дня': 'Have a good day',
        'Добрый вечер': 'Good evening',
        'Доброй ночи': 'Good night'
      };
      return words[g1] + (g2 || '') + ' 👋';
    }],
    [/^Ощущается как (-?\d+)°\s+·\s+Ветер (\d+) км\/ч$/, 'Feels like $1° · Wind $2 km/h'],
    [/^(-?\d+) км\/ч$/, '$1 km/h'],
    [/^(\d+(?:\.\d+)?) · (низкий|умеренный|высокий|оч\. высокий|экстремальный)$/, function (m, value, word) {
      return value + ' · ' + (UV_WORDS[word] || word);
    }],
    [/^❤️ Здоровье · персонализировано \((\d+)\)$/, '❤️ Health · personalized ($1)'],
    [/^📅 Планы на день · для водителя$/, '📅 Plans for the day · for drivers'],
    [/^Завтра: (\d+) · (завтра будет легче ☺|завтра будет тяжелее 😟|завтра примерно так же)$/, function (m, score, note) {
      var words = {
        'завтра будет легче ☺': 'tomorrow will be easier ☺',
        'завтра будет тяжелее 😟': 'tomorrow will be harder 😟',
        'завтра примерно так же': 'tomorrow will be about the same'
      };
      return 'Tomorrow: ' + score + ' · ' + (words[note] || note);
    }],
    [/^Световой день (\d+) ч (\d+) мин$/, 'Daylight $1 h $2 min'],
    [/^До (\d+)% около (\d{2}:\d{2})$/, 'Up to $1% around $2'],
    [/^Ищу «(.+)»…$/, 'Searching for “$1”…'],
    [/^Проверьте написание: «(.+)»$/, 'Check the spelling: “$1”'],
    [/^🔥 Жара (-?\d+)° — позвони, напомни про воду$/, '🔥 Heat $1° — call and remind them to drink water'],
    [/^Выпей (.+) л воды за день — отмечай каждый стакан 💧$/, 'Drink $1 L of water today — track every glass 💧'],
    [/^🚰 Выпейте сегодня ~(.+) л воды$/, '🚰 Drink about $1 L of water today'],
    [/^💗 Перепад ощущений за сутки (\d+)° — сосудам особое внимание$/, '💗 Feels-like swing over 24 h: $1° — pay special attention to your blood vessels'],
    [/^Метеорежим: давление (стабильное|растёт|падает)( — (сегодня побереги себя|можно не волноваться))?$/, function (m, state, tail) {
      var states = { 'стабильное': 'stable', 'растёт': 'rising', 'падает': 'falling' };
      var tails = {
        ' — сегодня побереги себя': ' — take care of yourself today',
        ' — можно не волноваться': ' — no need to worry'
      };
      return 'Metro mode: pressure is ' + states[state] + (tail ? tails[tail] : '');
    }],
    [/^🤧 Аллергорежим: риск пыльцы — (.+)$/, function (m, level) {
      var levels = {
        'минимальный — дождь прибивает пыльцу': 'minimal — rain keeps pollen down',
        'высокий — сухо и ветрено': 'high — dry and windy',
        'умеренный': 'moderate'
      };
      return '🤧 Allergy mode: pollen risk — ' + (levels[level] || level);
    }],
    [/^👶 Детский режим: (.+)$/, function (m, mode) {
      var modes = {
        'на улицу только до 10:00 и после 18:00': 'outdoors only before 10:00 and after 18:00',
        'лёгкая одежда, возьмите воду с собой': 'light clothes, bring water',
        'лёгкая куртка, можно активные игры': 'light jacket, active play is fine',
        'тёплая куртка, прогулка до 40 минут': 'warm jacket, walk up to 40 minutes',
        'очень холодно — прогулку короче, потом тёплое питьё': 'very cold — keep the walk short, then a warm drink'
      };
      return '👶 Kids mode: ' + (modes[mode] || mode);
    }],
    [/^👵 Режим заботы: (.+)$/, function (m, mode) {
      var modes = {
        'жара — проверьте близких: вода, покой, окна днём закрыты': 'heat — check on your loved ones: water, rest, windows closed during the day',
        'скачок давления — внимание к самочувствию близких': 'pressure jump — pay attention to how your loved ones feel',
        'холод — пожилым выходить тепло одетыми и ненадолго': 'cold — older people should dress warmly and go out briefly',
        'спокойная погода — хороший день для прогулки пожилых близких': 'calm weather — a good day for a walk with older loved ones'
      };
      return '👵 Care mode: ' + (modes[mode] || mode);
    }],
    [/^Спортрежим: лучшее окно для тренировки (.+)$/, 'Sport mode: best workout window $1'],
    [/^🚗 Режим водителя: дорога сегодня — (.+)$/, function (m, road) {
      var roads = {
        'мокрая, видимость хуже': 'wet, reduced visibility',
        'снег, возможен гололёд': 'snow, ice possible',
        'туман, видимость снижена': 'fog, reduced visibility',
        'спокойная': 'calm'
      };
      return '🚗 Driver mode: road today — ' + (roads[road] || road);
    }],
    [/^дней: (\d+)$/, 'days: $1']
  ];

  function hasCyrillic(value) {
    return /[А-Яа-яЁё]/.test(value);
  }

  function translateCore(core) {
    if (!core || !hasCyrillic(core)) return core;
    if (EXACT[core] !== undefined) return EXACT[core];
    for (var i = 0; i < PATTERNS.length; i++) {
      var pair = PATTERNS[i];
      if (pair[0].test(core)) {
        var out = core.replace(pair[0], pair[1]);
        if (out !== core) return out;
      }
    }
    var prefixed = core.match(/^([^\sА-Яа-яЁё]+)\s+([\s\S]+)$/);
    if (prefixed) {
      var rest = translateCore(prefixed[2]);
      if (rest !== prefixed[2]) return prefixed[1] + ' ' + rest;
    }
    return core;
  }

  function translate(value) {
    if (!value || !hasCyrillic(value)) return value;
    var m = value.match(/^(\s*)([\s\S]*?)(\s*)$/);
    var core = m[2];
    if (!core) return value;
    var translated = translateCore(core);
    return translated === core ? value : m[1] + translated + m[3];
  }

  function translateTextNode(node) {
    if (!node || node.nodeType !== 3) return;
    var parent = node.parentElement;
    if (!parent || parent.closest('script,style,noscript,textarea,[translate="no"],.pname')) return;
    var value = node.nodeValue;
    if (!value || !hasCyrillic(value)) return;
    var translated = translate(value);
    if (translated !== value) {
      textOriginals.set(node, { ru: value, en: translated });
      node.nodeValue = translated;
    }
  }

  function translateAttributes(el) {
    if (!el || el.nodeType !== 1 || el.closest('[translate="no"]')) return;
    var attrs = ['placeholder', 'aria-label', 'title', 'alt'];
    for (var i = 0; i < attrs.length; i++) {
      var attr = attrs[i];
      if (!el.hasAttribute(attr)) continue;
      var value = el.getAttribute(attr);
      if (!value || !hasCyrillic(value)) continue;
      var translated = translate(value);
      if (translated === value) continue;
      var rec = attrOriginals.get(el);
      if (!rec) {
        rec = {};
        attrOriginals.set(el, rec);
      }
      rec[attr] = { ru: value, en: translated };
      el.setAttribute(attr, translated);
    }
  }

  function translateRoot(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      translateTextNode(root);
      return;
    }
    if (root.nodeType === 1) translateAttributes(root);
    if (root.querySelectorAll) {
      var elements = root.querySelectorAll('*');
      for (var i = 0; i < elements.length; i++) translateAttributes(elements[i]);
    }
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) translateTextNode(node);
  }

  function stopObserver() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  }

  function startObserver() {
    stopObserver();
    if (language !== 'en' || !document.body) return;
    observer = new MutationObserver(function (mutations) {
      if (language !== 'en') return;
      stopObserver();
      try {
        for (var i = 0; i < mutations.length; i++) {
          var mutation = mutations[i];
          if (mutation.type === 'childList') {
            for (var j = 0; j < mutation.addedNodes.length; j++) {
              translateRoot(mutation.addedNodes[j]);
            }
          } else if (mutation.type === 'characterData') {
            translateTextNode(mutation.target);
          } else if (mutation.type === 'attributes') {
            translateAttributes(mutation.target);
          }
        }
      } finally {
        startObserver();
      }
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['placeholder', 'aria-label', 'title', 'alt']
    });
  }

  function restore() {
    stopObserver();
    textOriginals.forEach(function (rec, node) {
      if (node.isConnected && node.nodeValue === rec.en) node.nodeValue = rec.ru;
    });
    attrOriginals.forEach(function (recs, el) {
      if (!el.isConnected) return;
      Object.keys(recs).forEach(function (attr) {
        var rec = recs[attr];
        if (el.getAttribute(attr) === rec.en) el.setAttribute(attr, rec.ru);
      });
    });
    textOriginals.clear();
    attrOriginals.clear();
    if (originalTitle !== null) document.title = originalTitle;
  }

  function setLanguage(next) {
    language = next === 'en' ? 'en' : 'ru';
    document.documentElement.lang = language;

    if (originalTitle === null) originalTitle = document.title;
    if (language === 'en') {
      document.title = translate(originalTitle);
      translateRoot(document.body);
      startObserver();
    } else {
      restore();
    }
  }

  function getLanguage() {
    return language;
  }

  global.AuraI18n = {
    setLanguage: setLanguage,
    getLanguage: getLanguage,
    translate: translate
  };
})(window);
