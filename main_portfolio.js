const projectData = {
    voiceSales: {
        badge: "Complex Integration",
        title: "Голосовой AI-менеджер по продажам",
        lead: "Голосовой AI-администратор для стоматологии на базе ElevenLabs и n8n: принимает звонок, уточняет жалобу, проверяет свободные слоты и после подтверждения записи фиксирует клиента в AmoCRM без участия человека.",
        metrics: [
            { value: "24/7", label: "Приём входящих лидов" },
            { value: "Real-time", label: "Проверка слотов" },
            { value: "E2E", label: "Запись до CRM" }
        ],
        highlights: [
            "Системный prompt строит поведение заботливого администратора клиники: выясняет жалобу, реагирует эмпатично и мягко ведёт к записи.",
            "Перед подтверждением агент обязательно вызывает `check_availability`, предлагает альтернативное окно при занятом слоте и не создаёт ложных записей.",
            "После подтверждения `save_dental_lead` запускает создание контакта, сделки и задачи в AmoCRM, а администратор получает уведомление в Telegram."
        ],
        architecture: [
            "ElevenLabs Conversational AI работает как voice-frontend с инструментами `get_current_date`, `check_availability` и `save_dental_lead`.",
            "n8n обрабатывает вебхуки, нормализует естественные даты вроде «завтра в 14:00» и считает reminder timestamp для CRM-задачи.",
            "AmoCRM API v4 создаёт контакт, сделку и follow-up задачу, а синхронизация с Google Calendar не даёт бронировать занятые окна.",
            "Telegram-уведомление замыкает цикл и сразу отправляет администратору данные пациента, время записи и жалобу."
        ],
        stack: ["ElevenLabs", "n8n", "AmoCRM API v4", "Google Calendar", "Telegram"],
        note: "По самому проекту видно, что это уже не просто voice-bot, а полноценный AI receptionist с проверкой слотов, CRM-воронкой и оповещением команды в реальном времени.",
        repo: {
            url: "https://github.com/ruslan-automation/ai-voice-sales-agent",
            label: "GitHub репозиторий"
        },
        video: {
            file: "0317.mp4",
            type: "video/mp4",
            title: "Видео звонка, проверки слотов и фиксации в CRM",
            note: "В модалке подключено реальное демо 0317.mp4: разговор с пациентом, выбор времени и передача данных в CRM-сценарий."
        }
    },
    vacancyBot: {
        badge: "Production Ready",
        title: "Бот для поиска вакансий",
        lead: "Telegram-managed система на Python для автоматизации откликов на HH.ru. Бот ищет вакансии, AI-скорит их, генерирует персонализированные сопроводительные письма и может работать в auto/manual режиме на VPS.",
        metrics: [
            { value: "24/7", label: "Работа на VPS" },
            { value: "30/5", label: "Лимиты день / час" },
            { value: "17.02", label: "Залит на VPS" }
        ],
        highlights: [
            "Ищет вакансии на HH.ru каждые 30-60 минут и отбирает только подходящие под профиль.",
            "Считает AI score и генерирует персонализированные сопроводительные письма через OpenRouter.",
            "Поддерживает auto/manual режимы: можно отправлять отклики автоматически или через Telegram approve/skip очередь.",
            "Отслеживает статусы откликов, шлёт уведомления и ежедневные отчёты в Telegram."
        ],
        architecture: [
            "Python 3.10+ async orchestration в main.py, тесты на pytest и централизованный config.py.",
            "Playwright + BeautifulSoup/lxml для входа в HH.ru, поиска вакансий и работы с dynamic HTML.",
            "OpenRouter API с GPT-4o-mini для scoring вакансий и генерации cover letters.",
            "SQLite для вакансий, откликов, audit_log и AI cache без отдельного серверного DB слоя.",
            "Telegram Bot с командами /start /stop /stats /queue /mode и inline-кнопками approve/skip/details.",
            "Ubuntu VPS + systemd service, логирование в data/logs и защита через лимиты, задержки и DDoS Guard wait."
        ],
        stack: ["Python 3.10+", "Playwright", "OpenRouter", "SQLite", "Telegram Bot", "systemd"],
        note: "По самому проекту видно, что это уже не просто парсер, а полноценный automation-worker с Telegram control plane, manual review queue и отдельным web/API слоем для управления откликами.",
        repo: {
            url: "https://github.com/ruslan-automation/hh-auto-apply",
            label: "GitHub репозиторий"
        },
        video: {
            file: "Бот вакансий.mp4",
            type: "video/mp4",
            title: "Видео работы бота по вакансиям",
            note: "В модалке уже подключено реальное видео Бот вакансий.mp4 с демонстрацией работы CareerBoost-бота."
        }
    },
    ragKnowledge: {
        badge: "Vector Database",
        title: "Корпоративная AI база знаний",
        lead: "Legal RAG Assistant на Pinecone и n8n: Telegram-бот ищет релевантные статьи, цитирует источники и отвечает только на основе загруженной базы знаний без галлюцинаций.",
        metrics: [
            { value: "7", label: "Статей в базе знаний" },
            { value: "~20", label: "Векторов в Pinecone" },
            { value: "<2 сек", label: "Средний ответ в Telegram" }
        ],
        highlights: [
            "Pinecone Serverless индекс `legal-assistant` хранит юридическую базу в формате чанков с metadata.text для точного retrieval.",
            "OpenAI `text-embedding-3-small` используется для embeddings, а OpenRouter с GPT-4o-mini / Gemini Flash формирует grounded-ответ по найденному контексту.",
            "Бот в Telegram возвращает ответ с цитатами статей и отказывается отвечать, если в базе нет релевантной информации."
        ],
        architecture: [
            "Ingestion workflow: `legal_knowledge_base.json` -> chunking с overlap -> OpenAI embeddings -> Pinecone upsert.",
            "Chat workflow: Telegram Trigger -> embedding вопроса -> Pinecone topK query -> Format Context -> OpenRouter -> Telegram Send Message.",
            "n8n orchestrates оба сценария: загрузку базы и продовый диалоговый поиск по ней.",
            "Если нужной информации нет, бот явно сообщает об этом и не придумывает ответ поверх пустого контекста."
        ],
        stack: ["Pinecone", "OpenAI Embeddings", "OpenRouter", "n8n", "Telegram Bot API"],
        note: "Сильная сторона этого кейса в том, что он показывает RAG не как абстрактный чат, а как grounded knowledge system с ingestion, vector search, source citation и защитой от hallucinations.",
        repo: {
            url: "https://github.com/ruslan-automation/enterprise-rag-system",
            label: "GitHub репозиторий"
        },
        video: {
            title: "Видео демо Legal RAG Assistant",
            note: "Реальный сценарий: вопрос в Telegram, retrieval по Pinecone и ответ с цитированием статьи и disclaimer.",
            file: "0317 (2).mp4",
            type: "video/mp4"
        }
    },
    leadRadarSystem: {
        badge: "Production Ready",
        title: "Система авто-поиска лидов",
        lead: "Система из 5 связанных n8n workflow для мониторинга hh.ru, FL.ru, Habr Career и Telegram-каналов. Находит новые лиды, AI-скорит релевантность, генерирует персональный отклик и ведёт follow-up в CRM.",
        metrics: [
            { value: "5", label: "Связанных workflow" },
            { value: "4+", label: "Источника лидов" },
            { value: "48h", label: "Follow-up логика" }
        ],
        highlights: [
            "Отдельные мониторы для hh.ru API, FL.ru RSS, Habr Career и Telegram-каналов работают по расписанию и ищут только релевантные удалённые вакансии/заказы.",
            "OpenRouter с моделями Gemini Flash оценивает лиды по шкале 0-100 и сразу генерирует персонализированный draft-отклик в строгом JSON формате.",
            "Релевантные лиды сохраняются в Google Sheets CRM и мгновенно отправляются в Telegram вместе со score, reason и готовым текстом ответа."
        ],
        architecture: [
            "Source-workflows запускаются по cron: hh.ru и Habr Career каждые 6 часов, FL.ru каждый час, Telegram monitor парсит каналы и фильтрует посты по ключевым словам.",
            "На уровне workflow static data есть дедупликация новых вакансий и заказов с очисткой старых записей, чтобы не дёргать один и тот же лид повторно.",
            "После AI-scoring система пропускает только подходящие позиции, пишет их в Google Sheets CRM и отправляет Telegram-уведомление с ссылкой и готовым ответом.",
            "Отдельный Follow-up CRM bot ежедневно в 09:00 ищет лиды старше 48 часов со статусом `new`, шлёт digest, а по понедельникам в 10:00 формирует weekly summary."
        ],
        stack: ["n8n", "hh.ru API", "OpenRouter", "Gemini Flash", "Google Sheets", "Telegram"],
        note: "По проекту видно, что это уже не просто парсер вакансий, а полноценная lead-ops система: multi-source ingestion, AI triage, CRM-учёт, Telegram-оповещение и follow-up контур поверх таблицы.",
        repo: {
            url: "https://github.com/ruslan-automation/lead-radar-system",
            label: "GitHub репозиторий"
        },
        video: {
            title: "Видео демо системы авто-поиска лидов",
            note: "Реальный сценарий: новые вакансии, AI scoring, сохранение в CRM и Telegram-оповещение.",
            file: "Shorts HH2.mp4",
            type: "video/mp4"
        }
    },
    kitchenSalesBot: {
        badge: "Сбор заявок",
        title: "Бот для заявок на кухни",
        lead: "Telegram-бот для мебельной студии: проводит клиента по короткому опросу, собирает заявку и передаёт её менеджеру. После заполнения бот сохраняет данные в таблицу и мягко дожимает клиента через дополнительный контент.",
        metrics: [
            { value: "4", label: "шага в опросе" },
            { value: "без БД", label: "логика состояний" },
            { value: "видео", label: "дожим после заявки" }
        ],
        highlights: [
            "Квиз собирает ключевые параметры кухни через inline-кнопки и не перегружает пользователя анкетой.",
            "Состояние диалога зашито в callback payload, поэтому воронка работает без отдельной базы состояний.",
            "После завершения квиза бот сохраняет лид в Google Sheets, отправляет alert администратору и запускает цепочку с паузами, video note и альбомом работ."
        ],
        architecture: [
            "Telegram Trigger -> Merge Trigger Data -> Router разбирает, какой шаг квиза или какое действие нажал пользователь.",
            "Parse Callback Data собирает ответы по шагам, а EditMessage обновляет интерфейс внутри одного чата, чтобы бот ощущался как мини-приложение.",
            "Google Sheets хранит все заявки, а Admin Alert отправляет менеджеру структурированные данные по лиду сразу после финального шага.",
            "Wait + HTTP video note + photo album формируют мягкий post-quiz follow-up и подогревают пользователя после отправки заявки."
        ],
        stack: ["n8n", "Telegram Bot API", "Google Sheets", "HTTP Request", "Stateless Logic"],
        note: "Этот кейс хорошо показывает, как простой бот может не просто собирать контакты, а доводить человека до реальной заявки и сразу передавать её в работу.",
        repo: {
            url: "https://github.com/ruslan-automation/telegram-kitchen-sales-bot",
            label: "GitHub репозиторий"
        },
        video: {
            file: "Китчен.mp4",
            type: "video/mp4",
            title: "Квиз, таблица лидов и догрев в одном сценарии",
            note: "В демо видно, как бот проводит пользователя по квизу, кладёт лид в Google Sheets и переводит переписку в более живой формат через video note."
        }
    },
    designBot: {
        badge: "Голосовой помощник",
        title: "AI-консультант для мебельной студии",
        lead: "Бот в Telegram, который понимает текст и голос, помогает клиенту выбрать мебель, отвечает на вопросы и сам записывает его на консультацию в Google Calendar.",
        metrics: [
            { value: "голос", label: "понимает аудио" },
            { value: "память", label: "помнит диалог" },
            { value: "календарь", label: "сам записывает" }
        ],
        highlights: [
            "Бот принимает голосовые сообщения, быстро переводит их в текст через Groq Whisper и продолжает диалог без ручного переключения сценариев.",
            "AI-агент ведёт именно консультацию, а не анкету: уточняет стиль, цвета, конфигурацию, сроки и мягко собирает контактные данные.",
            "После выбора времени агент проверяет доступность слота и только затем создаёт запись в Google Calendar."
        ],
        architecture: [
            "Telegram Trigger делит поток на text и voice: аудио скачивается, нормализуется и передаётся в Groq Whisper.",
            "LangChain Agent с OpenRouter-моделью использует memory buffer, чтобы помнить детали диалога и не задавать лишние вопросы повторно.",
            "Google Calendar tools (`Get`, `Create`, `Update`, `Delete Event`) подключены прямо к агенту, поэтому он сам решает, когда проверить слот и когда создать встречу.",
            "Отдельный dashboard/API workflow поддерживает слой управления календарём и расписанием."
        ],
        stack: ["n8n", "Groq Whisper", "OpenRouter", "Google Calendar", "Telegram Bot"],
        note: "Это уже не просто чат-бот, а настоящий AI-консультант: он разговаривает с клиентом, понимает запрос и доводит диалог до реальной встречи.",
        video: {
            file: "Дизайн.mp4",
            type: "video/mp4",
            title: "Голосовой AI-консультант с записью в календарь",
            note: "В ролике видно, как ассистент общается в Telegram, понимает voice и переводит диалог в реальную консультацию с записью."
        }
    },
    neonBot: {
        badge: "Визуальный расчёт",
        title: "Бот для расчёта неоновых вывесок",
        lead: "Бот для заказа неоновых вывесок: помогает выбрать текст, размер и цвет, показывает пример будущей вывески и сразу считает примерную стоимость.",
        metrics: [
            { value: "2 языка", label: "русская и английская версия" },
            { value: "<2 мин", label: "генерация макета" },
            { value: "цена + вид", label: "расчёт и визуал" }
        ],
        highlights: [
            "Агент запрашивает текст вывески, размер, цвет и место размещения, если клиент не дал параметры сразу.",
            "Цена считается отдельным tool-калькулятором, а визуал строится через image-generation pipeline с scene mapping.",
            "Есть русская и английская версия: в EN-сценарии бот общается в feet/inches и адаптирован под зарубежный рынок."
        ],
        architecture: [
            "Главный AI Agent в Telegram использует memory и два инструмента: `calculate_price` и `generate_image`.",
            "Calculator workflow считает цену по ширине, длине текста и цветовому коэффициенту и возвращает вилку стоимости.",
            "Visualizer workflow переводит scene в продакшн-промпт, запускает KIE generation, ждёт task result polling и отправляет готовый mockup обратно в Telegram.",
            "Отдельные RU и EN workflow позволяют адаптировать сценарий и единицы измерения под разный рынок."
        ],
        stack: ["n8n", "KIE.ai", "Gemini", "Telegram Bot API", "AI Agent"],
        note: "Этот кейс хорошо работает визуально: клиент не только узнаёт цену, но и сразу видит, как может выглядеть готовая вывеска.",
        video: {
            file: "Neon.mp4",
            type: "video/mp4",
            title: "От параметров заказа до визуализации вывески",
            note: "Видео показывает сбор параметров в Telegram и переход к визуальному mockup-сценарию для неоновой вывески."
        }
    }
};

document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(".reveal-up").forEach((element) => {
        gsap.fromTo(
            element,
            { y: 26, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.56,
                ease: "power2.out",
                scrollTrigger: { trigger: element, start: "top 85%", toggleActions: "play none none none" }
            }
        );
    });

    const cardsElements = document.querySelectorAll(".fade-on-scroll");
    cardsElements.forEach((el, index) => {
        gsap.fromTo(
            el,
            { y: 22, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.58,
                ease: "power2.out",
                delay: Math.min(index * 0.045, 0.14),
                scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none none" }
            }
        );
    });

    const magneticElements = document.querySelectorAll(".magnetic");
    magneticElements.forEach((elem) => {
        elem.addEventListener("mousemove", (e) => {
            const position = elem.getBoundingClientRect();
            const x = e.clientX - position.left - position.width / 2;
            const y = e.clientY - position.top - position.height / 2;
            gsap.to(elem, { x: x * 0.2, y: y * 0.2, duration: 0.5, ease: "power3.out" });
        });

        elem.addEventListener("mouseleave", () => {
            gsap.to(elem, { x: 0, y: 0, duration: 0.5, ease: "power3.out" });
        });
    });

    const terminalLines = [
        "> Initializing LLM context...",
        "> Loading Pinecone vectors... [OK]",
        "> Applying guardrails... [OK]",
        "> generating response_",
        "SYSTEM OK."
    ];
    const terminalEl = document.getElementById("llm-terminal");

    if (terminalEl) {
        let lineIndex = 0;
        setInterval(() => {
            if (lineIndex >= terminalLines.length) {
                terminalEl.innerHTML = "";
                lineIndex = 0;
            }

            const line = document.createElement("div");
            line.textContent = terminalLines[lineIndex];
            terminalEl.appendChild(line);
            lineIndex += 1;
        }, 1500);
    }

    const nodes = document.querySelectorAll(".pv-node");
    if (nodes.length > 0) {
        let activeNode = 0;
        setInterval(() => {
            nodes.forEach((node) => node.classList.remove("active"));
            nodes[activeNode].classList.add("active");
            activeNode = (activeNode + 1) % nodes.length;
        }, 1000);
    }
});

function renderMetricCards(metrics) {
    return (metrics || [])
        .map((metric) => `
            <div class="modal-metric">
                <span class="modal-metric-value">${metric.value}</span>
                <span class="modal-metric-label">${metric.label}</span>
            </div>
        `)
        .join("");
}

function renderListSection(title, items) {
    const conciseItems = (items || []).slice(0, 3);

    return `
        <div class="project-modal-section">
            <h3>${title}</h3>
            <ul>
                ${conciseItems.map((item) => `<li>${item}</li>`).join("")}
            </ul>
        </div>
    `;
}

function renderRepoLink(repo) {
    if (!repo?.url) {
        return "";
    }

    return `
        <div class="project-modal-links">
            <a class="project-modal-link" href="${repo.url}" target="_blank" rel="noopener noreferrer">
                ${repo.label || "GitHub репозиторий"} <span aria-hidden="true">↗</span>
            </a>
        </div>
    `;
}

function renderVideoArea(video) {
    if (video?.embedUrl) {
        return `
            <div class="modal-video-frame">
                <iframe
                    src="${video.embedUrl}"
                    title="${video.title || "Видео проекта"}"
                    loading="lazy"
                    allowfullscreen>
                </iframe>
            </div>
        `;
    }

    if (video?.file) {
        const poster = video.poster ? ` poster="${video.poster}"` : "";
        return `
            <div class="modal-video-frame">
                <video controls preload="metadata"${poster}>
                    <source src="${video.file}" type="${video.type || "video/mp4"}">
                </video>
            </div>
        `;
    }

    return `
        <div class="modal-video-placeholder">
            <span class="modal-video-label">Видео кейса</span>
            <div>
                <h3 class="modal-video-title">${video?.title || "Зона под видео"}</h3>
                <p class="modal-video-note">${video?.note || "Сюда можно добавить MP4, WebM или iframe с YouTube/Vimeo."}</p>
            </div>
        </div>
    `;
}

function openModal(projectId) {
    const modal = document.getElementById("projectModal");
    const modalBody = document.getElementById("modalBody");
    const data = projectData[projectId];

    if (!data) {
        return;
    }

    modalBody.innerHTML = `
        <div class="project-modal-shell">
            <div class="project-modal-media">
                <span class="modal-kicker">${data.badge}</span>
                ${renderVideoArea(data.video)}
            </div>
            <div class="project-modal-copy">
                <h2 id="modalTitle">${data.title}</h2>
                <p class="project-modal-lead">${data.lead}</p>
                <div class="project-modal-metrics">
                    ${renderMetricCards(data.metrics)}
                </div>
                ${renderRepoLink(data.repo)}
                <div class="project-modal-grid">
                    ${renderListSection("Что внутри", data.highlights)}
                    ${renderListSection("Архитектура", data.architecture)}
                </div>
                <div class="project-modal-stack">
                    ${(data.stack || []).map((item) => `<span class="project-modal-chip">${item}</span>`).join("")}
                </div>
            </div>
        </div>
    `;

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-close")?.focus();
}

function closeModal() {
    const modal = document.getElementById("projectModal");
    const modalBody = document.getElementById("modalBody");
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    modalBody.innerHTML = "";
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeModal();
    }
});
