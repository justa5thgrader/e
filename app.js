const config = window.AKSHIFT_CONFIG;
const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
const money = value => new Intl.NumberFormat("en-US", { style: "currency", currency: config.currency }).format(value);

function checkoutURL(product) {
  if (product.placeholder || !Number.isFinite(product.price) || product.price < 0) return "";
  if (config.checkoutProvider === "shopify") {
    if (!/^[a-z0-9][a-z0-9-]*\.myshopify\.com$/i.test(config.shopifyDomain) || !/^\d+$/.test(product.shopifyVariantId)) return "";
    return `https://${config.shopifyDomain}/cart/${product.shopifyVariantId}:1?checkout`;
  }
  if (config.checkoutProvider !== "stripe") return "";
  try {
    const url = new URL(product.stripePaymentLink);
    return url.protocol === "https:" && url.hostname === "buy.stripe.com" ? url.href : "";
  } catch { return ""; }
}

document.querySelector("#product-grid").innerHTML = config.products.map(product => {
  const checkout = checkoutURL(product);
  const price = Number.isFinite(product.price) ? money(product.price) : "Price";
  return `<article class="product-card"><div class="product-image">${product.image ? `<img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy">` : "<span>Product image</span>"}</div><h3>${escapeHTML(product.name)}</h3><p>${escapeHTML(price)}</p>${product.testMode ? '<p class="test-note">Sandbox test · $5 shipping · Tax calculation not enabled</p>' : ""}${checkout ? `<a class="buy-button" href="${escapeHTML(checkout)}">${product.testMode ? "Test checkout" : "Buy now"}</a>` : '<button class="buy-button" type="button" disabled>Not available</button>'}</article>`;
}).join("");

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector("#theme-toggle").textContent = theme === "light" ? "Dark mode" : "Light mode";
  document.querySelector('meta[name="theme-color"]').content = theme === "light" ? "#ffffff" : "#111111";
  try { localStorage.setItem("akshift-theme", theme); } catch {}
}

let theme = "dark";
try { theme = localStorage.getItem("akshift-theme") === "light" ? "light" : "dark"; } catch {}
setTheme(theme);
document.querySelector("#theme-toggle").addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light"));

const bike = document.querySelector("#bike");
bike.addEventListener("load", () => {
  document.querySelector("#model-loading").hidden = true;
  document.querySelector("#model-error").hidden = true;
});
bike.addEventListener("error", () => {
  document.querySelector("#model-loading").hidden = true;
  document.querySelector("#model-error").hidden = false;
});
document.querySelector("#retry-model").addEventListener("click", () => {
  document.querySelector("#model-error").hidden = true;
  document.querySelector("#model-loading").hidden = false;
  bike.src = `assets/bike-optimized.glb?retry=${Date.now()}`;
});
document.querySelector("#year").textContent = new Date().getFullYear();
