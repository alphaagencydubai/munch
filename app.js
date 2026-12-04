const $ = (q) => document.querySelector(q),
  I = (k) => icons[k],
  d = $("dialog"),
  root = document.documentElement;
const key = "munchDemo1";
let s = { en: false, b: 0, cart: {}, fav: {}, orders: [], name: "", points: 0 },
  filter = 0,
  query = "",
  timer,
  promptInstall;
try {
  Object.assign(s, JSON.parse(localStorage[key] || "{}"));
} catch {}
const T = (fa, en) => (s.en ? en : fa),
  N = (x) => Number(x).toLocaleString(T("fa-IR", "en-US")),
  price = (x) => N(x * 1000) + T(" تومان", " toman");
const routes = ["home", "menu", "basket", "profile", "crm"],
  glyphs = ["house", "utensils", "shopping-bag", "user-round", "gem"];
const labels = () =>
  T(
    ["خانه", "منو", "سبد", "پروفایل", "باشگاه"],
    ["Home", "Menu", "Basket", "Profile", "CRM"],
  );
const branch = (b = s.b) =>
  b ? T("لاله‌پارک", "Laleh Park") : T("ولیعصر", "Valiasr");
const address = (b) =>
  b
    ? T(
        "مرکز خرید لاله‌پارک، فودکورت",
        "Laleh Park Shopping Center, Food Court",
      )
    : T("ولیعصر، خیابان امیرکبیر", "Amir Kabir Street, Valiasr");
const data = [
  [
    "پپرونی با عسل تند",
    "Hot honey pepperoni",
    480,
    1,
    "پپرونی، موزارلا، ریحان و عسل تند",
    "Pepperoni, mozzarella, basil & chili honey",
  ],
  [
    "دبل اسمش برگر",
    "Double smash",
    390,
    2,
    "گوشت گوساله، چدار و خیارشور",
    "Beef, cheddar & pickles",
  ],
  [
    "آیس لاته",
    "Iced latte",
    145,
    3,
    "اسپرسو، شیر و یخ",
    "Espresso, milk & ice",
  ],
  [
    "چیزکیک سن‌سباستین",
    "Basque cheesecake",
    185,
    4,
    "پنیر خامه‌ای و وانیل",
    "Cream cheese & vanilla",
  ],
  [
    "پیتزا قارچ",
    "Mushroom pizza",
    410,
    1,
    "قارچ، موزارلا و آویشن",
    "Mushrooms, mozzarella & thyme",
  ],
  [
    "برگر مرغ سوخاری",
    "Crispy chicken",
    320,
    2,
    "مرغ سوخاری و سالاد کلم",
    "Fried chicken & slaw",
  ],
  ["اسپرسو", "Espresso", 95, 3, "دبل شات", "Double shot"],
  [
    "تیرامیسو",
    "Tiramisu",
    195,
    4,
    "قهوه، ماسکارپونه و کاکائو",
    "Coffee, mascarpone & cocoa",
  ],
  [
    "سیب‌زمینی پارمزان",
    "Parmesan fries",
    160,
    5,
    "پارمزان و جعفری",
    "Parmesan & parsley",
  ],
];
const nameOf = (i) => T(...data[i]),
  img = (i) => '<img alt="" src="a/' + i + '.webp">',
  logo = '<img class="logo" src="a/logo.svg" alt="MUNCH">';
const btn = (action, label, c = "", alt = "") =>
  '<button class="' +
  c +
  '" onclick="' +
  action +
  '" ' +
  (alt ? 'aria-label="' + alt + '"' : "") +
  ">" +
  label +
  "</button>";
const next = () => I("arrow-right"),
  ids = () => Object.keys(s.cart),
  count = () => Object.values(s.cart).reduce((a, b) => a + b, 0);
const total = () =>
  ids().reduce((v, i) => v + s.cart[i] * data[i][2], 0) - (s.reward ? 95 : 0);
const demo = () =>
  T(
    "نسخه نمایشی · منو، قیمت‌ها و امتیازها نمونه‌اند.",
    "Demo · Sample menu, prices and rewards.",
  );
const title = (x) => "<h1>" + x + "</h1>",
  note = (x) => "<p>" + x + "</p>",
  section = (x, y = "") => "<section><h2>" + x + "</h2>" + y + "</section>";
const wide = (a, x) => btn(a, x, "dark wide");
const page = () => Math.max(0, routes.indexOf(location.hash.slice(1)));
function toast(x) {
  $("#toast").textContent = x;
  $("#toast").classList.add("show");
  clearTimeout(timer);
  timer = setTimeout(() => $("#toast").classList.remove("show"), 1700);
}
function save() {
  try {
    localStorage[key] = JSON.stringify(s);
  } catch {
    toast(T("ذخیره نشد", "Unable to save"));
  }
  render();
}
function go(i) {
  if (d.open) d.close();
  if (page() === i) change();
  else {
    history.pushState(null, "", "#" + routes[i]);
    change();
  }
}
function change() {
  if (d.open) d.close();
  anchor = 0;
  filter = 0;
  query = "";
  render();
  scrollTo(0, 0);
  $("nav").classList.remove("small");
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
    $("main").animate(
      [
        { opacity: 0.2, transform: "translateY(9px)" },
        { opacity: 1, transform: "none" },
      ],
      250,
    );
}
onhashchange = change;
function sheet(x) {
  d.innerHTML =
    btn("dismiss()", I("x"), "circle close", T("بستن", "Close")) + x;
  d.showModal();
  d.scrollTop = 0;
}
function dismiss() {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return d.close();
  d.animate(
    [{ opacity: 1 }, { transform: "translateY(60px)", opacity: 0 }],
    160,
  ).finished.then(() => d.close());
}
d.onclick = (e) => {
  if (
    e.target === d &&
    (e.clientY < d.getBoundingClientRect().top ||
      e.clientX < d.getBoundingClientRect().left ||
      e.clientX > d.getBoundingClientRect().right ||
      e.clientY > d.getBoundingClientRect().bottom)
  )
    dismiss();
};
function branches() {
  sheet(
    title(T("انتخاب شعبه", "Choose location")) +
      [0, 1]
        .map((b) =>
          btn(
            "s.b=" + b + ";save();dismiss()",
            I("map-pin") +
              "<div>" +
              branch(b) +
              note(address(b)) +
              "</div>" +
              (s.b === b ? I("check") : ""),
            "row",
          ),
        )
        .join(""),
  );
}

function heart(i, modal = false) {
  const active = !!s.fav[i],
    label =
      (active
        ? T("حذف از علاقه‌مندی‌ها", "Unsave")
        : T("افزودن به علاقه‌مندی‌ها", "Save")) +
      " · " +
      nameOf(i);
  return btn(
    "s.fav[" +
      i +
      "]=!s.fav[" +
      i +
      "];save();" +
      (modal ? "detail(" + i + ")" : ""),
    I("heart"),
    "circle heart " + (active ? "loved" : ""),
    label,
  );
}
function grid(list) {
  return (
    '<div class="grid">' +
    list
      .map(
        (i) =>
          "<article>" +
          btn(
            "detail(" + i + ")",
            img(i) + "<strong>" + nameOf(i) + "</strong>",
            "dish",
          ) +
          heart(i) +
          '<section><div class="cost"><b>' +
          N(data[i][2] * 1000) +
          "</b> " +
          T("تومان", "toman") +
          "</div>" +
          btn(
            "add(" + i + ")",
            I("plus") + (s.cart[i] ? "<em>" + N(s.cart[i]) + "</em>" : ""),
            "circle add",
            T("افزودن ", "Add ") + nameOf(i),
          ) +
          "</section></article>",
      )
      .join("") +
    "</div>"
  );
}

function detail(i) {
  sheet(
    '<div class="photo">' +
      img(i) +
      "</div>" +
      section(nameOf(i), heart(i, true)) +
      note(T(...data[i].slice(4))) +
      wide(
        "add(" + i + ");dismiss()",
        T("افزودن به سبد", "Add to basket") + " · " + price(data[i][2]),
      ) +
      note(demo()),
  );
}
function add(i, delta = 1) {
  s.cart[i] = (s.cart[i] || 0) + delta;
  if (!s.cart[i]) {
    delete s.cart[i];
    if (i == 6) s.reward = false;
  }
  save();
  if (delta > 0 && page() != 2) toast(T("به سبد اضافه شد", "Added to basket"));
}
function home() {
  return (
    '<div class="hero"><div class="copy"><div class="eyebrow">' +
    T("پیشنهاد سرآشپز", "CHEF’S PICK") +
    "</div>" +
    title(T("پپرونی<br>با عسل تند", "Hot honey<br>pepperoni")) +
    '<div class="heroPrice">' +
    price(data[0][2]) +
    "</div>" +
    btn("detail(0)", T("سفارش پیتزا", "Order pizza") + next(), "metal") +
    "</div></div>" +
    section(
      T("منتخب مانچ", "MUNCH picks"),
      btn("go(1)", T("منوی کامل", "Full menu") + next()),
    ) +
    grid([1, 2, 3, 4]) +
    btn(
      "go(4)",
      I("gem") +
        "<b>" +
        T("باشگاه مانچ", "MUNCH Club") +
        "</b><span>" +
        N(s.points) +
        T(" امتیاز", " points") +
        "</span>" +
        next(),
      "metal wide clubLink",
    ) +
    section(T("شعبه‌ها", "Locations")) +
    [0, 1]
      .map((b) =>
        btn(
          "s.b=" + b + ";save();toast(branch())",
          '<b class="marker">' +
            N(b + 1) +
            "</b><div>" +
            branch(b) +
            note(address(b)) +
            "</div>" +
            (s.b === b ? I("check") : ""),
          "row",
        ),
      )
      .join("") +
    '<a href="https://www.instagram.com/munchgroup/" dir="ltr">@munchgroup ' +
    I("arrow-up-right") +
    "</a>"
  );
}
function menu() {
  return (
    title(T("منوی مانچ", "Menu")) +
    note(demo()) +
    "<label>" +
    I("search") +
    '<input type="search" placeholder="' +
    T("جستجو در منو", "Search the menu") +
    '" oninput="query=this.value;results()"></label><div class="chips">' +
    T(
      ["همه", "پیتزا", "برگر", "کافه", "دسر", "کنار غذا"],
      ["All", "Pizza", "Burgers", "Café", "Dessert", "Sides"],
    )
      .map((x, i) => btn("filter=" + i + ";results()", x))
      .join("") +
    '</div><div id="results"></div>'
  );
}
function results() {
  document
    .querySelectorAll(".chips button")
    .forEach((b, i) => b.classList.toggle("dark", filter === i));
  let list = data
    .map((_, i) => i)
    .filter(
      (i) =>
        (!filter || data[i][3] === filter) &&
        data[i]
          .slice(0, 2)
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    );
  $("#results").innerHTML = list.length
    ? grid(list)
    : note(T("موردی پیدا نشد", "No matches"));
}
const browse = () => wide("go(1)", T("دیدن منو", "Browse menu") + next());
const pickup = () => T("تحویل حضوری", "Pickup") + " · " + address(s.b);
const warning = () =>
  T(
    "این سفارش آزمایشی است. سفارشی ارسال و وجهی پرداخت نمی‌شود.",
    "Demo only. No order is sent and no payment is taken.",
  );
function basket() {
  return (
    '<div class="narrow">' +
    title(T("سبد سفارش", "Your basket")) +
    (count()
      ? btn("branches()", I("map-pin") + pickup() + I("chevron-down"), "row") +
        ids()
          .map(
            (i) =>
              '<div class="row">' +
              img(i) +
              "<div>" +
              nameOf(i) +
              note(price(data[i][2] * s.cart[i])) +
              '</div><div class="step">' +
              btn("add(" + i + ",-1)", I("minus"), "", T("کمتر", "Less")) +
              N(s.cart[i]) +
              btn("add(" + i + ")", I("plus"), "", T("بیشتر", "More")) +
              "</div></div>",
          )
          .join("") +
        (s.reward
          ? note(T("هدیه باشگاه", "Club reward") + " − " + price(95))
          : "") +
        section(T("مجموع", "Total"), "<b>" + price(total()) + "</b>") +
        wide("review()", T("بررسی سفارش", "Review order") + next()) +
        note(warning())
      : '<div class="empty"><div class="coin metal">' +
        I("shopping-bag") +
        "</div><h2>" +
        T("سبد شما خالی است", "Your basket is empty") +
        "</h2>" +
        note(pickup()) +
        browse() +
        "</div>") +
    "</div>"
  );
}
function review() {
  sheet(
    title(T("بررسی سفارش", "Review order")) +
      note(pickup()) +
      summary(s.cart) +
      (s.reward
        ? note(T("هدیه باشگاه", "Club reward") + " − " + price(95))
        : "") +
      section(T("مجموع", "Total"), "<b>" + price(total()) + "</b>") +
      note(warning()) +
      wide("place()", T("ثبت سفارش آزمایشی", "Confirm demo order")),
  );
}
function summary(cart) {
  return Object.keys(cart)
    .map(
      (i) =>
        '<div class="line"><span>' +
        N(cart[i]) +
        " × " +
        nameOf(i) +
        "</span><small>" +
        price(cart[i] * data[i][2]) +
        "</small></div>",
    )
    .join("");
}
function place() {
  if (!count()) return;
  s.orders.unshift({
    reward: s.reward,
    cart: s.cart,
    b: s.b,
    total: total(),
    date: Date.now(),
  });
  s.points += (total() > 0 ? 10 : 0) - (s.reward ? 30 : 0);
  s.reward = false;
  s.cart = {};
  save();
  go(3);
  toast(T("سفارش آزمایشی ذخیره شد", "Demo order saved"));
}
function profile() {
  let fav = Object.keys(s.fav).filter((i) => s.fav[i]);
  return (
    '<div class="narrow">' +
    '<div class="identity"><div class="coin metal">' +
    I("user-round") +
    "</div><div>" +
    title(labels()[3]) +
    N(s.orders.length) +
    T(" سفارش", " orders") +
    " · " +
    N(s.points) +
    T(" امتیاز", " points") +
    "</div></div>" +
    note(
      T(
        "اطلاعات فقط در این مرورگر می‌ماند.",
        "Your data stays in this browser.",
      ),
    ) +
    '<label><input id="nickname" maxlength="32" placeholder="' +
    T("نام نمایشی", "Display name") +
    '">' +
    btn("saveName()", T("ذخیره", "Save"), "dark") +
    "</label>" +
    btn(
      "install()",
      I("download") + T("افزودن به صفحه اصلی", "Add to Home Screen"),
      "row",
    ) +
    section(T("سفارش‌های آزمایشی", "Demo orders")) +
    (s.orders
      .map(
        (o, i) =>
          "<details><summary>" +
          N(s.orders.length - i) +
          " · " +
          branch(o.b) +
          " · " +
          price(o.total) +
          "</summary>" +
          note(new Date(o.date).toLocaleDateString(T("fa-IR", "en-US"))) +
          summary(o.cart) +
          (o.reward ||
          o.total <
            Object.keys(o.cart).reduce((v, i) => v + o.cart[i] * data[i][2], 0)
            ? note(T("هدیه باشگاه", "Club reward") + " − " + price(95))
            : "") +
          "</details>",
      )
      .join("") || note(T("هنوز سفارشی ندارید", "No orders yet"))) +
    section(T("علاقه‌مندی‌ها", "Favorites")) +
    (fav.length
      ? grid(fav)
      : note(
          T(
            "برای ذخیره، قلب کنار نام غذا را بزنید.",
            "Tap the heart in a dish to save it.",
          ),
        )) +
    "</div>"
  );
}
function saveName() {
  s.name = $("#nickname").value.trim();
  save();
  toast(T("ذخیره شد", "Saved"));
}
function club() {
  return (
    '<div class="narrow">' +
    title(T("باشگاه مشتریان", "MUNCH Club")) +
    '<div class="member metal">' +
    logo +
    '<div class="emboss"></div><div id="member"></div><b>' +
    N(s.points) +
    T(" امتیاز", " points") +
    "</b></div>" +
    section(T("یک اسپرسو مهمان ما", "Espresso on us"), I("coffee")) +
    note(
      T(
        "هر سفارش آزمایشی با مبلغ مثبت ۱۰ امتیاز دارد. با ۳۰ امتیاز یک اسپرسو بگیرید.",
        "Earn 10 points for each demo order with a total above zero. Redeem 30 for an espresso.",
      ),
    ) +
    '<div class="stamps">' +
    [10, 20, 30]
      .map(
        (n) =>
          '<div class="' +
          (s.points >= n ? "earned" : "") +
          '">' +
          I(n === 30 ? "coffee" : s.points >= n ? "check" : "star") +
          N(n) +
          "</div>",
      )
      .join("") +
    "</div>" +
    (s.reward
      ? wide("go(2)", T("هدیه در سبد", "Reward in basket"))
      : s.points >= 30
        ? wide("redeem()", T("افزودن اسپرسوی رایگان", "Add free espresso"))
        : browse()) +
    "</div>"
  );
}
function redeem() {
  if (s.points >= 30 && !s.reward) {
    s.reward = true;
    add(6);
    go(2);
  }
}
window.onbeforeinstallprompt = (e) => {
  e.preventDefault();
  promptInstall = e;
};
function install() {
  if (navigator.standalone || matchMedia("(display-mode:standalone)").matches)
    return toast(T("برنامه نصب شده", "Already installed"));
  if (promptInstall) {
    promptInstall.prompt();
    promptInstall = null;
    return;
  }
  sheet(
    title("MUNCH") +
      note(
        T(
          "در سافاری، اشتراک‌گذاری و سپس Add to Home Screen را بزنید. در کروم، از منو گزینه نصب برنامه را انتخاب کنید.",
          "In Safari, tap Share, then Add to Home Screen. In Chrome, choose Install app from the menu.",
        ),
      ),
  );
}
function render() {
  let p = page(),
    offset = $(".chips")?.scrollLeft || 0;
  root.lang = T("fa", "en");
  root.dir = T("rtl", "ltr");
  $("header").innerHTML =
    btn("go(0)", logo, "brand") +
    btn("branches()", I("map-pin") + branch() + I("chevron-down"), "location") +
    btn("s.en=!s.en;save()", T("EN", "فا"), "circle");
  $("main").innerHTML =
    [home, menu, basket, profile, club][p]() +
    "<footer>" +
    demo() +
    '<br><a class="signature" dir="ltr" lang="en" href="https://alphaa.agency/" target="_blank" rel="noopener">' +
    $("#splash .signature").innerHTML +
    "</a></footer>";
  if (p === 1) {
    $("input").value = query;
    results();
    $(".chips").scrollLeft = offset;
  }
  if (p === 3) $("#nickname").value = s.name;
  if (p === 4)
    $("#member").textContent = s.name || T("عضو مهمان", "Guest member");

  const dock = $("nav");
  if (!dock.children.length)
    dock.innerHTML = glyphs
      .map((g, i) =>
        btn(
          "go(" + i + ")",
          I(g) + "<span></span>" + (i === 2 ? "<sup hidden></sup>" : ""),
        ),
      )
      .join("");
  dock.setAttribute("aria-label", T("صفحه‌ها", "Pages"));
  dock.style.setProperty("--slot", s.en ? p : 4 - p);
  labels().forEach((label, i) => {
    const b = dock.children[i];
    b.classList.toggle("active", i === p);
    if (i === p) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
    b.querySelector("span").textContent = label;
    b.setAttribute(
      "aria-label",
      label + (i === 2 && count() ? " · " + N(count()) : ""),
    );
  });
  const badge = $("nav sup");
  badge.hidden = !count();
  badge.textContent = N(Math.min(count(), 99)) + (count() > 99 ? "+" : "");
}
let anchor = 0;
window.addEventListener(
  "scroll",
  () => {
    const y = Math.max(0, Math.min(scrollY, root.scrollHeight - innerHeight)),
      dock = $("nav");
    if (d.open) return;
    const small = dock.classList.contains("small");
    if (y <= 44 || (small && anchor - y > 16)) {
      dock.classList.remove("small");
      anchor = y;
    } else if (!small && y > 78 && y - anchor > 32) {
      dock.classList.add("small");
      anchor = y;
    } else anchor = small ? Math.max(y, anchor) : Math.min(y, anchor);
  },
  { passive: true },
);

render();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js");
