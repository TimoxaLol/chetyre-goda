# Быстрый облачный пайплайн: ~12–14 минут от пуша до готового MP4

Всё считается в GitHub Actions. Python в облачном пайплайне нет: оркестрация и пост-обработка —
C++17 (`tools/pipeline.cpp`, без внешних библиотек), рендер кадра — Node + Playwright Chromium,
кодек — статический ffmpeg/ffprobe 7.0.2 (кэшируется между запусками).

## Что происходит по пушу в `main`

```
push ─┬─► qa        (~4 мин)  preview.mjs (89 кадров + яркость + субтитры в кадре) → audit_full → capqa → caption_qa
      │                        артефакт kiosk-qa-frames
      │
      └─► render×20 (~9 мин)  bin/pipeline plan  → сбалансированный по стоимости кусок кадров
                               render.mjs         → JPEG-кадры + cXX.timing (мс на кадр)
                               bin/pipeline encode→ 2-pass x264 slow СРАЗУ в финальный битрейт (параллельно!)
                               артефакты c0…c19 (mp4 ~5 МБ + timing)
                                     │
                                     ▼
          assemble (≈1.5 мин, ждёт qa И render)  bin/pipeline assemble  → concat copy + mux голоса/SFX
                                                  bin/pipeline finalqa   → ffprobe/black/freeze/loudness/contact sheet
                                                  gh release upload latest (mp4 + contact sheet)
                                                  merge-timings → pipeline/costs.txt (калибровка на след. запуск, [skip ci])
```

Полный цикл: **~12–14 минут** (раньше: рендер 12 мин + центральный 2-pass рендер всего файла ещё 6–11 мин,
плюс ручные прогоны QA и подтверждения — до 1–2 часов).

### Почему быстро

1. **Кодирование распараллелено.** Каждый из 20 раннеров после рендера своих кадров сам делает
   2-pass x264 `slow` в общий финальный битрейт (~4.95 Мбит/с из бюджета 96 МБ с учётом `mix.m4a`).
   Раньше 20 кусков рендерились в 28 Мбит/с (~1.5 ГБ), потом один раннер 6–11 минут пережимал всё в 97 МБ.
   Теперь в assemble едут лёгкие куски (~5 МБ каждый), а сборка — `concat -c copy` + `-c copy` аудио.
2. **Куски сбалансированы по сложности.** `pipeline plan` читает `pipeline/costs.txt` (вес = мс рендера
   на кадр из прошлого прогона) и режет таймлайн на 20 непрерывных отрезков равной стоимости.
   Раньше все куски были по 436–437 кадров, и самый тяжёлый раннер работал 12 минут при среднем 8.
   После каждого успешного рендера `merge-timings` пересобирает `costs.txt` из фактических таймингов
   (если разница > 5 %) и коммитит `[skip ci]`.
3. **Тонкий setup (~10 с вместо ~45 с).** Статический ffmpeg/ffprobe и Playwright Chromium лежат в
   `actions/cache`; `apt-get` не вызывается; `g++` и Node 22 уже есть на образе `ubuntu-24.04`.
4. **QA и рендер идут параллельно, но публикация только при зелёном QA.** `assemble` имеет
   `needs: [qa, render]` и проверяет результаты обоих. `concurrency: cancel-in-progress` отменяет
   устаревший прогон при новом пуше.
5. **Готовый файл — в Release `latest`.** `https://github.com/TimoxaLol/kiosk-2196/releases/download/latest/kiosk_2196_final.mp4`
   (и `final_contact_sheet.png`). Скачивается одной командой, без артефактов и авторизации.

## Команды

- Любой пуш в `main` → полный цикл (QA + рендер + публикация).
- Только QA (≈4 мин): `gh workflow run render.yml -f mode=qa`.
- Рендер без QA-гейта: `gh workflow run render.yml -f mode=render`.
- Дождаться финала и скачать в `out/`: `scripts/ci_final.sh [run_id]` (или `gh run watch`).
- Дождаться QA и скачать кадры в `preview_cloud/`: `scripts/ci_qa.sh [run_id]`.

## Файлы

| Файл | Роль |
|---|---|
| `tools/pipeline.cpp` | C++17: `plan`, `plan-all`, `budget`, `encode`, `assemble`, `finalqa`, `merge-timings`, `selftest` |
| `pipeline/pipeline.cfg` | параметры ролика: кадры, fps, 20 кусков, бюджет размера, аудио, имя финала |
| `pipeline/costs.txt` | профиль стоимости кадров (8730 чисел, мс на кадр); старт — из таймингов прошлого прогона, дальше калибруется сам |
| `.github/actions/setup/action.yml` | сборка `bin/pipeline`, npm, кэш Chromium и ffmpeg |
| `.github/workflows/render.yml` | `qa` → `render`×20 → `assemble` (release `latest`) |
| `render.mjs` | рендер `[START, END)` в JPEG-файлы + `timing` |
| `preview.mjs` | QA-кадры + проверка яркости и субтитров прямо в канве (заменил `qa_check.py` + пиксельную часть `caption_check.py`) |
| `caption_qa.mjs` | логика пословной синхронизации субтитров (заменил `caption_check.py`) |
| `capqa.mjs`, `audit_full.mjs` | шрифт/вместимость субтитров; геометрия, камера и сценарий по всему таймлайну |
| `scripts/ci_final.sh`, `scripts/ci_qa.sh` | ожидание прогона и скачивание результата |

Удалены (заменены C++/Node): `assemble.py`, `final_check.py`, `qa_check.py`, `caption_check.py`.
Скрипты голоса/звука (`mix.py`, `make_sfx.py`, `make_words.py`, …) — авторинг до рендера, в облако не входят.

## Как перенести на следующий ролик

1. Скопировать `tools/`, `pipeline/`, `.github/`, `render.mjs`, `preview.mjs`, `caption_qa.mjs`, `capqa.mjs`, `audit_full.mjs`, `scripts/`.
2. В `pipeline/pipeline.cfg` поменять `name/final/total_frames/fps/width/height/chunks/choice_start/audio`.
   `costs.txt` удалить (первый рендер пойдёт равномерно), дальше профиль откалибруется сам.
3. Если кадров/длительность больше — бюджет битрейта (10–100 МБ, цель 96 МБ) пересчитается сам.
4. `render.mjs`/`preview.mjs` ожидают `window.renderFrame(n)`, `window.__READY__`, `window.__DBG__`
   (`SHOTS`, `CAPS`, `CHOICE_START`, `CAP_SIZE`, `fontLoaded`, `capsFit`), `window.__AUDIT__(n)` — как в
   `web/scene.js` этого проекта.
