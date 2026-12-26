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
    ["Home", "Menu", "Basket", "Profile", "Club"],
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

const motion = () => !matchMedia("(prefers-reduced-motion: reduce)").matches;
let current = page(),
  positions = [0, 0, 0, 0, 0],
  anchor = 0,
  menuOffset = 0;
history.scrollRestoration = "manual";
function go(i) {
  if (d.open) d.close();
  if (current === i) {
    scrollTo({ top: 0, behavior: motion() ? "smooth" : "instant" });
    $("nav").classList.remove("small");
    return;
  }
  history.pushState(null, "", "#" + routes[i]);
  change();
}
function change() {
  if (d.open) d.close();
  const destination = page(),
    delta = (destination - current) * (s.en ? 1 : -1);
  positions[current] = Math.max(0, scrollY);
  if (current === 1) menuOffset = $(".chips").scrollLeft;
  current = destination;
  render();
  scrollTo(0, positions[current]);
  anchor = scrollY;
  $("nav").classList.remove("small");
  if (motion()) {
    const m = $("main");
    m.getAnimations().forEach((a) => a.cancel());
    m.animate(
      [
        {
          opacity: 0.38,
          transform: "translateX(" + Math.sign(delta) * 12 + "px)",
        },
        { opacity: 1, transform: "none" },
      ],
      { duration: 220, easing: "cubic-bezier(.2,.75,.25,1)" },
    );
  }
}
onhashchange = change;
let closing, pull, draftName;
function sheet(x) {
  closing?.cancel();
  d.style.transform = "";
  d.innerHTML =
    '<div class="grab"></div>' +
    btn("dismiss()", I("x"), "circle close", T("بستن", "Close")) +
    x;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}
function dismiss() {
  if (!motion()) return d.close();
  closing?.cancel();
  const distance = d.getBoundingClientRect().height;
  closing = d.animate(
    [
      { opacity: 1, transform: getComputedStyle(d).transform },
      {
        transform:
          "translateY(" + Math.min(distance, (pull?.offset || 0) + 56) + "px)",
        opacity: 0,
      },
    ],
    { duration: 155, easing: "ease-in" },
  );
  closing.onfinish = () => d.close();
}
d.oncancel = (e) => {
  e.preventDefault();
  dismiss();
};

d.addEventListener("pointerdown", (e) => {
  if (!e.isPrimary || !e.target.closest(".grab")) return;
  pull = { id: e.pointerId, y: e.clientY, offset: 0 };
  d.setPointerCapture(e.pointerId);
});
d.addEventListener("pointermove", (e) => {
  if (pull?.id !== e.pointerId) return;
  pull.offset = Math.max(0, e.clientY - pull.y);
  if (motion()) d.style.transform = "translateY(" + pull.offset + "px)";
});
function drop(e) {
  if (pull?.id !== e.pointerId) return;
  if (e.type === "pointerup" && pull.offset > 58) dismiss();
  else {
    const from = d.style.transform;
    d.style.transform = "";
    if (motion())
      d.animate([{ transform: from }, { transform: "none" }], {
        duration: 190,
        easing: "ease-out",
      });
  }
  pull = null;
}
d.addEventListener("pointercancel", drop);
d.addEventListener("pointerup", drop);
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

function heart(i, modal = false, qty = 1) {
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
      (modal ? "detail(" + i + "," + qty + ")" : ""),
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
          controls(i) +
          "</section></article>",
      )
      .join("") +
    "</div>"
  );
}

function controls(i) {
  const amount = s.cart[i] || 0;
  const more = btn(
    "add(" + i + ")",
    I("plus"),
    amount ? "" : "add",
    T("افزودن ", "Add ") + nameOf(i),
  );
  return amount
    ? '<div class="step">' +
        btn(
          "add(" + i + ",-1)",
          I("minus"),
          "",
          T("کم کردن ", "Remove one ") + nameOf(i),
        ) +
        "<b>" +
        N(amount) +
        "</b>" +
        more +
        "</div>"
    : more;
}
function detail(i, qty = 1) {
  sheet(
    '<div class="photo">' +
      img(i) +
      "</div>" +
      section(nameOf(i), heart(i, true, qty)) +
      note(T(...data[i].slice(4))) +
      '<div class="quantity"><strong>' +
      T("تعداد", "Quantity") +
      '</strong><div class="step">' +
      btn(
        "detail(" + i + "," + Math.max(1, qty - 1) + ")",
        I("minus"),
        "",
        T("کمتر", "Fewer"),
      ) +
      N(qty) +
      btn(
        "detail(" + i + "," + Math.min(99, qty + 1) + ")",
        I("plus"),
        "",
        T("بیشتر", "More"),
      ) +
      "</div></div>" +
      wide(
        "add(" + i + "," + qty + ");dismiss()",
        T("افزودن به سبد", "Add to basket") + " · " + price(data[i][2] * qty),
      ) +
      note(demo()),
  );
}

function add(i, delta = 1) {
  s.cart[i] = Math.max(0, (s.cart[i] || 0) + delta);
  if (!s.cart[i]) {
    delete s.cart[i];
    if (i == 6) s.reward = false;
  }
  save();
  if (page() !== 2 && motion())
    $("nav button:nth-child(3) .symbol").animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.19)" },
        { transform: "scale(1)" },
      ],
      { duration: 310, easing: "ease-out" },
    );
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
      ["همه", "پیتزا", "برگر", "کافه", "دسر", "کنار غذا", "محبوب‌ها"],
      ["All", "Pizza", "Burgers", "Café", "Dessert", "Sides", "Saved"],
    )
      .map((x, i) => btn("filter=" + i + ";results()", x))
      .join("") +
    '</div><div id="results"></div>'
  );
}
function results() {
  document
    .querySelectorAll(".chips button")
    .forEach((b, i) => b.setAttribute("aria-pressed", String(filter === i)));
  let list = data
    .map((_, i) => i)
    .filter(
      (i) =>
        (!filter || (filter === 6 ? s.fav[i] : data[i][3] === filter)) &&
        data[i]
          .slice(0, 2)
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    );
  $("#results").innerHTML = list.length
    ? grid(list)
    : '<div class="empty">' +
      note(
        filter === 6 && !query
          ? T(
              "برای ذخیره، قلب روی عکس رو بزن.",
              "Tap the heart on a dish to save it.",
            )
          : T("موردی پیدا نشد", "No matches"),
      ) +
      btn("query='';filter=0;render()", T("نمایش همه", "Show all"), "reset") +
      "</div>";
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
  positions[3] = 0;
  positions[2] = 0;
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
    '<label><input id="nickname" oninput="draftName=this.value" maxlength="32" placeholder="' +
    T("نام نمایشی", "Display name") +
    '">' +
    btn("saveName()", T("ذخیره", "Save"), "dark") +
    "</label>" +
    btn(
      "s.fixedDock=!s.fixedDock;save()",
      I("house") +
        T("نمایش همیشگی نام تب‌ها", "Always show tab labels") +
        '<span class="toggle ' +
        (s.fixedDock ? "on" : "") +
        '" role="switch" aria-checked="' +
        !!s.fixedDock +
        '"></span>',
      "row",
    ) +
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
  draftName = undefined;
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
    offset = $(".chips")?.scrollLeft ?? menuOffset;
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
  if (p === 3) $("#nickname").value = draftName ?? s.name;
  if (p === 4)
    $("#member").textContent = s.name || T("عضو مهمان", "Guest member");

  const dock = $("nav");
  if (!dock.children.length)
    dock.innerHTML = glyphs
      .map((g, i) =>
        btn(
          "go(" + i + ")",
          '<i class="symbol">' +
            I(g) +
            (i === 2 ? "<sup hidden></sup>" : "") +
            "</i><span></span>",
        ),
      )
      .join("");
  dock.classList.toggle("pinned", !!s.fixedDock);
  if (s.fixedDock) dock.classList.remove("small");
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

window.addEventListener(
  "scroll",
  () => {
    const y = Math.max(0, Math.min(scrollY, root.scrollHeight - innerHeight)),
      dock = $("nav");
    if (d.open || s.fixedDock || slide?.drag) return;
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

// Sliding across the dock previews a tab. Release outside it to cancel.
const bar = $("nav");
let slide = null;
function preview(e) {
  if (!slide || e.pointerId !== slide.id) return;
  const r = bar.getBoundingClientRect();
  const slot = Math.max(
    0,
    Math.min(4, Math.floor(((e.clientX - r.left - 6) / (r.width - 12)) * 5)),
  );
  const outside =
    e.clientY < r.top - 16 ||
    e.clientY > r.bottom + 16 ||
    e.clientX < r.left ||
    e.clientX > r.right;
  slide.index = outside ? -1 : s.en ? slot : 4 - slot;
  const active = outside ? current : slide.index;
  bar.style.setProperty("--slot", s.en ? active : 4 - active);
  Array.from(bar.children).forEach((b, i) =>
    b.classList.toggle("active", i === active),
  );
}
bar.addEventListener("pointerdown", (e) => {
  if (!e.isPrimary || e.button !== 0 || !e.target.closest("button")) return;
  slide = { id: e.pointerId, x: e.clientX, y: e.clientY, drag: false };
});
bar.addEventListener("pointermove", (e) => {
  if (!slide || slide.id !== e.pointerId) return;
  if (!slide.drag && Math.hypot(e.clientX - slide.x, e.clientY - slide.y) > 8) {
    slide.drag = true;
    bar.setPointerCapture(e.pointerId);
    bar.classList.add("drag");
  }
  if (slide.drag) preview(e);
});
function release(e) {
  if (
    !slide ||
    slide.id !== e.pointerId ||
    (e.type === "lostpointercapture" && e.target !== bar)
  )
    return;
  if (slide.drag && e.type === "pointerup") preview(e);
  const drag = slide.drag,
    idx = slide.index;
  slide = null;
  bar.classList.remove("drag");
  if (!drag) return;
  if (e.type === "pointerup" && idx >= 0 && idx !== current) go(idx);
  else {
    bar.style.setProperty("--slot", s.en ? current : 4 - current);
    Array.from(bar.children).forEach((b, i) =>
      b.classList.toggle("active", i === current),
    );
  }
}
for (const type of ["pointercancel", "pointerup", "lostpointercapture"])
  bar.addEventListener(type, release);
window.addEventListener("pointerup", release);
render();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js");

$("#splash").addEventListener("animationend", (e) => {
  if (e.animationName === "unveil") $("#splash").classList.add("finished");
});
