console.log("Growing Landing: JavaScript подключён");


const developer = {
    name: "Ичам",
    position: "Веб-разработчик",
    age: 18,
    projectCount: 8,
    completedProjects: 6,
    monthsLearning: 5,
    isAvailable: true,
    isStudent: true,

    contacts: {
        email: "icham@example.com",
        phone: "+8 800 555 3535",
        city: "Бишкек"
    },
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"]
};

console.log(developer.name);
console.log(developer.projectCount);


console.log(developer.contacts.email);
console.log(developer.contacts.city);
console.log(typeof developer.isAvailable);


console.log(developer.position);
developer.position = "JS-разработчик";
developer.projectCount = 9;
developer["monthsLearning"] = 6;

console.log(developer.position);
console.log(developer.projectCount);
console.log(developer.monthsLearning);


developer.status = "Учусь и не работаю";
developer.contacts["telegram"] = "@icham_demo";

console.log(developer.status);
console.log(developer.contacts.telegram);


console.log("name" in developer);
console.log("portfolioUrl" in developer);
console.log("email" in developer.contacts);
developer.middleName = undefined;
console.log("middleName" in developer);
console.log(developer.middleName === undefined);


developer.tempNote = "Временная запись";
delete developer.tempNote;
console.log("tempNote" in developer);
console.log(developer.tempNote);
developer.contacts.telegram = null;
console.log("telegram" in developer.contacts);
console.log(developer.contacts.telegram);
console.log(typeof developer.projectCount);


// Начало 9 лабы
// 1
// 2
console.log(developer.skills);

// 3
console.log(developer.skills[0]);
console.log(developer.skills[2]);
console.log(developer.skills[developer.skills.length - 1]);

// 4
const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log(oldSkill);
console.log(developer.skills[2]);
developer.skills[2] = "JavaScript";

// 5
document.querySelector("#skills-count").textContent = developer.skills.length;

// 6
developer.skills.push("React");
console.log(developer.skills.length);
console.log(developer.skills[5]);

// 7
const removedSkill = developer.skills.pop();
console.log(removedSkill);
document.querySelector("#skills-count").textContent = developer.skills.length;

// 8
for (let i = 0; i < developer.skills.length; i++) {
    console.log(i, developer.skills[i]);
}

// 9
let i = 0;
while (i < developer.skills.length) {
    console.log(developer.skills[i]);
    i++;
}
for (const skill of developer.skills) {
    console.log(skill);
}

// 11
developer.services = [
    { icon: "◈", value: "landing", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
    { icon: "▦", value: "adaptive", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
    { icon: "⌘", value: "interactive", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." }
];
console.log(developer.services[0].title);
console.log(developer.services.length);

// 14
developer.services.push(
    { icon: "⚙", value: "webapp", title: "Веб-приложения", description: "Разработка интерактивных веб-приложений."}
);


// Конец 9 лабы


// Начало 10 лабы
// 1
function sayHello() {
    console.log("Привет, Growing Landing!");
}
sayHello();
sayHello();

// 2
function greet(name) {
    console.log("Привет, " + name + "!");
}
greet("Айбек");
greet("Алина");

// 3
function calculateTotal(price, quantity) {
    return price * quantity;
}
const total = calculateTotal(500, 3);
console.log(total);

// 4
function calculateDiscount(price, percent) {
    return price - price * percent / 100;
}
const discountedPrice = calculateDiscount(1000, 15);
console.log(discountedPrice);

// 5
function printNumber() {
    console.log(10);
}
function returnNumber() {
    return 10;
}
const printResult = printNumber();
const returnResult = returnNumber();
console.log(printResult);
console.log(returnResult);

// 6
function getDeveloperInfo() {
    const info = "Разработчик: " + developer.name;
    return info;
}
console.log(getDeveloperInfo());
// console.log(info); // ReferenceError

// 7
const getProjectCount = function () {
    return developer.projectCount;
};
console.log(getProjectCount());

// 8
const getExperience = () => developer.monthsLearning;
console.log(getExperience());

// 9
function first() {
    return "JavaScript";
}
const second = function () {
    return "JavaScript";
};
const third = () => "JavaScript";
console.log(first(), second(), third());

// 10
function showSkills(skills) {
    for (let i = 0; i < skills.length; i++) {
        console.log(skills[i]);
    }
}
showSkills(developer.skills);

// 11
function createSkillTag(skill) {
    const tag = document.createElement("span");
    tag.classList.add("skill-item");
    tag.textContent = skill;
    return tag;
}

// 12
function renderSkills(skills) {
    const container = document.querySelector("#skills-list");
    container.replaceChildren();
    for (let i = 0; i < skills.length; i++) {
        container.appendChild(createSkillTag(skills[i]));
    }
}

// 13
function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = service.title;

    const desc = document.createElement("p");
    desc.textContent = service.description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "→";

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(arrow);

    // 13 лаба, задание 14: кнопка «Заказать»
    const orderButton = document.createElement("button");
    orderButton.type = "button";
    orderButton.classList.add("order-button");
    orderButton.textContent = "Заказать";
    orderButton.dataset.service = service.value;
    orderButton.addEventListener("click", () => orderService(orderButton.dataset.service));
    card.appendChild(orderButton);

    return card;
}

// 14
function renderServices(services) {
    const container = document.querySelector("#services-list");
    container.replaceChildren();
    for (let i = 0; i < services.length; i++) {
        container.appendChild(createServiceCard(services[i], i));
    }
}

// 15
renderSkills(developer.skills);
renderServices(developer.services);

developer.services[2].title = "Интерактивные элементы";
renderServices(developer.services);
console.log(developer.services.length);
console.log(document.querySelector("#services-list").children.length);


// Конец 10 лабы


// Начало 11 лабы
// 2
const themeBtn = document.querySelector(".theme-toggle");
console.log(themeBtn);

// 3
themeBtn.addEventListener("click", (event) => {
    console.log(event.type, event.target);

    // 4
    document.body.classList.toggle("dark");

    // 5
    const isDark = document.body.classList.contains("dark");
    themeBtn.textContent = isDark ? "☀️" : "🌙";
    themeBtn.setAttribute("aria-label", isDark ? "Переключить на светлую тему" : "Переключить тёмную тему");
    themeBtn.setAttribute("aria-pressed", String(isDark));
});

// 6
const questions = document.querySelectorAll(".faq-question");
console.log(questions.length);
for (const button of questions) {
    console.log(button.querySelector(".faq-question-text").textContent);
}

// 8, 9, 10
for (const button of questions) {
    button.addEventListener("click", () => {
        const item = button.closest(".faq-item");
        const wasOpen = item.classList.contains("active");

        for (const other of questions) {
            other.closest(".faq-item").classList.remove("active");
            other.setAttribute("aria-expanded", "false");
            other.querySelector(".faq-icon").textContent = "+";
        }

        if (!wasOpen) {
            item.classList.add("active");
            button.setAttribute("aria-expanded", "true");
            button.querySelector(".faq-icon").textContent = "−";
        }
    });
}

// 11
const reviews = [
    { text: "Отличный ресурс для обучения веб-разработке. Всё понятно и по шагам!", author: "Азамат И.", rating: 5 },
    { text: "Нравится практический подход. Сразу применяю знания на проекте Growing Landing", author: "Айгерим Т.", rating: 5 },
    { text: "Удобные уроки и реальные примеры. Рекомендую всем начинающим", author: "Эмир Д.", rating: 4 }
];
let currentIndex = 0;
console.log(reviews[currentIndex]);

// 12
function renderSlide() {
    const review = reviews[currentIndex];
    const ratingEl = document.querySelector("#review-rating");

    document.querySelector("#review-text").textContent = review.text;
    document.querySelector("#review-author").textContent = review.author;
    ratingEl.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    ratingEl.setAttribute("aria-label", "Оценка " + review.rating + " из 5");
    document.querySelector("#review-counter").textContent =
        String(currentIndex + 1).padStart(2, "0") + " / " + String(reviews.length).padStart(2, "0");
}

// 13
function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

// 14
function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

// 15
document.querySelector(".slider-prev").addEventListener("click", prevSlide);
document.querySelector(".slider-next").addEventListener("click", nextSlide);
renderSlide();
// Конец 11 лабы


// Начало 12 лабы

// 1
const projects = [
    {
        id: 1,
        title: "Shop",
        description: "Главная страница интернет-магазина с каталогом товаров, акциями и удобной навигацией.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "../images/projects/shop.jpeg"
    },
    {
        id: 2,
        title: "Landing",
        description: "Одностраничный сайт для презентации продукта, его преимуществ и контактной информации.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2025,
        image: "../images/projects/landing.jpeg"
    },
    {
        id: 3,
        title: "Analytics",
        description: "Веб-приложение с панелью аналитики, графиками и основными показателями.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "../images/projects/analytics.jpeg"
    },
    {
        id: 4,
        title: "Travel",
        description: "Сайт туристического сервиса с направлениями путешествий, описаниями туров и заявкой на поездку.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2026,
        image: "../images/projects/travel.jpeg"
    },
    {
        id: 5,
        title: "CRM",
        description: "Приложение для управления клиентами, задачами и взаимодействием с заказчиками.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "../images/projects/crm.jpeg"
    },
    {
        id: 6,
        title: "Portfolio",
        description: "Персональный сайт-портфолио с информацией об авторе, примерами работ и контактами.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2025,
        image: "../images/projects/portfolio.jpeg"
    },
    {
        id: 7,
        title: "Blog",
        description: "Сайт блога со статьями, тематическими разделами и карточками публикаций.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "../images/projects/blog.jpeg"
    },
    {
        id: 8,
        title: "App",
        description: "Универсальное веб-приложение с интерактивным интерфейсом и персональными настройками.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 4,
        year: 2025,
        image: "../images/projects/app.jpeg"
    },
    {
        id: 9,
        title: "Education",
        description: "Интернет-магазин образовательных материалов и онлайн-курсов с каталогом и карточками продуктов.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "../images/projects/education.jpeg"
    },
    {
        id: 10,
        title: "Finance",
        description: "Интернет-магазин финансовых образовательных продуктов и полезных материалов по управлению бюджетом.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 4,
        year: 2025,
        image: "../images/projects/finance.jpeg"
    },
    {
        id: 11,
        title: "Game",
        description: "Магазин цифровых игр с каталогом, жанрами, описаниями и рейтингами.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "../images/projects/game.jpeg"
    },
    {
        id: 12,
        title: "Chat",
        description: "Чат-приложение для обмена сообщениями с контактами и историей переписки.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 4,
        year: 2026,
        image: "../images/projects/chat.jpeg"
    }
];

console.log("Количество проектов:", projects.length);

// 4 Получаем массив названий с помощью map().
const projectTitles = projects.map(function (project) {
    return project.title;
});
console.log("Названия проектов:", projectTitles);

// 5. Ищем существующий и отсутствующий ID с помощью find().
const foundProject = projects.find(function (project) {
    return project.id === 3;
});
console.log("Проект с ID 3:", foundProject);

const missingProject = projects.find(function (project) {
    return project.id === 100;
});
console.log("Проект с ID 100:", missingProject);

if (missingProject !== undefined) {
    console.log(missingProject.title);
} else {
    console.log("Проект с таким ID не найден.");
}

// 6. Проверяем наличие технологий с помощью some() и includes().
const hasReact = projects.some(function (project) {
    return project.technologies.includes("React");
});
const hasVue = projects.some(function (project) {
    return project.technologies.includes("Vue");
});
console.log("Есть проекты с React:", hasReact);
console.log("Есть проекты с Vue:", hasVue);

// Получаем элементы страницы, необходимые для работы портфолио.
const projectsList = document.querySelector("#projects-list");
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const countElement = document.querySelector("#count");
const emptyState = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more");

// Общее состояние приложения.
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;
let query = "";

// 13 лаба, задания 3–4: поиск по названию, описанию и технологиям.
function searchProjects(projectsToSearch, searchQuery = "") {
    const text = searchQuery.trim().toLowerCase();

    return projectsToSearch.filter(function (project) {
        return project.title.toLowerCase().includes(text) ||
            project.description.toLowerCase().includes(text) ||
            project.technologies.some(function (tech) {
                return tech.toLowerCase().includes(text);
            });
    });
}

// 7. Создаём одну карточку проекта.
function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const image = document.createElement("img");
    image.classList.add("project-image");
    image.src = project.image;
    image.alt = project.title;

    const content = document.createElement("div");
    content.classList.add("project-content");

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.classList.add("project-description");
    description.textContent = project.description;

    const technologies = document.createElement("div");
    technologies.classList.add("project-technologies");

    project.technologies.forEach(function (tech) {
        const tag = document.createElement("span");
        tag.classList.add("project-tag");
        tag.textContent = tech;
        technologies.appendChild(tag);
    });

    const details = document.createElement("div");
    details.classList.add("project-details");

    const rating = document.createElement("span");
    rating.textContent = "★ " + project.rating + " / 5";

    const year = document.createElement("span");
    year.textContent = String(project.year);

    details.appendChild(rating);
    details.appendChild(year);

    content.appendChild(title);
    content.appendChild(description);
    content.appendChild(technologies);
    content.appendChild(details);

    card.appendChild(image);
    card.appendChild(content);

    return card;
}

// 8. Выводим первые limit проектов.
function renderProjects(projectsToRender, limit = 4) {
    projectsList.textContent = "";

    const visibleProjects = projectsToRender.slice(0, limit);

    visibleProjects.forEach(function (project) {
        projectsList.appendChild(createProjectCard(project));
    });
}

// 9. Фильтрация по категории.
function filterProjects(projectsToFilter, selectedCategory = "all") {
    if (selectedCategory === "all") {
        return projectsToFilter;
    }

    return projectsToFilter.filter(function (project) {
        return project.category === selectedCategory;
    });
}

// 10. Фильтрация по технологии.
function filterByTechnology(projectsToFilter, selectedTechnology = "all") {
    if (selectedTechnology === "all") {
        return projectsToFilter;
    }

    return projectsToFilter.filter(function (project) {
        return project.technologies.includes(selectedTechnology);
    });
}

// 11. Сортировка копии массива.
function sortProjects(projectsToSort, selectedSort = "default") {
    const sortedProjects = [...projectsToSort];

    if (selectedSort === "title-asc") {
        sortedProjects.sort(function (a, b) {
            return a.title.localeCompare(b.title, "ru");
        });
    } else if (selectedSort === "title-desc") {
        sortedProjects.sort(function (a, b) {
            return b.title.localeCompare(a.title, "ru");
        });
    } else if (selectedSort === "rating") {
        sortedProjects.sort(function (a, b) {
            return b.rating - a.rating;
        });
    } else if (selectedSort === "year") {
        sortedProjects.sort(function (a, b) {
            return b.year - a.year;
        });
    }

    return sortedProjects;
}

// 12. Обновляем счётчик найденных и отображаемых проектов.
function updateCounter(count) {
    const displayedCount = Math.min(count, limit);
    countElement.textContent =
        "Найдено: " + count + " из " + projects.length +
        " | Отображается: " + displayedCount;
}

// 14. Показываем Empty State и управляем кнопкой.
function updateEmptyState(filteredProjects) {
    const isEmpty = filteredProjects.length === 0;

    emptyState.classList.toggle("hidden", !isEmpty);
    showMoreButton.hidden = limit >= filteredProjects.length;
}

// 15. Единое обновление портфолио.
function updateProjects() {
    let filteredProjects = searchProjects(projects, query);
    filteredProjects = filterProjects(filteredProjects, category);
    filteredProjects = filterByTechnology(filteredProjects, technology);
    filteredProjects = sortProjects(filteredProjects, sortBy);

    renderProjects(filteredProjects, limit);
    updateCounter(filteredProjects.length);
    updateEmptyState(filteredProjects);
}

// При выборе категории обновляем состояние и интерфейс.
categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        category = button.dataset.category;
        limit = 4;

        categoryButtons.forEach(function (categoryButton) {
            categoryButton.classList.remove("active");
        });

        button.classList.add("active");
        updateProjects();
    });
});

// При выборе технологии сбрасываем лимит и обновляем проекты.
techSelect.addEventListener("change", function () {
    technology = techSelect.value;
    limit = 4;
    updateProjects();
});

// При изменении сортировки сохраняем фильтры, но сбрасываем лимит.
sortSelect.addEventListener("change", function () {
    sortBy = sortSelect.value;
    limit = 4;
    updateProjects();
});

// 13. Показываем ещё четыре проекта.
function showMore() {
    limit += 4;
    updateProjects();
}

showMoreButton.addEventListener("click", showMore);

// 13 лаба, задания 2 и 5: поле поиска и кнопка очистки.
const searchInput = document.querySelector("#project-search");
const clearSearchButton = document.querySelector("#clear-search");

function changeQuery() {
    query = searchInput.value;
    limit = 4;
    updateProjects();
}

searchInput.addEventListener("input", changeQuery);

clearSearchButton.addEventListener("click", function () {
    searchInput.value = "";
    changeQuery();
    searchInput.focus();
});

// Начальное отображение после подключения всех обработчиков.
updateProjects();

// Конец 12 лабы


const description = "Меня зовут Ичам. Что я люблю и не люблю - этого я вам не скажу. И о мечте говорить тоже нет смысла. А любимых занятий у меня много.";
const projectName = "Growing Landing";
const professionLower = developer.position.toLowerCase();
const sentenceConcat = "Меня зовут " + developer.name + ". Я живу в городе " + developer.contacts.city + ".";
const averagePerMonth = developer.projectCount / developer.monthsLearning;

document.querySelector("#profile-name").textContent = developer.name;
document.querySelector("#profile-profession").textContent = developer.position;
document.querySelector("#profile-city").textContent = developer.contacts.city;
document.querySelector("#profile-age").textContent = developer.age + " лет";
document.querySelector("#profile-status").textContent = developer.isAvailable ? "Свободен" : "Занят";
document.querySelector("#profile-avatar").textContent = developer.name[0];
document.querySelector("#profile-bio").textContent = description;

document.querySelector("#stat-total").textContent = developer.projectCount;
document.querySelector("#stat-completed").textContent = developer.completedProjects;
document.querySelector("#stat-average").textContent = averagePerMonth.toFixed(1);
document.querySelector("#stat-months").textContent = developer.monthsLearning;

document.querySelector("#info-name").textContent = developer.name;
document.querySelector("#info-profession").textContent = professionLower;
document.querySelector("#info-city").textContent = developer.contacts.city;
document.querySelector("#info-email").textContent = developer.contacts.email;
document.querySelector("#info-phone").textContent = developer.contacts.phone;
document.querySelector("#info-age").textContent = developer.age + " лет";
document.querySelector("#info-student").textContent = developer.isStudent ? "Да" : "Нет";
document.querySelector("#info-project").textContent = projectName.toUpperCase();
document.querySelector("#sentence-concat").textContent = sentenceConcat;

const completedProjects = developer.completedProjects;
const newProjects = developer.projectCount - developer.completedProjects;
const hoursPerProject = 15;
const totalProjects = completedProjects + newProjects;
const inProgress = totalProjects - completedProjects;
const practiceHours = totalProjects * hoursPerProject;
const groupRemainder = totalProjects % 2;

console.log("Завершено проектов:", completedProjects);
console.log("Добавлено новых:", newProjects);
console.log("Всего проектов:", totalProjects);
console.log("Ещё в работе:", inProgress);
console.log("Часов практики:", practiceHours);
console.log("Среднее в месяц:", averagePerMonth);
console.log("Остаток при делении на группы по 2:", groupRemainder);
console.log("----------");

let projectCounter = completedProjects;
console.log("Начало (=):", projectCounter);
projectCounter += 2;
console.log("После += 2:", projectCounter);
projectCounter -= 1;
console.log("После -= 1:", projectCounter);
projectCounter++;
console.log("После ++:", projectCounter);
projectCounter--;
console.log("После --:", projectCounter);
console.log("----------");

console.log('Строка "5" в число:', Number("5"));
console.log('Число 10 в строку:', `"${String(10)}"`);
console.log("Длина имени:", developer.name.length);
console.log("Название проекта:", projectName.toUpperCase());
console.log("Профессия (нижний регистр):", professionLower);
console.log("Конкатенация:", sentenceConcat);

const bioElement = document.querySelector("#profile-bio");
console.log("Текст элемента:", bioElement.textContent);

console.log("Тип имени:", typeof developer.name);
console.log("Тип возраста:", typeof developer.age);
console.log("Тип студента:", typeof developer.isStudent);
console.log('"5" + 2 =', "5" + 2);
console.log('Number("5") + 2 =', Number("5") + 2);
console.log('Number("Привет"):', Number("Привет"));

let projectsCount = developer.projectCount;
let experience = developer.monthsLearning;
let age = developer.age;
let userRole = "student";
let isRegistered = true;
let basePrice = 10000;

let level;
if (projectsCount < 0) {
  level = "Ошибка: некорректное количество проектов!";
} else if (projectsCount === 0) {
  level = "Нет проектов";
} else if (projectsCount <= 2) {
  level = "Новичок";
} else if (projectsCount <= 5) {
  level = "Начинающий разработчик";
} else if (projectsCount <= 10) {
  level = "Продвинутый разработчик";
} else {
  level = "Опытный разработчик";
}

let isAdult = age >= 18;
let adultText;
if (isAdult) {
  adultText = "Совершеннолетний";
} else {
  adultText = "Несовершеннолетний";
}

let canBeJunior = age >= 18 && experience >= 6 && projectsCount >= 3;
let juniorText;
if (projectsCount < 0) {
  juniorText = "Невозможно определить: ошибка в данных";
} else if (canBeJunior) {
  juniorText = "Может претендовать на Junior";
} else {
  juniorText = "Пока не может претендовать на Junior";
}

document.querySelector("#t1-projects").textContent = projectsCount;
document.querySelector("#t1-experience").textContent = experience;
document.querySelector("#t1-age").textContent = age;
document.querySelector("#t1-adult").textContent = adultText;
document.querySelector("#t1-level").textContent = level;
document.querySelector("#t1-junior").textContent = juniorText;

let hasAllowedRole = userRole === "student" || userRole === "teacher";
let hasAccess = isRegistered && isAdult && hasAllowedRole;

let accessText;
if (!isRegistered) {
  accessText = "Доступ запрещён (Сначала зарегистрируйтесь!)";
} else if (!isAdult) {
  accessText = "Доступ запрещён (Только с 18 лет!)";
} else if (hasAccess) {
  accessText = "Доступ разрешён";
} else {
  accessText = "Доступ запрещён (нужен статус student или teacher)";
}

let discountPercent = 0;
let discountAmount = 0;
let finalPrice = 0;
let percentText;
let amountText;
let finalText;
let discountText;
let baseText = basePrice + " сом";

if (basePrice < 0) {
  percentText = "—";
  amountText = "—";
  discountText = "—";
  finalText = "Некорректная стоимость!";
} else {
  if (userRole === "student") {
    discountPercent = 30;
  } else if (userRole === "teacher") {
    discountPercent = 20;
  } else {
    discountPercent = 0;
  }
  discountAmount = basePrice * discountPercent / 100;
  finalPrice = basePrice - discountAmount;

  percentText = discountPercent + "%";
  amountText = discountAmount + " сом";
  discountText = percentText + " (" + amountText + ")";
  finalText = finalPrice + " сом";
}

document.querySelector("#t2-role").textContent = userRole;
document.querySelector("#t2-registered").textContent = isRegistered ? "Да" : "Нет";
document.querySelector("#t2-age").textContent = age;
document.querySelector("#t2-base").textContent = baseText;
document.querySelector("#t2-access").textContent = accessText;
document.querySelector("#t2-percent").textContent = percentText;
document.querySelector("#t2-amount").textContent = amountText;
document.querySelector("#t2-final").textContent = finalText;

let projectType = document.querySelector("#projectType").value;

let categoryName;
let categoryDescription;
let categoryExample;

switch (projectType) {
  case "web":
    categoryName = "Веб-сайт";
    categoryDescription = "Создание сайтов и веб-приложений для бизнеса и портфолио";
    categoryExample = "Интернет-магазин";
    break;
  case "mobile":
    categoryName = "Мобильное приложение";
    categoryDescription = "Приложения для смартфонов";
    categoryExample = "Приложение доставки";
    break;
  case "game":
    categoryName = "Игра";
    categoryDescription = "Разработка компьютерных игр";
    categoryExample = "2D-платформер";
    break;
  case "design":
    categoryName = "UX/UI дизайн";
    categoryDescription = "Дизайн интерфейсов";
    categoryExample = "Макет в Figma";
    break;
  case "other":
    categoryName = "Другое";
    categoryDescription = "Другие цифровые проекты";
    categoryExample = "Собственный проект";
    break;
  default:
    categoryName = "Категория не найдена";
    categoryDescription = "—";
    categoryExample = "—";
}

document.querySelector("#t3-name").textContent = categoryName;
document.querySelector("#t3-description").textContent = categoryDescription;
document.querySelector("#t3-example").textContent = categoryExample;

let projectStatus = projectsCount >= 7 ? "Завершён" : "В разработке";

document.querySelector("#t4-name").textContent = developer.name;
document.querySelector("#t4-age").textContent = age + " лет (" + adultText.toLowerCase() + ")";
document.querySelector("#t4-projects").textContent = projectsCount;
document.querySelector("#t4-experience").textContent = experience + " мес.";
document.querySelector("#t4-level").textContent = level;
document.querySelector("#t4-junior").textContent = juniorText;
document.querySelector("#t4-category").textContent = categoryName;
document.querySelector("#t4-description").textContent = categoryDescription;
document.querySelector("#t4-example").textContent = categoryExample;
document.querySelector("#t4-access").textContent = accessText;
document.querySelector("#t4-base").textContent = baseText;
document.querySelector("#t4-discount").textContent = discountText;
document.querySelector("#t4-final").textContent = finalText;
document.querySelector("#t4-status").textContent = projectStatus;

// 13 лаба: форма

const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const serviceSelect = document.querySelector("#service");
const messageInput = document.querySelector("#message");
const agreementInput = document.querySelector("#agreement");
const messageCount = document.querySelector("#message-count");
const formSuccess = document.querySelector("#form-success");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;

// Показывает или убирает ошибку под полем. true — ошибки нет.
function showResult(input, message) {
    const error = document.querySelector("#" + input.id + "-error");
    error.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

// Задание 8
function validateName() {
    const value = nameInput.value.trim();
    const valid = value.length >= 2 && value.length <= 50 && nameRe.test(value);
    return showResult(nameInput, valid ? "" : "Введите имя: от 2 до 50 букв");
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Задание 9
function validateEmail() {
    const valid = emailRe.test(emailInput.value.trim());
    return showResult(emailInput, valid ? "" : "Введите корректный email");
}

const phoneRe = /^\+996\d{9}$/;

// Задание 10
function validatePhone() {
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
    const valid = phoneRe.test(phone);
    return showResult(phoneInput, valid ? "" : "Введите номер: +996 и 9 цифр");
}

// Задание 11: маска телефона
function formatPhone(value) {
    const text = value.trim();

    // Пользователь ещё набирает код +996 вручную
    if (["+", "+9", "+99", "+996"].includes(text)) {
        return text;
    }

    // Другой код страны не переделываем: его отклонит валидация
    if (text.startsWith("+") && !text.startsWith("+996")) {
        return text;
    }

    let digits = text.replace(/\D/g, "");

    // Убираем код страны, чтобы он не задвоился
    if (text.startsWith("+996") || (digits.startsWith("996") && digits.length >= 12)) {
        digits = digits.slice(3);
    }

    digits = digits.slice(0, 9);

    let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    return result;
}

phoneInput.addEventListener("input", () => {
    phoneInput.value = formatPhone(phoneInput.value);
});

// Задание 12
function validateService() {
    return showResult(serviceSelect, serviceSelect.value ? "" : "Выберите услугу");
}

function validateMessage() {
    const length = messageInput.value.trim().length;
    const valid = length >= 10 && length <= 500;
    return showResult(messageInput, valid ? "" : "Сообщение: от 10 до 500 символов");
}

function validateAgreement() {
    return showResult(agreementInput, agreementInput.checked ? "" : "Нужно ваше согласие");
}

function updateMessageCount() {
    messageCount.textContent = messageInput.value.length;
}

messageInput.addEventListener("input", updateMessageCount);

// Если поле уже подсвечено ошибкой, перепроверяем его во время исправления
const checks = [
    [nameInput, validateName],
    [emailInput, validateEmail],
    [phoneInput, validatePhone],
    [serviceSelect, validateService],
    [messageInput, validateMessage],
    [agreementInput, validateAgreement]
];

for (const [input, validate] of checks) {
    input.addEventListener("input", () => {
        formSuccess.textContent = "";
        if (input.classList.contains("invalid")) {
            validate();
        }
    });
}

// Убирает подсветку, ошибки и обнуляет счётчик
function clearFormState() {
    for (const [input] of checks) {
        input.classList.remove("valid", "invalid");
        input.removeAttribute("aria-invalid");
        document.querySelector("#" + input.id + "-error").textContent = "";
    }
    messageCount.textContent = "0";
}

// Задания 7 и 13: отправка формы
contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = Object.fromEntries(new FormData(contactForm));
    console.log("Данные формы:", data);

    // Вызываем все проверки отдельно, чтобы показать все ошибки сразу
    const a = validateName(), b = validateEmail();
    const c = validatePhone(), e = validateService();
    const f = validateMessage(), g = validateAgreement();

    if (!(a && b && c && e && f && g)) {
        formSuccess.textContent = "";
        return;
    }

    console.log("Заявка принята (без сервера):", data);
    formSuccess.textContent = "Спасибо, " + data.name.trim() + "! Заявка принята.";
    contactForm.reset();
    clearFormState();
});

// Задание 14: связь карточек услуг с формой
function orderService(serviceValue) {
    serviceSelect.value = serviceValue;
    formSuccess.textContent = "";
    if (serviceSelect.classList.contains("invalid")) {
        validateService();
    }
    document.querySelector("#contact-section").scrollIntoView({ behavior: "smooth" });
    // preventScroll, чтобы фокус не прерывал плавную прокрутку
    nameInput.focus({ preventScroll: true });
}

// Конец 13 лабы
