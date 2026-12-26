# GRE General Test · Атлас слов

[Как разобрать результаты тренировки](https://danlikendy.github.io/gre-learn-project/practice/study.html) · Интерактивный разбор без пересчёта в официальный балл.

[Атлас](https://danlikendy.github.io/gre-learn-project/) · [Практика](https://danlikendy.github.io/gre-learn-project/practice/)

На экране «Сегодня» выберите «GRE General Test · Практика по 3 разделам». Для диагностики начните с полного варианта. Тематические тренировки используют его же вопросы. Прогресс хранится локально в выбранном профиле браузера.

| Раздел | Материалы |
| --- | --- |
| Verbal Reasoning | 27 вопросов, 4 текста, Text Completion, Sentence Equivalence и Reading Comprehension |
| Quantitative Reasoning | 27 вопросов, сравнение величин, выбор одного или нескольких ответов, числовой ввод, таблица и калькулятор |
| Analytical Writing | 8 тем Analyze an Issue, черновики, счётчик слов, подсказки после сдачи |
| Пробный экзамен | Один фиксированный вариант, 5 секций, 118 минут. Без адаптации сложности и пересчёта в шкалу ETS |

Задания авторские. Тренажёр независимый. [Структура GRE](https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html) и [официальные материалы ETS](https://www.ets.org/gre/test-takers/general-test/prepare.html).

## Запуск

Нужны Git, Node.js 22, npm и Python 3. Подмодуль содержит большой набор иллюстраций и аудиозаписей.

```sh
git clone https://github.com/danlikendy/gre-learn-project.git
cd gre-learn-project
npm run setup
node --test questions.test.js
npm run build
npm start
```

Откройте http://127.0.0.1:5188/. Для работы только с практикой запустите python3 -m http.server 5188 --bind 127.0.0.1 из корня и откройте /practice/. Полная сборка добавляет переход в атлас. Для Pages выберите GitHub Actions в Settings → Pages. Путь сборки задаёт ATLAS_BASE.

## Источники и авторство

Интерфейс основан на [IELTS Learn](https://github.com/danlikendy/ielts-learn-project), [Word Atlas](https://github.com/designfuchen/word-atlas) и [русской версии](https://github.com/ivkiwi/word-atlas). Общий словарь из 7 298 слов сохранён. Изменены навигация, хранение прогресса и практика. Код — [MIT](LICENSE). Словарь и медиа — Word Atlas contributors, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Подробности](CONTENT_LICENSE.md).

Подборки и примеры организации подготовки, включая материалы для старой версии экзамена. Файлы сторонних пособий в проект не включены.

- [DibG1/GRE_Prep](https://github.com/DibG1/GRE_Prep)
- [vijaythapa333/gre-gmat-test-preparation-system](https://github.com/vijaythapa333/gre-gmat-test-preparation-system)
- [pycoder2000/GRE-Preparation-Material](https://github.com/pycoder2000/GRE-Preparation-Material)
- [rithan2001/GRE-materials](https://github.com/rithan2001/GRE-materials)
- [devesh1102/GRE](https://github.com/devesh1102/GRE)
- [jitvan/GRE_PREP](https://github.com/jitvan/GRE_PREP)
