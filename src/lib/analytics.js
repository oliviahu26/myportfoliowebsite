// Google Tag Manager / Google Analytics 4. Loads only in production builds and only when an ID
// is set in .env.production, so local `npm run dev` visits are never counted.
//   GTM-XXXXXXX  -> loads the Tag Manager container (GA4 is configured inside Tag Manager)
//   G-XXXXXXXXXX -> loads GA4 directly via gtag.js
// Route changes (/, /resume, /playground) are counted by GA4's enhanced measurement
// ("Page changes based on browser history events", on by default).
export function initAnalytics() {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID
  if (!import.meta.env.PROD || !id) return

  window.dataLayer = window.dataLayer || []
  const script = document.createElement('script')
  script.async = true

  if (id.startsWith('GTM-')) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`
  } else {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments)
    }
    window.gtag('js', new Date())
    window.gtag('config', id)
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  }

  document.head.appendChild(script)
}
