# AKSHIFT

Static e-bike storefront for akshift.com. Plain HTML, CSS, and JavaScript. No build step.

## Local preview

Run `npm start` and open http://127.0.0.1:4173. Run `npm run check` for JavaScript syntax checks.

## Add products

Edit `config.js`. Replace a template's name, set its numeric price, add an image path such as `assets/product.jpg`, set `placeholder` to `false`, and add its Stripe Payment Link. Copy an entry to add more products. Product prices use the currency specified in this file and must match Stripe.

The custom plate is an explicitly labeled sandbox listing at $40 with $5 US shipping and a placeholder image. Its button opens a test Payment Link; no real money is charged and no item ships. The other templates cannot be purchased. There is no cart or backend in this folder.

## Current checkout test

Business location: Portland, Oregon. Customer area: US. Currency: USD. Price tax behavior: exclusive, meaning applicable tax is added rather than included.

The sandbox custom plate Payment Link is https://buy.stripe.com/test_aFaaEXg7H5jT7QWeRJ3sI00.

This initial test charges $40 plus $5 shipping, for $45 in test money. Automatic Tax is disabled because the sandbox Tax settings still lack a complete business address and confirmed registrations. Tax calculation has not been verified. The price is ready for tax-exclusive treatment when Tax is configured; no manual tax rate or registration was invented.

On the Stripe test page, use Stripe's documented test card `4242 4242 4242 4242`, a future expiry and any three-digit CVC. Never enter a real card for this test. Use a test US shipping address and a test email you control. Verify that the checkout shows $40, $5 shipping and Test mode before submitting. Payment webhooks need the separately hosted backend before an end-to-end fulfillment test.

Browser test completed successfully using the test card. Stripe API confirmed the session as `complete`, payment status `paid`, `livemode: false`, $40 subtotal, $5 shipping, $0 tax, and $45 total. This verifies checkout and test payment, not live tax calculation or webhook delivery.

## Stripe setup

1. Create an account at https://dashboard.stripe.com/register.
2. Complete activation directly with Stripe. You will need your country, legal name, business type, business/contact details, product information, and a bank account for payouts. Stripe can request a tax ID and identity documents depending on your country and business type. Enter sensitive details only in Stripe.
3. Provide akshift.com as your website when it is live. Publish real products, customer support details, shipping information, and return/privacy policies before taking orders.
4. Create your real products and prices in Stripe.
5. Create a Payment Link for each product. Configure shipping address collection, shipping rates, taxes where appropriate, and receipts. Optional adjustable quantity is selected on Stripe's page.
6. Test using sandbox Payment Links and Stripe test cards. Then replace them with live Payment Links after account activation.
7. Set each product's `stripePaymentLink` in `config.js`. No API keys are required for this integration.

Stripe charges payment processing fees. Standard pricing generally has no setup or monthly fee, but country, payment method, and optional features affect costs. Check https://stripe.com/pricing.

Documentation: https://docs.stripe.com/payment-links and https://docs.stripe.com/get-started/account/activate.

This site sends each purchase directly to a product's Payment Link. Payments and refunds are managed in Stripe. Stripe does not automatically manage stock, ship products, or create Shopify orders.

## API tools and webhook

The separate `../akshift-payments` folder contains Stripe SDK setup tools, sandbox Payment Link creation, invoice draft creation, and a signature-verified payment webhook with a persistent SQLite ledger. See that folder's README for private key configuration and hosting instructions. Keep it outside the GitHub Pages folder.

The Stripe CLI is connected to the AKSHIFT sandbox, and Stripe's implementation planner accepted a Payment Links and hosted Invoicing setup for US-only parts sales in USD. Tax setup remains incomplete pending business details, confirmed registrations, actual product tax categories and a sandbox calculation. No live payments have been activated.

## Optional Shopify checkout

For Shopify-managed orders, set `checkoutProvider` to `"shopify"`, set `shopifyDomain` to `your-store.myshopify.com`, and put each numeric variant ID in `shopifyVariantId`. Set up payment processing, inventory, shipping, and taxes in Shopify. The Buy now link purchases one unit; customers can adjust their order in the hosted flow where supported. Shopify generally requires a paid plan. A separate Stripe account is not automatically connected to Shopify.

## GitHub Pages

This folder includes `.github/workflows/pages.yml`. Create a GitHub repository and push this folder as its `main` branch, with `index.html` at the root. In Settings → Pages, set Source to **GitHub Actions**. Run the Deploy storefront workflow or push to `main`. The workflow checks JavaScript and publishes only the public HTML, CSS, JavaScript, assets, and domain files. It excludes agent skills, backend files, development scripts, and documentation.

Set the Pages custom domain to `akshift.com`; the included `CNAME` contains it. The repository and DNS have not been published or configured by preparing these files. The deployed site will still be a sandbox demo until the test listing and checkout link are replaced with approved live inventory.

At your domain registrar, configure apex A records for:

- 185.199.108.153
- 185.199.109.153
- 185.199.110.153
- 185.199.111.153

Remove conflicting apex records. Optionally point `www` by CNAME to `YOUR-GITHUB-USERNAME.github.io`. Enable Enforce HTTPS after DNS verification and certificate provisioning.

Verify current DNS instructions at https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site.

## Bike model

“Midnight Trail Bike” by united_official123, licensed under CC BY 4.0.

Source: https://sketchfab.com/3d-models/midnight-trail-bike-2afec4f540754ba5a8d9acab7d5aeb91

License: https://creativecommons.org/licenses/by/4.0/

Optimized with glTF Transform, 2048-pixel maximum textures, and Draco compression. Reduced from approximately 61.25 MB to 13.92 MB. Attribution remains in the footer. Model-viewer loads from Google's CDN.
