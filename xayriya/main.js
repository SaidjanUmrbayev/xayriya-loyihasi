// =========================================================
// MEHR — umumiy skriptlar
// =========================================================
const fmt = n => new Intl.NumberFormat("uz-UZ").format(Math.round(n)).replace(/,/g, " ") + " so'm";
const fmtShort = n => n >= 1e6 ? (n / 1e6).toFixed(n % 1e6 === 0 ? 0 : 1).replace(".", ",") + " mln" : fmt(n);
const pct = p => Math.min(100, Math.round(p.raised / p.goal * 100));
const icon = (name, size = 56, color = "#fff") =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

// ---------- Mobil menyu ----------
function initNav() {
  const burger = document.querySelector(".burger");
  const nav = document.getElementById("nav");
  if (!burger || !nav) return;
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!open));
    burger.setAttribute("aria-label", open ? "Menyuni ochish" : "Menyuni yopish");
    nav.classList.toggle("is-open", !open);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      burger.focus();
    }
  });
}

// ---------- Loyiha kartasi ----------
function cardHTML(p) {
  const percent = pct(p);
  const badge = p.done
    ? '<span class="badge badge--done">✓ Yakunlangan</span>'
    : p.urgent ? '<span class="badge badge--urgent">⚡ Shoshilinch</span>' : "";
  return `
  <article class="card reveal">
    <div class="card__media ${p.media}">${badge}${icon(p.icon, 64)}</div>
    <div class="card__body">
      <span class="card__cat">${CATEGORIES[p.cat]} · ${p.region}</span>
      <h3 class="card__title"><a href="loyiha.html?id=${p.id}">${p.title}</a></h3>
      <p class="card__text">${p.short}</p>
      <div class="card__foot">
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}" aria-label="Yig'im: ${percent}%">
          <div class="progress__bar" data-width="${percent}"></div>
        </div>
        <div class="progress-meta">
          <span><strong>${fmtShort(p.raised)}</strong> / ${fmtShort(p.goal)}</span>
          <span>${percent}%</span>
        </div>
        <div class="progress-meta">
          <span>👥 ${p.donors} xayriyachi</span>
          <span>${p.done ? "Yakunlandi" : "⏳ " + p.days + " kun qoldi"}</span>
        </div>
      </div>
    </div>
  </article>`;
}

// ---------- Progress va reveal animatsiyalari ----------
function animateIn(root = document) {
  const els = root.querySelectorAll(".reveal:not(.is-visible), .progress__bar[data-width]");
  if (!("IntersectionObserver" in window)) {
    els.forEach(show);
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { show(en.target); io.unobserve(en.target); } });
  }, { threshold: .15 });
  els.forEach(el => io.observe(el));
  function show(el) {
    if (el.classList.contains("reveal")) el.classList.add("is-visible");
    if (el.dataset.width) el.style.width = el.dataset.width + "%";
  }
}

// ---------- Raqamlarni sanash animatsiyasi ----------
function countUp() {
  document.querySelectorAll("[data-count]").forEach(el => {
    const target = +el.dataset.count, suffix = el.dataset.suffix || "";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { el.textContent = target.toLocaleString("ru-RU") + suffix; return; }
    let start = null;
    const step = t => {
      if (!start) start = t;
      const k = Math.min(1, (t - start) / 1400);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))).toLocaleString("ru-RU") + suffix;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

// ---------- Toast ----------
function toast(msg) {
  let t = document.querySelector(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast"; t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite");
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("is-show");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("is-show"), 2600);
}

// ---------- Bosh sahifa ----------
function initHome() {
  const box = document.getElementById("featured");
  if (!box) return;
  box.innerHTML = PROJECTS.filter(p => !p.done).slice(0, 3).map(cardHTML).join("");
  const total = PROJECTS.reduce((s, p) => s + p.raised, 0);
  const hero = PROJECTS[0];
  document.getElementById("hero-pct").dataset.width = pct(hero);
  document.getElementById("hero-pct-text").textContent = pct(hero) + "%";
  document.getElementById("hero-raised").textContent = fmt(hero.raised);
  document.getElementById("hero-goal").textContent = "maqsad: " + fmt(hero.goal);
  document.getElementById("total-raised").dataset.count = Math.round(total / 1e6);
  countUp();
}

// ---------- Katalog: qidiruv + filtr + saralash ----------
function initCatalog() {
  const list = document.getElementById("catalog");
  if (!list) return;
  const chipsBox = document.getElementById("chips");
  const search = document.getElementById("search");
  const sort = document.getElementById("sort");
  const info = document.getElementById("results-info");
  const params = new URLSearchParams(location.search);
  let cat = CATEGORIES[params.get("cat")] ? params.get("cat") : "all";

  chipsBox.innerHTML = Object.entries(CATEGORIES).map(([k, v]) =>
    `<button type="button" class="chip" data-cat="${k}" aria-pressed="${k === cat}">${v}</button>`).join("");

  chipsBox.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    cat = b.dataset.cat;
    chipsBox.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", String(c === b)));
    render();
  });
  search.addEventListener("input", render);
  sort.addEventListener("change", render);

  function render() {
    const q = search.value.trim().toLowerCase();
    let items = PROJECTS.filter(p =>
      (cat === "all" || p.cat === cat) &&
      (!q || (p.title + p.short + p.region).toLowerCase().includes(q)));
    const s = sort.value;
    items.sort((a, b) =>
      s === "urgent" ? (!!b.urgent - !!a.urgent) || (a.days - b.days) :
      s === "progress" ? pct(b) - pct(a) :
      s === "donors" ? b.donors - a.donors :
      (!!a.done - !!b.done) || (a.days - b.days));
    info.textContent = `${items.length} ta loyiha topildi`;
    list.innerHTML = items.length ? items.map(cardHTML).join("") :
      `<div class="empty" style="grid-column:1/-1"><p><strong>Hech narsa topilmadi</strong></p><p>Boshqa kalit so'z yoki kategoriyani tanlab ko'ring.</p></div>`;
    animateIn(list);
  }
  render();
}

// ---------- Loyiha tafsiloti ----------
function initDetail() {
  const root = document.getElementById("detail");
  if (!root) return;
  const id = +new URLSearchParams(location.search).get("id") || 1;
  const p = PROJECTS.find(x => x.id === id) || PROJECTS[0];
  const percent = pct(p);
  document.title = p.title + " — Mehr";
  root.innerHTML = `
    <nav class="breadcrumbs" aria-label="Navigatsiya yo'li"><a href="index.html">Bosh sahifa</a> / <a href="loyihalar.html">Loyihalar</a> / <span aria-current="page">${p.title}</span></nav>
    <div class="detail">
      <div>
        <div class="detail__media ${p.media}">${icon(p.icon, 110)}</div>
        <span class="card__cat">${CATEGORIES[p.cat]} · ${p.region}</span>
        <h1 style="font-size:clamp(1.6rem,3.5vw,2.4rem);margin-top:.4rem">${p.title}</h1>
        <p style="color:var(--c-muted)">Tashkilotchi: <strong style="color:var(--c-ink)">${p.org}</strong> · ✓ Tasdiqlangan loyiha</p>
        <div class="tabs" role="tablist" aria-label="Loyiha ma'lumotlari">
          <button class="tab" role="tab" id="t1" aria-selected="true" aria-controls="p1">Loyiha haqida</button>
          <button class="tab" role="tab" id="t2" aria-selected="false" aria-controls="p2" tabindex="-1">Yangiliklar (${p.updates.length})</button>
          <button class="tab" role="tab" id="t3" aria-selected="false" aria-controls="p3" tabindex="-1">Xayriyachilar</button>
        </div>
        <div role="tabpanel" id="p1" aria-labelledby="t1">
          <p>${p.text}</p>
          <h3>Mablag' qanday sarflanadi?</h3>
          <ul><li>85% — to'g'ridan-to'g'ri loyiha ehtiyojlariga</li><li>10% — yetkazib berish va logistika</li><li>5% — bank to'lovlari va hisobot</li></ul>
        </div>
        <div role="tabpanel" id="p2" aria-labelledby="t2" hidden>
          <ol class="timeline">${p.updates.map(u => `<li><time datetime="${u[0]}">${u[0].split("-").reverse().join(".")}</time><p>${u[1]}</p></li>`).join("")}</ol>
        </div>
        <div role="tabpanel" id="p3" aria-labelledby="t3" hidden>
          <ul class="donors">
            ${[["Anonim", 500000, "2 soat oldin"], ["Dilnoza R.", 200000, "5 soat oldin"], ["Jasur T.", 1000000, "kecha"], ["Anonim", 50000, "kecha"], ["Malika S.", 300000, "2 kun oldin"]]
              .map(d => `<li><span><span class="avatar" aria-hidden="true">${d[0][0]}</span>${d[0]}</span><span><strong>${fmt(d[1])}</strong> · ${d[2]}</span></li>`).join("")}
          </ul>
        </div>
      </div>
      <aside class="panel panel--sticky" aria-label="Yig'im holati">
        <div class="raised">${fmt(p.raised)}</div>
        <p style="color:var(--c-muted);margin:0 0 1rem">yig'ildi, maqsad: ${fmt(p.goal)}</p>
        <div class="progress progress--lg" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}" aria-label="Yig'im: ${percent}%"><div class="progress__bar" data-width="${percent}"></div></div>
        <div class="mini-stats">
          <div><b>${percent}%</b><span>bajarildi</span></div>
          <div><b>${p.donors}</b><span>xayriyachi</span></div>
          <div><b>${p.done ? "—" : p.days}</b><span>kun qoldi</span></div>
        </div>
        ${p.done
          ? '<div class="alert alert--info">Ushbu loyiha yakunlangan. Boshqa loyihalarga yordam bera olasiz.</div><a href="loyihalar.html" class="btn btn--teal btn--block">Boshqa loyihalar</a>'
          : `<a href="yordam.html?id=${p.id}" class="btn btn--primary btn--block">Yordam berish</a>`}
        <button type="button" class="btn btn--ghost btn--block" id="share" style="margin-top:.75rem">Ulashish</button>
        <p style="font-size:var(--fs-xs);color:var(--c-muted);margin:1rem 0 0;text-align:center">🔒 Xavfsiz to'lov · Har oy ochiq hisobot</p>
      </aside>
    </div>`;

  // Tablar (klaviatura bilan ham ishlaydi)
  const tabs = [...root.querySelectorAll(".tab")];
  const select = t => {
    tabs.forEach(x => {
      const on = x === t;
      x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
    });
    t.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") select(tabs[(i + 1) % tabs.length]);
      if (e.key === "ArrowLeft") select(tabs[(i - 1 + tabs.length) % tabs.length]);
    });
  });
  document.getElementById("share").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(location.href); toast("Havola nusxalandi ✓"); }
    catch { toast("Havolani manzil satridan nusxalang"); }
  });
}

// ---------- Yordam formasi (3 bosqichli, validatsiya bilan) ----------
function initDonate() {
  const form = document.getElementById("donate-form");
  if (!form) return;
  const id = +new URLSearchParams(location.search).get("id");
  const projSel = document.getElementById("project");
  PROJECTS.filter(p => !p.done).forEach(p => projSel.add(new Option(p.title, p.id, false, p.id === id)));

  let step = 1, amount = 100000;
  const steps = [...form.querySelectorAll("[data-step]")];
  const stepper = [...document.querySelectorAll(".stepper li")];
  const amountInput = document.getElementById("custom-amount");
  const amountBtns = [...form.querySelectorAll(".amount")];

  amountBtns.forEach(b => b.addEventListener("click", () => {
    amount = +b.dataset.value;
    amountBtns.forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    amountInput.value = "";
    clearErr(amountInput);
    summary();
  }));
  amountInput.addEventListener("input", () => {
    amountInput.value = amountInput.value.replace(/\D/g, "").replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    const v = +amountInput.value.replace(/\s/g, "");
    if (v) { amount = v; amountBtns.forEach(x => x.setAttribute("aria-pressed", "false")); }
    summary();
  });

  const phone = document.getElementById("phone");
  phone.addEventListener("input", () => {
    let d = phone.value.replace(/\D/g, "").replace(/^998/, "").slice(0, 9);
    let out = "+998";
    if (d.length) out += " " + d.slice(0, 2);
    if (d.length > 2) out += " " + d.slice(2, 5);
    if (d.length > 5) out += " " + d.slice(5, 7);
    if (d.length > 7) out += " " + d.slice(7, 9);
    phone.value = out;
  });
  const card = document.getElementById("card");
  card.addEventListener("input", () => {
    card.value = card.value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
  });
  const exp = document.getElementById("exp");
  exp.addEventListener("input", () => {
    const d = exp.value.replace(/\D/g, "").slice(0, 4);
    exp.value = d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
  });

  form.querySelectorAll("input[name=freq], #project, #anon").forEach(el => el.addEventListener("change", summary));
  form.querySelectorAll("input[name=pay]").forEach(el => el.addEventListener("change", () => {
    document.getElementById("card-fields").hidden = el.value === "cash" && el.checked;
    summary();
  }));

  // Real vaqtda validatsiya (blur bo'lganda)
  form.querySelectorAll(".input, .select").forEach(el => el.addEventListener("blur", () => { if (el.value) validate(el); }));

  function setErr(el, msg) {
    const f = el.closest(".field"); f.classList.add("has-error"); f.classList.remove("is-valid");
    el.setAttribute("aria-invalid", "true");
    f.querySelector(".error-msg").textContent = msg;
    return false;
  }
  function clearErr(el) {
    const f = el.closest(".field"); f.classList.remove("has-error");
    el.removeAttribute("aria-invalid");
    if (el.value) f.classList.add("is-valid");
    return true;
  }
  function validate(el) {
    const v = el.value.trim();
    switch (el.id) {
      case "custom-amount": return amount < 5000 ? setErr(el, "Minimal summa — 5 000 so'm") : clearErr(el);
      case "name": return document.getElementById("anon").checked || v.length >= 2 ? clearErr(el) : setErr(el, "Ismingizni kiriting (kamida 2 ta harf)");
      case "phone": return /^\+998 \d{2} \d{3} \d{2} \d{2}$/.test(v) ? clearErr(el) : setErr(el, "Telefon raqam to'liq emas: +998 90 123 45 67");
      case "email": return !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? clearErr(el) : setErr(el, "Email manzili noto'g'ri formatda");
      case "card": return luhn(v.replace(/\s/g, "")) ? clearErr(el) : setErr(el, "Karta raqami noto'g'ri (16 ta raqam)");
      case "exp": {
        const m = v.match(/^(\d{2})\/(\d{2})$/);
        if (!m || +m[1] < 1 || +m[1] > 12) return setErr(el, "Format: OO/YY");
        const end = new Date(2000 + +m[2], +m[1], 0);
        return end < new Date() ? setErr(el, "Karta muddati tugagan") : clearErr(el);
      }
      default: return true;
    }
  }
  function luhn(n) {
    if (!/^\d{16}$/.test(n)) return false;
    // Demo uchun: UzCard/Humo (8600/9860) raqamlari Luhn talab qilmaydi
    if (/^(8600|9860|5614)/.test(n)) return true;
    let s = 0;
    for (let i = 0; i < 16; i++) { let d = +n[15 - i]; if (i % 2) { d *= 2; if (d > 9) d -= 9; } s += d; }
    return s % 10 === 0;
  }

  function validStep(n) {
    const box = steps[n - 1];
    let ok = true, first = null;
    if (n === 1) {
      if (amountInput.value || amount < 5000) { if (!validate(amountInput)) { ok = false; first = amountInput; } }
    }
    box.querySelectorAll("[data-validate]").forEach(el => {
      if (el.closest("[hidden]")) return;
      if (!validate(el)) { ok = false; first = first || el; }
    });
    if (n === 3) {
      const agree = document.getElementById("agree");
      const f = agree.closest(".field");
      if (!agree.checked) { f.classList.add("has-error"); ok = false; first = first || agree; }
      else f.classList.remove("has-error");
    }
    const alert = box.querySelector(".alert--error");
    if (alert) alert.hidden = ok;
    if (first) first.focus();
    return ok;
  }

  function go(n) {
    step = n;
    steps.forEach((s, i) => s.hidden = i !== n - 1);
    stepper.forEach((li, i) => {
      li.classList.toggle("is-active", i === n - 1);
      li.classList.toggle("is-done", i < n - 1);
      li.toggleAttribute("aria-current", i === n - 1);
    });
    const h = steps[n - 1].querySelector(".legend");
    if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    form.closest(".panel").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  form.addEventListener("click", e => {
    if (e.target.matches("[data-next]") && validStep(step)) go(step + 1);
    if (e.target.matches("[data-prev]")) go(step - 1);
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!validStep(3)) return;
    const btn = form.querySelector("[type=submit]");
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner" aria-hidden="true"></span> To\'lov amalga oshirilmoqda...';
    setTimeout(() => {
      form.hidden = true;
      document.querySelector(".stepper").hidden = true;
      const ok = document.getElementById("success");
      ok.hidden = false;
      document.getElementById("success-amount").textContent = fmt(amount);
      document.getElementById("success-project").textContent = projSel.options[projSel.selectedIndex].text;
      ok.querySelector("h2").focus();
    }, 1600);
  });

  function summary() {
    const freq = form.querySelector("input[name=freq]:checked").value;
    const fee = document.getElementById("fee").checked ? Math.round(amount * 0.03) : 0;
    document.getElementById("s-project").textContent = projSel.options[projSel.selectedIndex]?.text || "—";
    document.getElementById("s-amount").textContent = fmt(amount);
    document.getElementById("s-freq").textContent = freq === "monthly" ? "Har oy" : "Bir martalik";
    document.getElementById("s-fee").textContent = fmt(fee);
    document.getElementById("s-total").textContent = fmt(amount + fee) + (freq === "monthly" ? " / oy" : "");
    document.getElementById("submit-amount").textContent = fmt(amount + fee);
    const p = PROJECTS.find(x => x.id === +projSel.value);
    if (p) {
      const after = Math.min(100, Math.round((p.raised + amount) / p.goal * 100));
      const left = Math.max(0, p.goal - p.raised - amount);
      document.getElementById("s-impact").textContent = left === 0
        ? "Sizning hissangiz bilan yig'im maqsadiga yetadi! 🎉"
        : `Hissangiz bilan yig'im ${after}% ga yetadi. Maqsadgacha yana ${fmt(left)} qoladi.`;
    }
  }
  document.getElementById("fee").addEventListener("change", summary);
  projSel.addEventListener("change", summary);
  summary();
  go(1);
  window.scrollTo(0, 0);
}

document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initHome();
  initCatalog();
  initDetail();
  initDonate();
  animateIn();
});
