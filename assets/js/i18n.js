/**
 * ToolboxQR - Internationalization (i18n) Engine
 * Multi-language support: Spanish (ES) & English (EN)
 */

const translations = {
  es: {
    // Brand & Navigation
    "brand_name": "ToolboxQR",
    "nav_qr": "Generador QR",
    "nav_word_counter": "Contador Palabras",
    "nav_password": "Generador Contraseñas",
    "nav_converter": "Conversor Texto",
    "nav_about": "Acerca de",
    "nav_privacy": "Privacidad",
    "nav_terms": "Términos",
    "nav_contact": "Contacto",
    
    // Toast & Common
    "toast_copied": "¡Copiado al portapapeles exitosamente!",
    "toast_cleared": "Texto limpiado",
    "btn_copy": "Copiar",
    "btn_copied": "¡Copiado!",
    "btn_clear": "Limpiar",
    "btn_download_png": "Descargar PNG",
    "btn_download_svg": "Descargar SVG",
    "btn_generate": "Generar de nuevo",
    
    // QR Tool (index.html)
    "qr_badge": "Herramienta 100% Gratuita & Privada",
    "qr_hero_title": "Generador de Códigos QR Gratis",
    "qr_hero_subtitle": "Crea y descarga códigos QR personalizados al instante para enlaces web, WhatsApp, redes Wi-Fi y texto. Alta resolución en PNG y SVG.",
    "qr_tab_url": "Enlace Web",
    "qr_tab_whatsapp": "WhatsApp",
    "qr_tab_wifi": "Red Wi-Fi",
    "qr_tab_text": "Texto Plano",
    "qr_label_url": "URL del sitio web:",
    "qr_placeholder_url": "https://tusitio.com/promocion",
    "qr_label_wa_phone": "Número de teléfono (con código de país):",
    "qr_placeholder_wa_phone": "5215512345678",
    "qr_label_wa_msg": "Mensaje predeterminado (opcional):",
    "qr_placeholder_wa_msg": "Hola, solicito información sobre sus servicios...",
    "qr_label_wifi_ssid": "Nombre de la red (SSID):",
    "qr_placeholder_wifi_ssid": "MiRedWiFi_Casa",
    "qr_label_wifi_type": "Tipo de seguridad:",
    "qr_label_wifi_pass": "Contraseña de la red:",
    "qr_placeholder_wifi_pass": "ContraseñaSegura123",
    "qr_label_wifi_hidden": "Red oculta",
    "qr_label_text": "Introduce tu texto:",
    "qr_placeholder_text": "Escribe aquí cualquier nota, datos de contacto o mensaje...",
    "qr_customization_title": "Personalización del Código QR",
    "qr_label_color_dark": "Color del código (Frontal):",
    "qr_label_color_light": "Color de fondo:",
    "qr_label_size": "Tamaño de exportación:",
    "qr_label_ecc": "Nivel de corrección de error:",
    "qr_ecc_l": "Bajo (7% - Más rápido)",
    "qr_ecc_m": "Medio (15% - Recomendado)",
    "qr_ecc_q": "Alto (25% - Para logos)",
    "qr_ecc_h": "Máximo (30% - Ultra robusto)",
    "qr_preview_title": "Vista Previa en Vivo",
    
    // Word Counter (contador-palabras.html)
    "wc_badge": "Análisis de Texto en Tiempo Real",
    "wc_hero_title": "Contador de Palabras y Caracteres",
    "wc_hero_subtitle": "Cuenta al instante palabras, caracteres con y sin espacios, oraciones, párrafos, tiempo estimado de lectura y densidad de palabras clave.",
    "wc_placeholder_input": "Escribe o pega tu texto aquí para iniciar el análisis en tiempo real...",
    "wc_stat_words": "Palabras",
    "wc_stat_chars": "Caracteres",
    "wc_stat_chars_no_spaces": "Sin Espacios",
    "wc_stat_sentences": "Oraciones",
    "wc_stat_paragraphs": "Párrafos",
    "wc_reading_time": "Tiempo de lectura estimado:",
    "wc_speaking_time": "Tiempo estimado al hablar:",
    "wc_density_title": "Densidad de Palabras Clave",
    "wc_density_word": "Palabra",
    "wc_density_count": "Repeticiones",
    "wc_density_percent": "Porcentaje",
    "wc_no_data": "Escribe contenido para ver el análisis de densidad.",
    
    // Password Generator (generador-contrasenas.html)
    "pw_badge": "Seguridad Criptográfica en tu Navegador",
    "pw_hero_title": "Generador de Contraseñas Seguras",
    "pw_hero_subtitle": "Crea claves ultra seguras e imposibles de descifrar usando el motor criptográfico local de tu navegador. Sin enviar datos a servidores.",
    "pw_length_label": "Longitud de la contraseña:",
    "pw_opt_uppercase": "Incluir Mayúsculas (A-Z)",
    "pw_opt_lowercase": "Incluir Minúsculas (a-z)",
    "pw_opt_numbers": "Incluir Números (0-9)",
    "pw_opt_symbols": "Incluir Símbolos especiales (!@#$%^&*)",
    "pw_opt_exclude_similar": "Evitar caracteres ambiguos (il1Lo0O)",
    "pw_strength_title": "Nivel de seguridad:",
    "pw_strength_weak": "Débil",
    "pw_strength_fair": "Aceptable",
    "pw_strength_good": "Fuerte",
    "pw_strength_strong": "Ultra Segura",
    
    // Text Converter (conversor-texto.html)
    "tc_badge": "Edición y Formateo Instantáneo",
    "tc_hero_title": "Conversor y Limpiador de Texto",
    "tc_hero_subtitle": "Transforma rápidamente tu texto a mayúsculas, minúsculas, formato título, elimina espacios dobles, limpia saltos de línea y quita acentos.",
    "tc_placeholder_input": "Pega o escribe el texto que deseas transformar o limpiar...",
    "tc_btn_upper": "MAYÚSCULAS",
    "tc_btn_lower": "minúsculas",
    "tc_btn_title": "Tipo Título",
    "tc_btn_sentence": "Tipo Oración",
    "tc_btn_clean_spaces": "Eliminar Espacios Dobles",
    "tc_btn_clean_lines": "Limpiar Líneas Vacías",
    "tc_btn_remove_accents": "Quitar Acentos y Tildes",
    "tc_btn_trim": "Recortar Extremos",
    
    // Footer
    "footer_desc": "ToolboxQR es una suite de herramientas digitales gratuitas de alta velocidad que operan al 100% en tu navegador, garantizando máxima privacidad, rendimiento y seguridad.",
    "footer_tools_title": "Herramientas Gratuitas",
    "footer_legal_title": "Legal & Soporte",
    "footer_rights": "Todos los derechos reservados. Desarrollado para alta velocidad y privacidad.",
    
    // Ad labels
    "ad_notice": "Espacio Publicitario"
  },
  
  en: {
    // Brand & Navigation
    "brand_name": "ToolboxQR",
    "nav_qr": "QR Generator",
    "nav_word_counter": "Word Counter",
    "nav_password": "Password Generator",
    "nav_converter": "Text Converter",
    "nav_about": "About Us",
    "nav_privacy": "Privacy Policy",
    "nav_terms": "Terms of Service",
    "nav_contact": "Contact",
    
    // Toast & Common
    "toast_copied": "Copied to clipboard successfully!",
    "toast_cleared": "Text cleared",
    "btn_copy": "Copy",
    "btn_copied": "Copied!",
    "btn_clear": "Clear",
    "btn_download_png": "Download PNG",
    "btn_download_svg": "Download SVG",
    "btn_generate": "Generate New",
    
    // QR Tool (index.html)
    "qr_badge": "100% Free & Private Tool",
    "qr_hero_title": "Free QR Code Generator",
    "qr_hero_subtitle": "Instantly create and download custom QR codes for web links, WhatsApp, Wi-Fi networks, and plain text. High resolution PNG and SVG exports.",
    "qr_tab_url": "Web URL",
    "qr_tab_whatsapp": "WhatsApp",
    "qr_tab_wifi": "Wi-Fi Network",
    "qr_tab_text": "Plain Text",
    "qr_label_url": "Website URL:",
    "qr_placeholder_url": "https://yourwebsite.com/promo",
    "qr_label_wa_phone": "Phone number (with country code):",
    "qr_placeholder_wa_phone": "15551234567",
    "qr_label_wa_msg": "Pre-filled message (optional):",
    "qr_placeholder_wa_msg": "Hello, I would like more information about...",
    "qr_label_wifi_ssid": "Network Name (SSID):",
    "qr_placeholder_wifi_ssid": "Home_WiFi_Network",
    "qr_label_wifi_type": "Security Type:",
    "qr_label_wifi_pass": "Network Password:",
    "qr_placeholder_wifi_pass": "SecureWiFiPassword123",
    "qr_label_wifi_hidden": "Hidden Network",
    "qr_label_text": "Enter your plain text:",
    "qr_placeholder_text": "Type or paste any notes, contact info, or message here...",
    "qr_customization_title": "QR Code Customization",
    "qr_label_color_dark": "Code Color (Foreground):",
    "qr_label_color_light": "Background Color:",
    "qr_label_size": "Export Size:",
    "qr_label_ecc": "Error Correction Level:",
    "qr_ecc_l": "Low (7% - Fastest)",
    "qr_ecc_m": "Medium (15% - Recommended)",
    "qr_ecc_q": "Quartile (25% - For Logos)",
    "qr_ecc_h": "High (30% - Ultra Robust)",
    "qr_preview_title": "Live Preview",
    
    // Word Counter (contador-palabras.html)
    "wc_badge": "Real-Time Text Analytics",
    "wc_hero_title": "Word & Character Counter",
    "wc_hero_subtitle": "Instantly count words, characters with and without spaces, sentences, paragraphs, estimated reading time, and keyword density.",
    "wc_placeholder_input": "Type or paste your text here to analyze in real-time...",
    "wc_stat_words": "Words",
    "wc_stat_chars": "Characters",
    "wc_stat_chars_no_spaces": "No Spaces",
    "wc_stat_sentences": "Sentences",
    "wc_stat_paragraphs": "Paragraphs",
    "wc_reading_time": "Estimated reading time:",
    "wc_speaking_time": "Estimated speaking time:",
    "wc_density_title": "Keyword Density",
    "wc_density_word": "Word",
    "wc_density_count": "Count",
    "wc_density_percent": "Percentage",
    "wc_no_data": "Enter content above to see keyword density stats.",
    
    // Password Generator (generador-contrasenas.html)
    "pw_badge": "In-Browser Cryptographic Security",
    "pw_hero_title": "Strong Password Generator",
    "pw_hero_subtitle": "Generate ultra-secure, uncrackable passwords using your browser's native cryptographic engine. Zero data sent to servers.",
    "pw_length_label": "Password Length:",
    "pw_opt_uppercase": "Include Uppercase (A-Z)",
    "pw_opt_lowercase": "Include Lowercase (a-z)",
    "pw_opt_numbers": "Include Numbers (0-9)",
    "pw_opt_symbols": "Include Symbols (!@#$%^&*)",
    "pw_opt_exclude_similar": "Avoid ambiguous characters (il1Lo0O)",
    "pw_strength_title": "Security Strength:",
    "pw_strength_weak": "Weak",
    "pw_strength_fair": "Fair",
    "pw_strength_good": "Strong",
    "pw_strength_strong": "Ultra Secure",
    
    // Text Converter (conversor-texto.html)
    "tc_badge": "Instant Formatting & Cleanup",
    "tc_hero_title": "Case Converter & Text Cleaner",
    "tc_hero_subtitle": "Quickly convert text to UPPERCASE, lowercase, Title Case, clean double spaces, remove blank line breaks, and strip accents.",
    "tc_placeholder_input": "Paste or type the text you want to transform or clean up...",
    "tc_btn_upper": "UPPERCASE",
    "tc_btn_lower": "lowercase",
    "tc_btn_title": "Title Case",
    "tc_btn_sentence": "Sentence case",
    "tc_btn_clean_spaces": "Remove Double Spaces",
    "tc_btn_clean_lines": "Remove Blank Lines",
    "tc_btn_remove_accents": "Remove Accents / Tildes",
    "tc_btn_trim": "Trim Whitespace",
    
    // Footer
    "footer_desc": "ToolboxQR is a suite of free, lightning-fast digital tools operating 100% inside your browser, ensuring absolute privacy, speed, and security.",
    "footer_tools_title": "Free Tools",
    "footer_legal_title": "Legal & Support",
    "footer_rights": "All rights reserved. Designed for speed, privacy and SEO excellence.",
    
    // Ad labels
    "ad_notice": "Advertisement"
  }
};

let currentLang = 'es';

function setLanguage(lang) {
  if (!translations[lang]) lang = 'es';
  currentLang = lang;
  localStorage.setItem('toolboxqr_lang', lang);
  document.documentElement.lang = lang;

  // Update text elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  // Update placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[lang][key]) {
      el.setAttribute('placeholder', translations[lang][key]);
    }
  });

  // Update active state on language switcher buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    if (btn.getAttribute('data-lang') === lang) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Dispatch custom event for tool-specific translations if needed
  window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
}

function initLanguage() {
  const savedLang = localStorage.getItem('toolboxqr_lang');
  const browserLang = (navigator.language || navigator.userLanguage || 'es').startsWith('es') ? 'es' : 'en';
  const initialLang = savedLang || browserLang;

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const lang = btn.getAttribute('data-lang');
      setLanguage(lang);
    });
  });

  setLanguage(initialLang);
}

document.addEventListener('DOMContentLoaded', initLanguage);
