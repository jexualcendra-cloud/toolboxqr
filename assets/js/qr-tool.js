/**
 * ToolboxQR - Interactive QR Code Generator Tool
 */

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('qr-canvas');
  if (!canvas) return;

  // Tabs
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');
  let currentTab = 'url';

  // Inputs
  const inputUrl = document.getElementById('qr-input-url');
  const inputWaPhone = document.getElementById('qr-input-wa-phone');
  const inputWaMsg = document.getElementById('qr-input-wa-msg');
  const inputWifiSsid = document.getElementById('qr-input-wifi-ssid');
  const inputWifiType = document.getElementById('qr-input-wifi-type');
  const inputWifiPass = document.getElementById('qr-input-wifi-pass');
  const inputWifiHidden = document.getElementById('qr-input-wifi-hidden');
  const inputText = document.getElementById('qr-input-text');

  // Customization
  const colorDarkInput = document.getElementById('qr-color-dark');
  const colorLightInput = document.getElementById('qr-color-light');
  const sizeSelect = document.getElementById('qr-size');
  const eccSelect = document.getElementById('qr-ecc');

  // Actions
  const btnDownloadPng = document.getElementById('btn-download-png');
  const btnDownloadSvg = document.getElementById('btn-download-svg');

  let currentQrInstance = null;

  // Tab switching
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      currentTab = targetTab;

      tabButtons.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPane = document.getElementById(`tab-${targetTab}`);
      if (targetPane) targetPane.classList.add('active');

      updateQRCode();
    });
  });

  // Build the text payload according to active tab
  function getPayload() {
    switch (currentTab) {
      case 'url': {
        let url = inputUrl.value.trim();
        if (!url) return 'https://toolboxqr-1v8.pages.dev';
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
          url = 'https://' + url;
        }
        return url;
      }
      case 'whatsapp': {
        const phone = (inputWaPhone.value || '').replace(/[^0-9]/g, '');
        const msg = encodeURIComponent(inputWaMsg.value || '');
        if (!phone) return 'https://wa.me/';
        return `https://wa.me/${phone}${msg ? '?text=' + msg : ''}`;
      }
      case 'wifi': {
        const ssid = (inputWifiSsid.value || 'MyWiFi').replace(/[\\;:,"']/g, '');
        const type = inputWifiType.value || 'WPA';
        const pass = (inputWifiPass.value || '').replace(/[\\;:,"']/g, '');
        const isHidden = inputWifiHidden.checked ? 'true' : 'false';
        return `WIFI:S:${ssid};T:${type};P:${pass};H:${isHidden};;`;
      }
      case 'text': {
        return inputText.value.trim() || 'ToolboxQR Free Tools';
      }
      default:
        return 'https://toolboxqr-1v8.pages.dev';
    }
  }

  // Generate and render the QR code
  function updateQRCode() {
    const payload = getPayload();
    const colorDark = colorDarkInput.value || '#000000';
    const colorLight = colorLightInput.value || '#ffffff';
    const ecc = eccSelect ? eccSelect.value : 'M';
    const previewSize = 280;

    try {
      currentQrInstance = new QRCode({
        text: payload,
        typeNumber: 0,
        correctLevel: ecc,
        colorDark: colorDark,
        colorLight: colorLight,
        margin: 3
      });

      currentQrInstance.renderToCanvas(canvas, previewSize);
    } catch (err) {
      console.warn('Error generating QR code:', err);
    }
  }

  // Download PNG
  if (btnDownloadPng) {
    btnDownloadPng.addEventListener('click', () => {
      if (!currentQrInstance) return;

      // Trigger Adsterra Direct Link (only once per session)
      if (typeof triggerAdsterraDirectLink === 'function') {
        triggerAdsterraDirectLink();
      }

      const targetSize = parseInt(sizeSelect.value, 10) || 512;
      const exportCanvas = document.createElement('canvas');
      currentQrInstance.renderToCanvas(exportCanvas, targetSize);

      const link = document.createElement('a');
      link.download = `toolboxqr-${currentTab}-${Date.now()}.png`;
      link.href = exportCanvas.toDataURL('image/png');
      link.click();
      showToast(currentLang === 'es' ? 'Descargando código QR en PNG...' : 'Downloading QR code in PNG...');
    });
  }

  // Download SVG
  if (btnDownloadSvg) {
    btnDownloadSvg.addEventListener('click', () => {
      if (!currentQrInstance) return;

      // Trigger Adsterra Direct Link (only once per session)
      if (typeof triggerAdsterraDirectLink === 'function') {
        triggerAdsterraDirectLink();
      }

      const targetSize = parseInt(sizeSelect.value, 10) || 512;
      const svgString = currentQrInstance.toSVG(targetSize);
      const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.download = `toolboxqr-${currentTab}-${Date.now()}.svg`;
      link.href = url;
      link.click();
      URL.revokeObjectURL(url);
      showToast(currentLang === 'es' ? 'Descargando código QR en SVG...' : 'Downloading QR code in SVG...');
    });
  }

  // Live event listeners
  const liveInputs = [
    inputUrl, inputWaPhone, inputWaMsg, inputWifiSsid,
    inputWifiType, inputWifiPass, inputWifiHidden, inputText,
    colorDarkInput, colorLightInput, eccSelect
  ];

  liveInputs.forEach(input => {
    if (input) {
      input.addEventListener('input', updateQRCode);
      input.addEventListener('change', updateQRCode);
    }
  });

  // Initial render
  updateQRCode();
});
