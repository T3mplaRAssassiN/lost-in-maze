export const GAME_MARKUP = "<main class=\"app\">\n  <header>\n    <div>\n      <h1>هزارتو</h1>\n      <p class=\"sub\" id=\"subtitle\">چهار سرزمین، ۲۴ مرحله، از آسان تا کابوس</p>\n    </div>\n    <div class=\"hdr-actions\">\n      <button id=\"sfxBtn\" type=\"button\" aria-pressed=\"true\">صدا</button>\n      <button id=\"musicBtn\" type=\"button\" aria-pressed=\"true\">موسیقی</button>\n      <button id=\"menuBtn\" class=\"hidden\" type=\"button\">مراحل</button>\n    </div>\n  </header>\n\n  <section id=\"menu\" aria-label=\"انتخاب مرحله\" style=\"display:flex;flex-direction:column;gap:12px\">\n    <div class=\"chooser\">\n      <canvas id=\"avatar\" width=\"88\" height=\"88\" aria-hidden=\"true\"></canvas>\n      <span>شخصیت تو:</span>\n      <div class=\"opts\" role=\"radiogroup\" aria-label=\"انتخاب شخصیت\">\n        <button type=\"button\" role=\"radio\" data-hero=\"boy\">پسر</button>\n        <button type=\"button\" role=\"radio\" data-hero=\"girl\">دختر</button>\n      </div>\n    </div>\n    <div id=\"worlds\"></div>\n  </section>\n\n  <section id=\"game\" class=\"hidden\" aria-label=\"صفحه بازی\" style=\"display:flex;flex-direction:column;gap:10px\">\n    <div class=\"bar\">\n      <div class=\"stats\">\n        <div class=\"stat\"><small>مرحله</small><b id=\"sLevel\">۱</b></div>\n        <div class=\"stat\"><small>زمان</small><b id=\"sTime\">۰:۰۰</b></div>\n        <div class=\"stat\"><small>سکه</small><b id=\"sCoins\">۰/۰</b></div>\n        <div class=\"stat hearts\"><small>جان</small><b id=\"sLives\"></b></div>\n        <div class=\"stat\"><small>کلید</small><b class=\"keys-held\" id=\"sKeys\"></b></div>\n      </div>\n      <div class=\"actions\">\n        <button id=\"hintBtn\" type=\"button\" title=\"مسیر هدف بعدی را برای چند لحظه نشان می‌دهد\">راهنما</button>\n        <button id=\"restartBtn\" type=\"button\">از نو</button>\n      </div>\n    </div>\n    <p class=\"tip\" id=\"tip\" aria-live=\"polite\"></p>\n\n    <div class=\"board\" id=\"board\">\n      <canvas id=\"cv\" role=\"img\" aria-label=\"نقشه هزارتو\"></canvas>\n      <div class=\"overlay hidden\" id=\"overlay\">\n        <div class=\"card\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"ovTitle\">\n          <h2 id=\"ovTitle\"></h2>\n          <div class=\"big-stars\" id=\"ovStars\"></div>\n          <ul class=\"checks\" id=\"ovChecks\"></ul>\n          <p id=\"ovInfo\"></p>\n          <div class=\"row\">\n            <button id=\"ovSecondary\" type=\"button\"></button>\n            <button id=\"ovPrimary\" class=\"primary\" type=\"button\"></button>\n          </div>\n        </div>\n      </div>\n    </div>\n\n    <div class=\"pad\" aria-label=\"کنترل جهت\">\n      <button class=\"up\" data-dir=\"up\" type=\"button\" aria-label=\"بالا\">&#8593;</button>\n      <button class=\"left\" data-dir=\"left\" type=\"button\" aria-label=\"چپ\">&#8592;</button>\n      <button class=\"down\" data-dir=\"down\" type=\"button\" aria-label=\"پایین\">&#8595;</button>\n      <button class=\"right\" data-dir=\"right\" type=\"button\" aria-label=\"راست\">&#8594;</button>\n    </div>\n    <p class=\"hint-text\">کلیدهای جهت‌نما یا W A S D، دکمه‌ها، یا کشیدن انگشت روی صفحه · R برای شروع دوباره</p>\n  </section>\n  <div class="feedback-modal hidden" id="feedbackModal" role="dialog" aria-modal="true" aria-labelledby="feedbackTitle">
    <form class="feedback-card" id="feedbackForm">
      <h2 id="feedbackTitle">بازخورد نسخه آزمایشی</h2>
      <p>گزارش در دستگاهت آماده می‌شود؛ بعد می‌توانی آن را برای سازنده بفرستی.</p>
      <label for="feedbackType">نوع بازخورد</label>
      <select id="feedbackType">
        <option value="bug">گزارش باگ / مشکل</option>
        <option value="idea">پیشنهاد</option>
        <option value="gameplay">نظر درباره سختی یا روند بازی</option>
        <option value="other">سایر</option>
      </select>
      <label for="feedbackText">توضیحات (اجباری)</label>
      <textarea id="feedbackText" rows="5" maxlength="2000" placeholder="چه اتفاقی افتاد؟ اگر می‌توانی بگو چطور دوباره ایجادش کنیم…" required></textarea>
      <p class="feedback-context" id="feedbackContext"></p>
      <div class="feedback-actions">
        <button type="button" id="feedbackClose">بستن</button>
        <button type="submit" class="primary">ساخت گزارش و کپی</button>
      </div>
      <button type="button" id="feedbackDownload" class="feedback-download hidden">دانلود گزارش متنی</button>
      <p class="feedback-status" id="feedbackStatus" aria-live="polite"></p>
    </form>
  </div>
</main>"
