function pic(n) {
  const m = {
    Corbett: 4,
    Ganga: 2,
    Deodar: 3,
    Lakeview: 10,
    Snowline: 1,
    Sacred: 7,
    Saptapadi: 7,
    Shubh: 11,
    Rajwada: 1,
    Floral: 1,
    Pahadi: 7,
    Bridal: 8,
    Drone: 4,
    Welcome: 10,
    Mehendi: 11,
  };
  return m[n.split(" ")[0]] || 8;
}
const $ = (s) => document.querySelector(s),
  $$ = (s) => document.querySelectorAll(s);
const mem = {},
  get = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? d;
    } catch {
      return mem[k] ?? d;
    }
  },
  set = (k, v) => {
    mem[k] = v;
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {}
  };
const esc = (s) =>
    String(s ?? "").replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt(0) + ";"),
  inr = (n) => "₹" + n.toLocaleString("en-IN");
let cart = get("cart", []);
const count = () => ($("#count").textContent = cart.length);
count();
$("#menu").onclick = () => $("nav").classList.toggle("open");
// $$("[data-add]").forEach(
//   (b) =>
//     (b.onclick = () => {
//       cart.push({ n: b.dataset.add, p: +b.dataset.price });
//       set("cart", cart);
//       count();
//       b.textContent = "Added to cart";
//     }),
// );
$$("[data-wish]").forEach(
  (b) =>
    (b.onclick = () => {
      set("wish", [...new Set([...get("wish", []), b.dataset.wish])]);
      b.textContent = "Saved";
    }),
);
const q = $("#search");
if (q)
  q.oninput = () =>
    $$("[data-t]").forEach(
      (a) =>
        (a.hidden = !a.dataset.t.toLowerCase().includes(q.value.toLowerCase())),
    );
function draw() {
  const c = $("#cart");
  if (!c) return;
  c.innerHTML = cart.length
    ? cart
        .map(
          (x, i) =>
            `<div class="row"><img class="thumb" src="assets/p${pic(x.n)}.jpg" alt=""><span>${esc(x.n)}</span><span>${inr(x.p)} <button class="ghost" data-i="${i}">Remove</button></span></div>`,
        )
        .join("") + `<h3>Total ${inr(cart.reduce((s, x) => s + x.p, 0))}</h3>`
    : '<p>Your cart is empty. <a href="packages.html">Browse packages</a></p>';
  c.querySelectorAll("[data-i]").forEach(
    (b) =>
      (b.onclick = () => {
        cart.splice(b.dataset.i, 1);
        set("cart", cart);
        count();
        draw();
      }),
  );
}
draw();
$$("form").forEach(
  (f) =>
    (f.onsubmit = (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f)),
        m = f.querySelector(".msg");
      delete d.password;
      if (f.id == "checkout") {
        if (!cart.length) {
          m.textContent = "Add a venue or package to your cart first.";
          return;
        }
        set("orders", [
          ...get("orders", []),
          {
            ...d,
            items: cart.map((x) => x.n),
            total: cart.reduce((s, x) => s + x.p, 0),
          },
        ]);
        set("user", d);
        set("cart", []);
        location.href = "dashboard.html";
      } else if (f.id == "register") {
        set("user", d);
        location.href = "dashboard.html";
      } else if (f.id == "login") {
        location.href = "dashboard.html";
      } else {
        if (f.id == "profile") set("user", d);
        m.textContent =
          f.id == "profile"
            ? "Profile saved"
            : "Demo only: connect this form to your email service to receive enquiries.";
      }
    }),
);
if ($("#over")) {
  const u = get("user", {
      name: "Ananya Sharma",
      email: "ananya@example.com",
      phone: "9800000000",
    }),
    o = get("orders", [
      {
        date: "2027-02-18",
        guests: 180,
        items: ["Deodar Manor venue booking", "Floral mandap"],
        total: 605000,
      },
    ]),
    w = get("wish", ["Ganga Terrace", "Snowline Lodge"]);
  $("#over").innerHTML =
    `<h2>Namaste, ${esc(u.name || "guest")}</h2><p>${o.length} booking requests, ${w.length} saved venues, ${cart.length} items in cart.</p><div class="tiles"><div><b>64</b><p>Days to go</p></div><div><b>142</b><p>RSVPs</p></div><div><b>₹4.75L</b><p>Paid</p></div><div><b>68%</b><p>Planned</p></div></div><h3>Budget used</h3><p>Venue</p><progress max="100" value="70">70%</progress><p>Décor</p><progress max="100" value="45">45%</progress><p>Catering</p><progress max="100" value="30">30%</progress><p>Sample data for demonstration.</p>`;
  $("#book").innerHTML =
    o
      .map(
        (x) =>
          `<article><h3>${esc(x.date)}, ${esc(x.guests)} guests</h3><p>${x.items.map(esc).join(", ")}</p><p>${inr(x.total)}. Awaiting confirmation.</p></article>`,
      )
      .join("") ||
    '<p>No bookings yet. <a href="venues.html">Choose a venue</a></p>';
  $("#wish").innerHTML =
    w
      .map(
        (n) =>
          `<p class="row"><img class="thumb" src="assets/p${pic(n)}.jpg" alt=""><span>${esc(n)}</span></p>`,
      )
      .join("") || "<p>Save a venue to see it here.</p>";
  $$("[data-tab]").forEach(
    (b) =>
      (b.onclick = () =>
        [
          "over",
          "book",
          "wish",
          "check",
          "guests",
          "pay",
          "msg",
          "prof",
        ].forEach((i) => ($("#" + i).hidden = i != b.dataset.tab))),
  );
  const done = get("done", []);
  $$(".tick input").forEach((c) => {
    c.checked = done.includes(c.value);
    c.onchange = () =>
      set(
        "done",
        [...$$(".tick input:checked")].map((x) => x.value),
      );
  });
  for (const k in u) {
    const i = $(`#profile [name=${k}]`);
    if (i) i.value = u[k];
  }
}
if (window.AOS) {
  $$("section h2,.grid>*,.pic,form,.row").forEach((e, i) => {
    if (!e.closest(".dash,#cart") && !e.dataset.aos) {
      e.dataset.aos = "fade-up";
      e.dataset.aosDelay = (i % 3) * 120;
    }
  });
  AOS.init({
    duration: 900,
    once: true,
    disable: () => matchMedia("(prefers-reduced-motion:reduce)").matches,
  });
  addEventListener("load", () => AOS.refresh());
}
$("#wc").textContent = get("wish", []).length;
$$("[data-wish]").forEach((b) =>
  b.addEventListener(
    "click",
    () => ($("#wc").textContent = get("wish", []).length),
  ),
);
const find = () =>
  (location.href = "venues.html?q=" + encodeURIComponent($("#q").value));
$("#go").onclick = find;
$("#q").onkeydown = (e) => {
  if (e.key == "Enter") find();
};
const term = new URLSearchParams(location.search).get("q");
if (term && $("#search")) {
  $("#search").value = term;
  $("#search").oninput();
}
const tab = () => {
  const b = $(`[data-tab="${location.hash.slice(1)}"]`);
  if (b) b.click();
};
tab();
addEventListener("hashchange", tab);
$$("nav .dd>a").forEach((a) =>
  a.addEventListener("click", (e) => {
    if (innerWidth <= 900 && !a.parentNode.classList.contains("open")) {
      e.preventDefault();
      a.parentNode.classList.add("open");
    }
  }),
);
const wd = $("input[name=date]");
if (wd) wd.min = new Date().toISOString().slice(0, 10);
const g = $("input[name=guests]");
if (g) g.min = 1;
$$("input[type=tel]").forEach((p) => {
  p.pattern = "[0-9+ ]{10,15}";
  p.title = "Enter 10 to 15 digits";
});
