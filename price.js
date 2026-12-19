// Урок 1. Поменяй цену полировки, сохрани файл и обнови страницу.
const services = [
  { name: "Полировка кузова", price: 10000 },
  { name: "Керамическое покрытие", price: 15000 },
  { name: "Химчистка салона", price: 8000 },
  { name: "Защитная пленка", price: 50000 },
  { name: "Антидождь", price: 3000}
];

const list = document.querySelector("#services");
const total = document.querySelector("output");

function rubles(number) {
  return number.toLocaleString("ru-RU") + " ₽";
}

// Создаём по одной строке для каждой услуги.
for (const service of services) {
  const row = document.createElement("label");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.value = service.price;
  const price = document.createElement("b");
  price.textContent = rubles(service.price);
  row.append(checkbox, service.name, price);
  list.append(row);
}

const slider = document.querySelector("#slider");
const comparison = document.querySelector(".comparison");

function updateComparison() {
    comparison.style.setProperty(
        "--cut",
        slider.value + "%"
    );
}

slider.addEventListener("input", updateComparison);
updateComparison();
const form = document.querySelector("#bookingForm");
const date = document.querySelector("#date");
const time = document.querySelector("#time");
const result = document.querySelector("#bookingResult");

const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
date.min = today.toISOString().split("T")[0];

form.addEventListener("submit", function(event) {
event.preventDefault();
const phone = form.querySelector('input[type="tel"]');
const number = phone.value.replace(/[\s()-]/g, "");

if (!/^(\+7|8)\d{10}$/.test(number)) {
    result.textContent = "Введите корректный номер телефона.";
    result.style.color = "#ff5555";
    return;
}

if (!list.querySelector("input:checked")) {
    result.textContent = "Выберите хотя бы одну услугу.";
    result.style.color = "#ff5555";
    return;
}

result.style.color = "#80b5ff";
const visit = new Date(date.value + "T" + time.value);

if (visit <= new Date()) {
    result.textContent = "Выберите будущее время.";
    return;
}

result.textContent = "";

const modal = document.querySelector("#successModal");

document.querySelector("#modalDate").textContent =
    "Дата посещения — " +
    visit.toLocaleDateString("ru-RU") +
    " в " + time.value;

document.querySelector("#modalPrice").textContent =
    orderTotal.textContent;

modal.showModal();

document.querySelector("#closeModal").onclick = function() {
    modal.close();
};
});
const orderList = document.querySelector("#orderList");
const orderTotal = document.querySelector("#orderTotal");

function updateOrder() {
orderList.innerHTML = "";
let sum = 0;
const boxes = list.querySelectorAll("input");

boxes.forEach((box, index) => {
    if (box.checked) {
        const item = document.createElement("p");

        item.textContent =
            services[index].name + " — " +
            rubles(services[index].price);

        orderList.append(item);
        sum += services[index].price;
    }
});

if (sum === 0) {
    orderList.textContent =
        "Выберите услуги в калькуляторе";
}

total.textContent = rubles(sum);
orderTotal.textContent = "Итого — " + total.textContent;
}

list.addEventListener("change", updateOrder);
updateOrder();
const photoModal = document.querySelector("#photoModal");
const largePhoto = document.querySelector("#largePhoto");
const closePhoto = document.querySelector("#closePhoto");

document.querySelectorAll(".gallery-card").forEach(card => {
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      card.click();
    }
  });
  card.addEventListener("click", () => {
const image = card.querySelector("img");

    largePhoto.src = image.src;
    largePhoto.alt = image.alt;

    photoModal.showModal();
});});

closePhoto.addEventListener("click", () => {
photoModal.close();
});

photoModal.addEventListener("click", event => {
if (event.target === photoModal) {
photoModal.close();
}
});
const elements = document.querySelectorAll(
    "#price, .gallery, .about, .booking, .contacts, .comparison"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

elements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});
const menuToggle = document.querySelector("#menuToggle");
const mobileNav = document.querySelector("header nav");

function closeMenu() {
  menuToggle.classList.remove("active");
  mobileNav.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Открыть меню");
}

menuToggle.addEventListener("click", () => {
  const opened = mobileNav.classList.toggle("active");

  menuToggle.classList.toggle("active", opened);
  menuToggle.setAttribute("aria-expanded", String(opened));
  menuToggle.setAttribute("aria-label",
    opened ? "Закрыть меню" : "Открыть меню"
  );
});

document.querySelectorAll("header a").forEach(link => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});
window.matchMedia("(max-width: 850px)").addEventListener("change", closeMenu);
