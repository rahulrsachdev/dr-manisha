import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

const copyLegacyScripts = () => {
  let outDir = 'dist';

  return {
    name: 'copy-legacy-scripts',
    configResolved(config: { build: { outDir: string } }) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      fs.copyFileSync(
        path.resolve(__dirname, 'webgl.js'),
        path.resolve(__dirname, outDir, 'webgl.js'),
      );
    },
  };
};

const skinTreatmentNavLinks = `
            <a href="/pigmentation-treatment"><i data-lucide="sparkles" class="service-nav-icon" aria-hidden="true"></i> Pigmentation Treatment</a>
            <a href="services.html#acne-scar-care"><i data-lucide="scan-face" class="service-nav-icon" aria-hidden="true"></i> Acne &amp; Scar Care</a>
            <a href="services.html#laser-hair-reduction"><img src="public/Assets/laser-hair-reduction.png" alt="" class="service-nav-icon laser-hair-reduction-nav-icon" /> Laser Hair Reduction</a>
            <a href="services.html#glutathione-iv-drip"><i data-lucide="droplet" class="service-nav-icon" aria-hidden="true"></i> Glutathione IV Drip</a>
            <a href="services.html#chemical-peels"><i data-lucide="flask-conical" class="service-nav-icon" aria-hidden="true"></i> Chemical Peels</a>
            <a href="services.html#bridal-skin-packages"><i data-lucide="sparkles" class="service-nav-icon" aria-hidden="true"></i> Bridal Skin Packages</a>`;

const addSiteWideBookingCta = () => ({
  name: 'site-wide-booking-cta',
  transformIndexHtml: {
    order: 'pre' as const,
    handler(html: string) {
      const nav = html.match(/<nav\b[\s\S]*?<\/nav>/i);
      if (!nav) return html;

      const updatedNav = nav[0].replace(
        /(<a\b(?=[^>]*\bhref=["']contact\.html["'])(?=[^>]*\bclass=["'][^"']*\bdesktop-link\b[^"']*["'])[^>]*>)[\s\S]*?<\/a\s*>/i,
        '$1Contact</a>',
      );

      if (updatedNav === nav[0]) {
        throw new Error('Could not find the Contact link in the site navigation.');
      }

      const navWithSkinTreatments = updatedNav.replace(
        /(<div class="dropdown-content">)([\s\S]*?)(<\/div>)/i,
        (_match, openingTag, links, closingTag) =>
          `${openingTag}<div class="dropdown-section-heading" role="heading" aria-level="3">Dental Services</div>${links}<div class="dropdown-section-heading" role="heading" aria-level="3">Skin &amp; Wellness Services</div>${skinTreatmentNavLinks}\n          ${closingTag}`,
      );

      if (navWithSkinTreatments === updatedNav) {
        throw new Error('Could not add skin treatments to the Services dropdown.');
      }

      if (!/<\/body>/i.test(html)) {
        throw new Error('Could not add the WhatsApp booking CTA: missing body element.');
      }

      const footer = html.match(
        /<footer\b[^>]*class=["'][^"']*\bsite-footer\b[^"']*["'][^>]*>[\s\S]*?<\/footer>/i,
      );
      let htmlWithLinkedAddress = html.replace(nav[0], navWithSkinTreatments);

      if (footer) {
        const footerWithMapLink = footer[0].replace(
          /(<p\b[^>]*>)((?:(?!<\/p>)[\s\S])*?FF\/14,\s*Maurya Times Square,(?:(?!<\/p>)[\s\S])*?)<\/p>/i,
          (_match, openingTag, address) =>
            `${openingTag}<a class="footer-address-link" href="https://www.google.com/maps/search/?api=1&amp;query=FF%2F14%2C%20Maurya%20Times%20Square%2C%20Science%20City%20Rd%2C%20opp.%20R%20K%20Royal%2C%20above%20Kalupur%20Commercial%20Bank%2C%20Sola%2C%20Ahmedabad%2C%20Gujarat%20380060" target="_blank" rel="noopener noreferrer" aria-label="Open clinic address in Google Maps">${address.trim()}</a></p>`,
        );

        if (footerWithMapLink === footer[0]) {
          throw new Error('Could not add a Google Maps link to the clinic footer address.');
        }

        htmlWithLinkedAddress = htmlWithLinkedAddress.replace(
          footer[0],
          footerWithMapLink,
        );
      }

      const bookingCta = `  <a
    class="whatsapp-booking-cta"
    href="https://wa.me/918208480710?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment."
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Book your appointment on WhatsApp"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M19.05 4.91A9.82 9.82 0 0 0 12.03 2C6.62 2 2.2 6.4 2.2 11.82c0 1.74.45 3.43 1.31 4.93L2 22l5.4-1.49a9.86 9.86 0 0 0 4.63 1.18h.01c5.41 0 9.83-4.4 9.83-9.82a9.74 9.74 0 0 0-2.82-6.96Zm-7.02 15.12h-.01a8.17 8.17 0 0 1-4.16-1.14l-.3-.18-3.2.88.86-3.12-.2-.32a8.15 8.15 0 0 1-1.26-4.33c0-4.5 3.68-8.16 8.22-8.16 2.2 0 4.27.85 5.82 2.4a8.1 8.1 0 0 1 2.4 5.77c0 4.5-3.68 8.17-8.17 8.17Zm4.48-6.12c-.25-.13-1.47-.72-1.7-.8-.23-.08-.39-.13-.56.12-.16.24-.64.8-.78.97-.14.16-.29.18-.53.06-.25-.13-1.04-.38-1.98-1.22-.73-.64-1.22-1.43-1.37-1.67-.14-.24-.02-.37.11-.49.12-.12.25-.3.37-.45.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.07-.13-.56-1.35-.77-1.85-.2-.48-.41-.41-.56-.41h-.48c-.17 0-.43.06-.66.31-.23.24-.86.84-.86 2.04 0 1.2.88 2.36 1 2.52.12.16 1.72 2.63 4.16 3.69.58.25 1.03.4 1.38.51.58.18 1.1.15 1.52.09.46-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
    <span>Book your appointment</span>
  </a>
</body>`;

return htmlWithLinkedAddress.replace(/<\/body>/i, bookingCta);
    },
  },
});

const optimizePageLoading = () => ({
  name: 'optimize-page-loading',
  transformIndexHtml: {
    order: 'post' as const,
    handler(html: string) {
      const preconnectHints = `
    <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossorigin>
    <link rel="preconnect" href="https://unpkg.com" crossorigin>`;

      return html
        .replace(
          /<script\b(?=[^>]*\bsrc=["'][^"']*\/three(?:\.min)?\.js["'])[^>]*>\s*<\/script>/gi,
          '',
        )
        .replace(
          /<script\b[^>]*\bsrc=["'][^"']+["'][^>]*>/gi,
          (tag) =>
            /\b(?:async|defer)\b/i.test(tag) ||
            /\btype=["']module["']/i.test(tag)
              ? tag
              : tag.replace(/<script\b/i, '<script defer'),
        )
        .replace(/<img\b[^>]*>/gi, (tag) => {
          const isLogo = /\bclass=["'][^"']*\blogo\b[^"']*["']/i.test(tag);
          const isContactImage =
            /\bclass=["'][^"']*\bcontact-clinic-image\b[^"']*["']/i.test(tag);
          const isPriorityImage =
            /\bclass=["'][^"']*\b(?:contact-clinic-image|service-page-icon)\b[^"']*["']/i.test(
              tag,
            );
          let optimizedTag = tag;

          if (!/\bloading\s*=/i.test(optimizedTag)) {
            optimizedTag = optimizedTag.replace(
              /<img\b/i,
              `<img loading="${isPriorityImage ? 'eager' : 'lazy'}"`,
            );
          }
          if (!/\bdecoding\s*=/i.test(optimizedTag)) {
            optimizedTag = optimizedTag.replace(
              /<img\b/i,
              '<img decoding="async"',
            );
          }
          if (isContactImage && !/\bfetchpriority\s*=/i.test(optimizedTag)) {
            optimizedTag = optimizedTag.replace(
              /<img\b/i,
              '<img fetchpriority="high"',
            );
          }
          if (isLogo) {
            optimizedTag = optimizedTag.replace(
              /\sloading="lazy"/i,
              ' loading="eager"',
            );
          }

          return optimizedTag;
        })
        .replace(/<\/head>/i, `${preconnectHints}\n  </head>`);
    },
  },
});

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  const htmlEntries = Object.fromEntries(
    fs
      .readdirSync(__dirname)
      .filter((file) => file.endsWith('.html'))
      .map((file) => [file.replace(/\.html$/, ''), path.resolve(__dirname, file)]),
  );

  return {
    plugins: [
      react(),
      tailwindcss(),
      addSiteWideBookingCta(),
      optimizePageLoading(),
      copyLegacyScripts(),
    ],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    build: {
      rollupOptions: {
        input: htmlEntries,
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
