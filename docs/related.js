// Local copy only. No network request or persistent visitor identifier.
(() => {
  const translations = {
    "en": {
      "title": "More by alvinfunborn",
      "screen-buoy": "Click a button or drag a file with the keyboard.",
      "beaconhop": "Jump to a window or browser tab by typing its letters."
    },
    "zh": {
      "title": "alvinfunborn 的其他作品",
      "screen-buoy": "用键盘点击按钮、拖动文件。",
      "beaconhop": "敲下提示字母，切到目标窗口或浏览器标签页。"
    },
    "zh-TW": {
      "title": "alvinfunborn 的其他作品",
      "screen-buoy": "用鍵盤點選按鈕或拖曳檔案。",
      "beaconhop": "輸入提示字母，切換到視窗或瀏覽器分頁。"
    },
    "ja": {
      "title": "alvinfunborn のほかの作品",
      "screen-buoy": "キーボードでボタンを押したり、ファイルをドラッグしたりできます。",
      "beaconhop": "ヒントの文字を打ってウィンドウやブラウザーのタブを切り替えます。"
    },
    "ko": {
      "title": "alvinfunborn의 다른 도구",
      "screen-buoy": "키보드로 버튼을 누르거나 파일을 드래그하세요.",
      "beaconhop": "힌트 문자를 입력해 창이나 브라우저 탭으로 이동하세요."
    },
    "de": {
      "title": "Mehr von alvinfunborn",
      "screen-buoy": "Klicken Sie per Tastatur auf Schaltflächen oder ziehen Sie Dateien.",
      "beaconhop": "Wechseln Sie per Buchstabenkürzel zu einem Fenster oder Browser-Tab."
    },
    "fr": {
      "title": "Autres outils d’alvinfunborn",
      "screen-buoy": "Cliquez sur un bouton ou déplacez un fichier au clavier.",
      "beaconhop": "Tapez les lettres affichées pour passer à une fenêtre ou à un onglet."
    },
    "es": {
      "title": "Más de alvinfunborn",
      "screen-buoy": "Pulsa botones o arrastra archivos con el teclado.",
      "beaconhop": "Escribe las letras indicadas para cambiar de ventana o pestaña."
    },
    "it": {
      "title": "Altri strumenti di alvinfunborn",
      "screen-buoy": "Premi pulsanti o trascina file con la tastiera.",
      "beaconhop": "Digita le lettere indicate per passare a una finestra o scheda."
    },
    "pt": {
      "title": "Mais de alvinfunborn",
      "screen-buoy": "Clique em botões ou arraste arquivos com o teclado.",
      "beaconhop": "Digite as letras indicadas para ir a uma janela ou aba."
    },
    "ru": {
      "title": "Другие проекты alvinfunborn",
      "screen-buoy": "Нажимайте кнопки и перетаскивайте файлы с клавиатуры.",
      "beaconhop": "Введите буквы подсказки, чтобы перейти к окну или вкладке."
    },
    "tr": {
      "title": "alvinfunborn imzalı diğer araçlar",
      "screen-buoy": "Klavyeyle düğmelere tıklayın veya dosyaları sürükleyin.",
      "beaconhop": "Harfleri yazarak bir pencereye veya sekmeye geçin."
    },
    "id": {
      "title": "Karya lain dari alvinfunborn",
      "screen-buoy": "Klik tombol atau seret berkas dengan papan ketik.",
      "beaconhop": "Ketik huruf petunjuk untuk beralih ke jendela atau tab peramban."
    },
    "vi": {
      "title": "Công cụ khác của alvinfunborn",
      "screen-buoy": "Dùng bàn phím để nhấn nút hoặc kéo tệp.",
      "beaconhop": "Gõ các chữ cái gợi ý để chuyển sang cửa sổ hoặc thẻ trình duyệt."
    },
    "th": {
      "title": "ผลงานอื่นของ alvinfunborn",
      "screen-buoy": "คลิกปุ่มหรือลากไฟล์ด้วยแป้นพิมพ์",
      "beaconhop": "พิมพ์ตัวอักษรที่แสดงเพื่อสลับหน้าต่างหรือแท็บเบราว์เซอร์"
    },
    "hi": {
      "title": "alvinfunborn के अन्य टूल",
      "screen-buoy": "कीबोर्ड से बटन क्लिक करें या फ़ाइल खींचें।",
      "beaconhop": "दिखाए गए अक्षर लिखकर विंडो या ब्राउज़र टैब पर जाएँ।"
    },
    "ar": {
      "title": "أدوات أخرى من alvinfunborn",
      "screen-buoy": "انقر على زر أو اسحب ملفًا باستخدام لوحة المفاتيح.",
      "beaconhop": "اكتب الحروف الظاهرة للانتقال إلى نافذة أو علامة تبويب."
    }
  };
  function renderProjects() {
    const choices = navigator.languages?.length ? navigator.languages : [navigator.language];
    const locale = choices.map(tag => {
      const [language, ...parts] = tag.toLowerCase().split('-');
      if (language === 'zh' && (parts.includes('hant') ||
          (!parts.includes('hans') && parts.some(p => ['tw','hk','mo'].includes(p))))) return 'zh-TW';
      return language;
    }).find(code => Object.hasOwn(translations, code)) || 'en';
    const root = document.querySelector('[data-projects]');
    if (!root) return;
    root.lang = locale;
    root.dir = locale === 'ar' ? 'rtl' : 'ltr';
    root.querySelectorAll('[data-copy]').forEach(el => {
      el.textContent = translations[locale][el.dataset.copy];
    });
  }
  renderProjects();
  window.addEventListener('languagechange', renderProjects);
})();
