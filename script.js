    (() => {
      const STORAGE_KEY = 'classic_multitab_notepad_v1';
      const FONT_SIZE_KEY = `${STORAGE_KEY}_font_size`;
      const LAST_SAVED_KEY = `${STORAGE_KEY}_last_saved`;
      const AUTOSAVE_DELAY_MS = 10000;
      const DEFAULT_EDITOR_FONT_SIZE = 15;
      const MIN_EDITOR_FONT_SIZE = 10;
      const MAX_EDITOR_FONT_SIZE = 32;

      // Ссылки на DOM-элементы
      const htmlEl = document.documentElement;
      const sidebar = document.getElementById('sidebar');
      const mobileBackdrop = document.getElementById('mobileBackdrop');
      const openSidebarBtn = document.getElementById('openSidebarBtn');
      const closeSidebarBtn = document.getElementById('closeSidebarBtn');
      const tabFilterInput = document.getElementById('tabFilterInput');
      const clearSearchBtn = document.getElementById('clearSearchBtn');
      const sidebarTabsList = document.getElementById('sidebarTabsList');
      const topbarAddTabBtn = document.getElementById('topbarAddTabBtn');
      const activeTabTitleInput = document.getElementById('activeTabTitleInput');
      const closeActiveTabBtn = document.getElementById('closeActiveTabBtn');
      const manualSaveBtn = document.getElementById('manualSaveBtn');
      const insertAnchorBtn = document.getElementById('insertAnchorBtn');
      const themeToggleBtn = document.getElementById('themeToggleBtn');
      const themeIcon = document.getElementById('themeIcon');
      const settingsToggleBtn = document.getElementById('settingsToggleBtn');
      const settingsPanel = document.getElementById('settingsPanel');
      const settingsThemeBtn = document.getElementById('settingsThemeBtn');
      const fontSizeDecreaseBtn = document.getElementById('fontSizeDecreaseBtn');
      const fontSizeIncreaseBtn = document.getElementById('fontSizeIncreaseBtn');
      const fontSizeValue = document.getElementById('fontSizeValue');
      const lastSavedInfo = document.getElementById('lastSavedInfo');

      const editorWrapper = document.getElementById('editorWrapper');
      const editorStage = document.getElementById('editorStage');
      const currentLineHighlight = document.getElementById('currentLineHighlight');
      const editorBackdrop = document.getElementById('editorBackdrop');
      const editorTextarea = document.getElementById('editorTextarea');

      const statusDot = document.getElementById('statusDot');
      const statusText = document.getElementById('statusText');
      const cursorStats = document.getElementById('cursorStats');

      const exportJsonBtn = document.getElementById('exportJsonBtn');
      const importJsonBtn = document.getElementById('importJsonBtn');
      const exportTxtBtn = document.getElementById('exportTxtBtn');
      const importTxtBtn = document.getElementById('importTxtBtn');
      const jsonFileInput = document.getElementById('jsonFileInput');
      const txtFileInput = document.getElementById('txtFileInput');

      const linkActionBar = document.getElementById('linkActionBar');
      const linkActionLabel = document.getElementById('linkActionLabel');
      const linkActionGoBtn = document.getElementById('linkActionGoBtn');
      const mentionPopup = document.getElementById('mentionPopup');
      const toastContainer = document.getElementById('toastContainer');

      // Состояние приложения
      let state = {
        theme: 'light',
        activeTabId: null,
        tabs: []
      };

      let hasUnsavedChanges = false;
      let lastChangedTabId = null;
      let settingsOpen = false;
      let editorFontSize = DEFAULT_EDITOR_FONT_SIZE;
      let autosaveTimer = null;
      let mentionState = {
        active: false,
        startIndex: -1,
        query: '',
        selectedIndex: 0,
        filteredTabs: []
      };
      let currentTokenAction = null;

      function generateId() {
        return 'tab_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
      }

      // Неблокирующее уведомление в правом нижнем углу
      function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        toastContainer.appendChild(toast);
        setTimeout(() => {
          toast.style.opacity = '0';
          toast.style.transition = 'opacity 0.2s';
          setTimeout(() => toast.remove(), 220);
        }, 3000);
      }

      function loadEditorFontSize() {
        try {
          const storedSize = Number(localStorage.getItem(FONT_SIZE_KEY));
          if (Number.isFinite(storedSize) && storedSize >= MIN_EDITOR_FONT_SIZE && storedSize <= MAX_EDITOR_FONT_SIZE) {
            return storedSize;
          }
        } catch (err) {
          console.error('Ошибка чтения размера текста:', err);
        }
        return DEFAULT_EDITOR_FONT_SIZE;
      }

      function applyEditorFontSize() {
        document.documentElement.style.setProperty('--editor-font-size', `${editorFontSize}px`);
        fontSizeValue.textContent = `${editorFontSize} px`;
        fontSizeDecreaseBtn.disabled = editorFontSize <= MIN_EDITOR_FONT_SIZE;
        fontSizeIncreaseBtn.disabled = editorFontSize >= MAX_EDITOR_FONT_SIZE;
      }

      function renderLastSavedInfo() {
        try {
          const saved = JSON.parse(localStorage.getItem(LAST_SAVED_KEY) || 'null');
          if (!saved || typeof saved.title !== 'string' || typeof saved.savedAt !== 'string') {
            lastSavedInfo.textContent = 'Последнее сохранение: нет данных';
            lastSavedInfo.title = 'Последнее сохранение блокнота';
            return;
          }

          const savedDate = new Date(saved.savedAt);
          if (Number.isNaN(savedDate.getTime())) {
            throw new Error('Некорректная дата последнего сохранения');
          }
          const details = `${saved.title} | ${savedDate.toLocaleString('ru-RU')}`;
          lastSavedInfo.textContent = `Последнее сохранение: ${details}`;
          lastSavedInfo.title = details;
        } catch (err) {
          console.error('Ошибка чтения даты сохранения:', err);
          lastSavedInfo.textContent = 'Последнее сохранение: нет данных';
          lastSavedInfo.title = 'Последнее сохранение блокнота';
        }
      }

      // Загрузка состояния из localStorage с защитой от ошибок
      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && Array.isArray(parsed.tabs) && parsed.tabs.length > 0) {
              state.theme = parsed.theme === 'dark' ? 'dark' : 'light';
              state.tabs = parsed.tabs.map(t => ({
                id: t.id || generateId(),
                title: typeof t.title === 'string' && t.title.trim() ? t.title : 'Вкладка',
                content: typeof t.content === 'string' ? t.content : '',
                anchors: (t.anchors && typeof t.anchors === 'object') ? t.anchors : {}
              }));
              state.activeTabId = state.tabs.some(t => t.id === parsed.activeTabId)
                ? parsed.activeTabId
                : state.tabs[0].id;
              return;
            }
          }
        } catch (err) {
          console.error('Ошибка чтения localStorage:', err);
        }

        const firstId = generateId();
        state = {
          theme: 'light',
          activeTabId: firstId,
          tabs: [
            {
              id: firstId,
              title: 'Вкладка',
              content: '',
              anchors: {}
            }
          ]
        };
        persistToStorage(true);
      }

      function getActiveTab() {
        return state.tabs.find(t => t.id === state.activeTabId) || state.tabs[0];
      }

      // Сохранение в localStorage (по кнопке, по Ctrl+S или по 10-секундному таймеру)
      function persistToStorage(silent = false, reason = 'Сохранено') {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          const savedTab = state.tabs.find(tab => tab.id === lastChangedTabId) || getActiveTab();
          localStorage.setItem(LAST_SAVED_KEY, JSON.stringify({
            title: savedTab ? savedTab.title : 'Блокнот',
            savedAt: new Date().toISOString()
          }));
          renderLastSavedInfo();
          hasUnsavedChanges = false;
          lastChangedTabId = null;
          if (autosaveTimer) {
            clearTimeout(autosaveTimer);
            autosaveTimer = null;
          }
          manualSaveBtn.classList.remove('visible');
          statusDot.classList.remove('dirty');
          const timeStr = new Date().toLocaleTimeString('ru-RU', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
          });
          statusText.textContent = `${reason} в ${timeStr}`;
          renderSidebarTabs();
          if (!silent) {
            showToast(`${reason} (${timeStr})`, 'success');
          }
        } catch (err) {
          showToast('Не удалось сохранить данные в localStorage', 'error');
        }
      }

      // Пометка изменений и запуск 10-секундного таймера автосохранения
      function markDirty() {
        hasUnsavedChanges = true;
        lastChangedTabId = state.activeTabId;
        manualSaveBtn.classList.add('visible');
        statusDot.classList.add('dirty');
        statusText.textContent = 'Есть несохранённые изменения (автосохранение через 10 сек)...';

        if (autosaveTimer) {
          clearTimeout(autosaveTimer);
        }
        autosaveTimer = setTimeout(() => {
          if (hasUnsavedChanges) {
            persistToStorage(false, 'Автосохранение выполнено');
          }
        }, AUTOSAVE_DELAY_MS);
      }

      function applyTheme(theme) {
        state.theme = theme === 'dark' ? 'dark' : 'light';
        htmlEl.setAttribute('data-theme', state.theme);
        themeIcon.className = state.theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
      }

      function escapeHtml(str) {
        return str
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;');
      }

      function escapeRegExp(str) {
        return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      }

      // Сбор известных якорей @Имя вкладки с привязкой к targetId
      function getAnchorLookup(tab) {
        const list = [];
        const usedNames = new Set();

        if (tab && tab.anchors) {
          Object.entries(tab.anchors).forEach(([targetId, savedName]) => {
            const targetTab = state.tabs.find(t => t.id === targetId);
            const actualName = targetTab ? targetTab.title : savedName;
            if (actualName) {
              list.push({
                name: actualName,
                targetId,
                exists: Boolean(targetTab)
              });
              usedNames.add(actualName.toLowerCase());
            }
          });
        }

        state.tabs.forEach(t => {
          if (t.title && !usedNames.has(t.title.toLowerCase())) {
            list.push({
              name: t.title,
              targetId: t.id,
              exists: true
            });
            usedNames.add(t.title.toLowerCase());
          }
        });

        list.sort((a, b) => b.name.length - a.name.length);
        return list;
      }

      // Рендер подсветки ссылок на сайты и @вкладок
      function renderHighlightedContent() {
        const tab = getActiveTab();
        const text = editorTextarea.value;
        const anchors = getAnchorLookup(tab);

        const urlPattern = 'https?:\\/\\/[^\\s<>"\'()]+|www\\.[^\\s<>"\'()]+';
        let combinedPattern = `(${urlPattern})`;

        if (anchors.length > 0) {
          const anchorNamesPattern = anchors.map(a => escapeRegExp(a.name)).join('|');
          combinedPattern += `|((?:^|[\\s(\\[{"'«]))@(?:${anchorNamesPattern})(?=$|[\\s.,!?:;)\\]}"'»])`;
        }

        const regex = new RegExp(combinedPattern, 'gi');
        let resultHtml = '';
        let lastIndex = 0;
        let match;

        while ((match = regex.exec(text)) !== null) {
          if (match.index > lastIndex) {
            resultHtml += escapeHtml(text.slice(lastIndex, match.index));
          }

          const fullMatch = match[0];
          if (match[1]) {
            resultHtml += `<span class="hl-url">${escapeHtml(fullMatch)}</span>`;
          } else if (match[2]) {
            const leadingChar = fullMatch.startsWith('@') ? '' : fullMatch[0];
            const anchorPart = leadingChar ? fullMatch.slice(1) : fullMatch;
            const rawName = anchorPart.slice(1);
            const found = anchors.find(a => a.name.toLowerCase() === rawName.toLowerCase());
            const brokenClass = found && !found.exists ? ' broken' : '';
            resultHtml += `${escapeHtml(leadingChar)}<span class="hl-anchor${brokenClass}">${escapeHtml(anchorPart)}</span>`;
          }

          lastIndex = regex.lastIndex;
        }

        if (lastIndex < text.length) {
          resultHtml += escapeHtml(text.slice(lastIndex));
        }

        if (text.endsWith('\n')) {
          resultHtml += ' ';
        }

        editorBackdrop.innerHTML = resultHtml;
        syncEditorHeight();
      }

      function syncEditorHeight() {
        editorTextarea.style.height = 'auto';
        const h = Math.max(editorWrapper.clientHeight, editorBackdrop.scrollHeight, editorTextarea.scrollHeight);
        editorStage.style.height = h + 'px';
        editorTextarea.style.height = h + 'px';
      }

      // Подсветка текущей строки без нумерации строк слева
      function updateCurrentLineHighlight() {
        const text = editorTextarea.value;
        const pos = editorTextarea.selectionStart || 0;
        const textBefore = text.slice(0, pos);
        const lines = textBefore.split('\n');
        const currentLineNumber = lines.length;
        const currentColNumber = lines[lines.length - 1].length + 1;

        cursorStats.textContent = `Строка ${currentLineNumber}, столбец ${currentColNumber}`;

        const style = getComputedStyle(editorTextarea);
        const paddingTop = parseFloat(style.paddingTop) || 14;
        const lineHeight = parseFloat(style.lineHeight) || 23.25;

        const mirror = document.createElement('div');
        mirror.style.position = 'absolute';
        mirror.style.visibility = 'hidden';
        mirror.style.pointerEvents = 'none';
        mirror.style.width = editorTextarea.clientWidth + 'px';
        mirror.style.padding = style.padding;
        mirror.style.fontFamily = style.fontFamily;
        mirror.style.fontSize = style.fontSize;
        mirror.style.lineHeight = style.lineHeight;
        mirror.style.whiteSpace = 'pre-wrap';
        mirror.style.wordWrap = 'break-word';
        mirror.style.overflowWrap = 'break-word';

        mirror.textContent = textBefore;
        const caretSpan = document.createElement('span');
        caretSpan.textContent = '\u200b';
        mirror.appendChild(caretSpan);
        document.body.appendChild(mirror);

        const topOffset = caretSpan.offsetTop;
        document.body.removeChild(mirror);

        currentLineHighlight.style.top = (topOffset || paddingTop) + 'px';
        currentLineHighlight.style.height = lineHeight + 'px';
      }

      // Проверка, находится ли курсор на ссылке на сайт или @вкладку
      function checkTokenAtCursor() {
        const tab = getActiveTab();
        const text = editorTextarea.value;
        const pos = editorTextarea.selectionStart;

        if (pos !== editorTextarea.selectionEnd) {
          hideLinkActionBar();
          return;
        }

        const anchors = getAnchorLookup(tab);
        const urlPattern = 'https?:\\/\\/[^\\s<>"\'()]+|www\\.[^\\s<>"\'()]+';
        let combinedPattern = `(${urlPattern})`;
        if (anchors.length > 0) {
          const anchorNamesPattern = anchors.map(a => escapeRegExp(a.name)).join('|');
          combinedPattern += `|((?:^|[\\s(\\[{"'«]))@(?:${anchorNamesPattern})(?=$|[\\s.,!?:;)\\]}"'»])`;
        }

        const regex = new RegExp(combinedPattern, 'gi');
        let match;
        while ((match = regex.exec(text)) !== null) {
          const start = match.index;
          const end = start + match[0].length;
          if (pos >= start && pos <= end) {
            if (match[1]) {
              const rawUrl = match[1];
              const href = rawUrl.startsWith('http') ? rawUrl : 'https://' + rawUrl;
              showLinkActionBar(`Сайт: ${rawUrl}`, () => {
                window.open(href, '_blank', 'noopener,noreferrer');
              });
              return;
            } else if (match[2]) {
              const rawToken = match[2].startsWith('@') ? match[2] : match[2].slice(1);
              const rawName = rawToken.slice(1);
              const found = anchors.find(a => a.name.toLowerCase() === rawName.toLowerCase());
              if (found) {
                if (!tab.anchors[found.targetId]) {
                  tab.anchors[found.targetId] = found.name;
                }
                showLinkActionBar(`Вкладка: @${found.name}`, () => {
                  navigateToTabById(found.targetId, found.name);
                });
                return;
              }
            }
          }
        }

        hideLinkActionBar();
      }

      function showLinkActionBar(label, onClick) {
        currentTokenAction = onClick;
        linkActionLabel.textContent = label;
        const rect = currentLineHighlight.getBoundingClientRect();
        const top = Math.min(window.innerHeight - 52, Math.max(46, rect.bottom + 4));
        const left = Math.min(window.innerWidth - 290, Math.max(16, rect.left + 20));
        linkActionBar.style.top = top + 'px';
        linkActionBar.style.left = left + 'px';
        linkActionBar.classList.add('visible');
      }

      function hideLinkActionBar() {
        currentTokenAction = null;
        linkActionBar.classList.remove('visible');
      }

      linkActionGoBtn.addEventListener('click', () => {
        if (typeof currentTokenAction === 'function') {
          currentTokenAction();
        }
      });

      function navigateToTabById(targetId, fallbackName) {
        const target = state.tabs.find(t => t.id === targetId);
        if (!target) {
          showToast(`Вкладка «${fallbackName}» не найдена или была удалена`, 'error');
          return;
        }
        hideLinkActionBar();
        switchTab(target.id);
        showToast(`Переход во вкладку «${target.title}»`);
      }

      // Автоподсказка при вводе @
      function handleMentionAutocomplete() {
        const text = editorTextarea.value;
        const pos = editorTextarea.selectionStart;
        if (pos !== editorTextarea.selectionEnd) {
          closeMentionPopup();
          return;
        }

        const beforeCursor = text.slice(0, pos);
        const match = beforeCursor.match(/(?:^|[\s(\[{"'«])@([^\n@]*)$/);
        if (!match) {
          closeMentionPopup();
          return;
        }

        const query = match[1];
        const atIndex = pos - query.length - 1;
        const filtered = state.tabs.filter(t =>
          t.title.toLowerCase().includes(query.toLowerCase())
        );

        if (filtered.length === 0) {
          closeMentionPopup();
          return;
        }

        mentionState = {
          active: true,
          startIndex: atIndex,
          query,
          selectedIndex: 0,
          filteredTabs: filtered
        };

        renderMentionPopup();
      }

      function renderMentionPopup() {
        if (!mentionState.active) return;

        mentionPopup.innerHTML = '<div class="mention-popup-header">Выберите вкладку для ссылки:</div>';
        mentionState.filteredTabs.forEach((tab, idx) => {
          const item = document.createElement('div');
          item.className = 'mention-item' + (idx === mentionState.selectedIndex ? ' selected' : '');
          item.innerHTML = `<i class="fa-regular fa-file-lines"></i> <span>${escapeHtml(tab.title)}</span>`;
          item.addEventListener('mousedown', (e) => {
            e.preventDefault();
            applyMentionSelection(tab);
          });
          mentionPopup.appendChild(item);
        });

        const rect = currentLineHighlight.getBoundingClientRect();
        const top = Math.min(window.innerHeight - 225, Math.max(46, rect.bottom + 2));
        const left = Math.min(window.innerWidth - 270, Math.max(16, rect.left + 16));
        mentionPopup.style.top = top + 'px';
        mentionPopup.style.left = left + 'px';
        mentionPopup.classList.add('visible');
      }

      function applyMentionSelection(targetTab) {
        const currentTab = getActiveTab();
        const text = editorTextarea.value;
        const pos = editorTextarea.selectionStart;

        const before = text.slice(0, mentionState.startIndex);
        const after = text.slice(pos);
        const insertion = `@${targetTab.title} `;

        editorTextarea.value = before + insertion + after;
        const newCursorPos = before.length + insertion.length;
        editorTextarea.setSelectionRange(newCursorPos, newCursorPos);

        // Привязка ссылки к неизменному ID вкладки
        currentTab.anchors[targetTab.id] = targetTab.title;
        currentTab.content = editorTextarea.value;

        closeMentionPopup();
        renderHighlightedContent();
        updateCurrentLineHighlight();
        markDirty();
        editorTextarea.focus();
      }

      function closeMentionPopup() {
        mentionState.active = false;
        mentionPopup.classList.remove('visible');
      }

      // Формирование компактного сниппета с подсветкой найденного текста
      function buildContentSnippet(content, rawQuery) {
        const lowerContent = content.toLowerCase();
        const lowerQuery = rawQuery.toLowerCase();
        const matchIndex = lowerContent.indexOf(lowerQuery);
        if (matchIndex === -1) return '';

        const radius = 18;
        const start = Math.max(0, matchIndex - radius);
        const end = Math.min(content.length, matchIndex + rawQuery.length + radius);

        const prefix = start > 0 ? '…' : '';
        const suffix = end < content.length ? '…' : '';

        const beforeMatch = content.slice(start, matchIndex).replace(/\s+/g, ' ');
        const matchedText = content.slice(matchIndex, matchIndex + rawQuery.length).replace(/\s+/g, ' ');
        const afterMatch = content.slice(matchIndex + rawQuery.length, end).replace(/\s+/g, ' ');

        return `${prefix}${escapeHtml(beforeMatch)}<mark>${escapeHtml(matchedText)}</mark>${escapeHtml(afterMatch)}${suffix}`;
      }

      // Прокрутка и выделение первого совпадения в редакторе при переходе из поиска
      function highlightFirstSearchMatchInEditor(rawQuery) {
        if (!rawQuery) return;
        const text = editorTextarea.value;
        const idx = text.toLowerCase().indexOf(rawQuery.toLowerCase());
        if (idx === -1) return;

        editorTextarea.focus();
        editorTextarea.setSelectionRange(idx, idx + rawQuery.length);
        updateCurrentLineHighlight();

        // Плавная прокрутка контейнера редактора к подсвеченной строке
        const targetTop = Math.max(0, currentLineHighlight.offsetTop - editorWrapper.clientHeight / 3);
        editorWrapper.scrollTo({ top: targetTop, behavior: 'smooth' });
      }

      // Отрисовка списка вкладок в левой панели (фильтрация по названию и содержимому)
      function renderSidebarTabs() {
        const rawFilter = tabFilterInput.value.trim();
        const filter = rawFilter.toLowerCase();
        clearSearchBtn.classList.toggle('visible', rawFilter.length > 0);
        sidebarTabsList.innerHTML = '';

        const matchedEntries = state.tabs
          .map(tab => {
            if (!filter) {
              return { tab, titleMatch: true, contentMatch: false, snippetHtml: '' };
            }
            const titleMatch = tab.title.toLowerCase().includes(filter);
            const contentMatch = tab.content.toLowerCase().includes(filter);
            const snippetHtml = (!titleMatch && contentMatch)
              ? buildContentSnippet(tab.content, rawFilter)
              : '';
            return { tab, titleMatch, contentMatch, snippetHtml };
          })
          .filter(entry => entry.titleMatch || entry.contentMatch);

        if (matchedEntries.length === 0) {
          sidebarTabsList.innerHTML = '<div class="sidebar-empty-search">Ничего не найдено</div>';
        }

        matchedEntries.forEach(({ tab, contentMatch, snippetHtml }) => {
          const item = document.createElement('div');
          item.className = 'sidebar-tab-item' + (tab.id === state.activeTabId ? ' active' : '');
          item.innerHTML = `
            <div class="sidebar-tab-row">
              <i class="fa-regular fa-floppy-disk sidebar-tab-icon"></i>
              <span class="sidebar-tab-name">${escapeHtml(tab.title)}</span>
              ${hasUnsavedChanges && tab.id === state.activeTabId ? '<span class="sidebar-tab-dirty" title="Не сохранено"></span>' : ''}
              <button class="sidebar-tab-del" title="Закрыть вкладку"><i class="fa-solid fa-xmark"></i></button>
            </div>
            ${snippetHtml ? `<div class="sidebar-tab-snippet">${snippetHtml}</div>` : ''}
          `;

          item.addEventListener('click', (e) => {
            if (e.target.closest('.sidebar-tab-del')) return;
            switchTab(tab.id);
            closeMobileSidebar();
            if (rawFilter && contentMatch) {
              requestAnimationFrame(() => highlightFirstSearchMatchInEditor(rawFilter));
            }
          });

          item.querySelector('.sidebar-tab-del').addEventListener('click', (e) => {
            e.stopPropagation();
            deleteTab(tab.id);
          });

          sidebarTabsList.appendChild(item);
          const tabName = item.querySelector('.sidebar-tab-name');
          tabName.title = tabName.scrollWidth > tabName.clientWidth ? tab.title : '';
        });

        const settingsItem = document.createElement('div');
        settingsItem.className = 'sidebar-tab-item settings-sidebar-item' + (settingsOpen ? ' active' : '');
        settingsItem.innerHTML = `
          <div class="sidebar-tab-row">
            <i class="fa-solid fa-gear sidebar-tab-icon"></i>
            <span class="sidebar-tab-name">Настройки</span>
          </div>
        `;
        settingsItem.addEventListener('click', () => {
          openSettings();
          closeMobileSidebar();
        });
        sidebarTabsList.appendChild(settingsItem);
      }

      function switchTab(tabId) {
        const target = state.tabs.find(t => t.id === tabId);
        if (!target) return;

        settingsOpen = false;
        settingsPanel.hidden = true;
        editorStage.hidden = false;
        activeTabTitleInput.readOnly = false;
        closeActiveTabBtn.hidden = false;
        insertAnchorBtn.hidden = false;
        settingsToggleBtn.classList.remove('active');
        settingsToggleBtn.setAttribute('aria-pressed', 'false');
        state.activeTabId = target.id;
        activeTabTitleInput.value = target.title;
        editorTextarea.value = target.content;

        closeMentionPopup();
        hideLinkActionBar();
        renderSidebarTabs();
        renderHighlightedContent();
        updateCurrentLineHighlight();
      }

      function openSettings() {
        settingsOpen = true;
        settingsPanel.hidden = false;
        editorStage.hidden = true;
        activeTabTitleInput.value = 'Настройки';
        activeTabTitleInput.readOnly = true;
        closeActiveTabBtn.hidden = true;
        insertAnchorBtn.hidden = true;
        settingsToggleBtn.classList.add('active');
        settingsToggleBtn.setAttribute('aria-pressed', 'true');
        closeMentionPopup();
        hideLinkActionBar();
        renderSidebarTabs();
      }

      function createNewTab(customTitle = null, customContent = '') {
        let title = customTitle;
        if (!title) {
          let counter = state.tabs.length + 1;
          title = `Вкладка ${counter}`;
          while (state.tabs.some(t => t.title === title)) {
            counter++;
            title = `Вкладка ${counter}`;
          }
        }

        const newTab = {
          id: generateId(),
          title,
          content: customContent,
          anchors: {}
        };

        state.tabs.push(newTab);
        switchTab(newTab.id);
        markDirty();
        closeMobileSidebar();
        activeTabTitleInput.focus();
        activeTabTitleInput.select();
      }

      function deleteTab(tabId) {
        if (state.tabs.length <= 1) {
          const onlyTab = state.tabs[0];
          onlyTab.title = 'Вкладка';
          onlyTab.content = '';
          onlyTab.anchors = {};
          switchTab(onlyTab.id);
          markDirty();
          showToast('Содержимое последней вкладки очищено');
          return;
        }

        const idx = state.tabs.findIndex(t => t.id === tabId);
        if (idx === -1) return;

        const removedTitle = state.tabs[idx].title;
        state.tabs.splice(idx, 1);

        if (state.activeTabId === tabId) {
          const nextTab = state.tabs[Math.max(0, idx - 1)];
          switchTab(nextTab.id);
        } else {
          renderSidebarTabs();
          renderHighlightedContent();
        }

        markDirty();
        showToast(`Вкладка «${removedTitle}» закрыта`);
      }

      // Переименование вкладки с обновлением привязанных @ссылок
      activeTabTitleInput.addEventListener('input', () => {
        const activeTab = getActiveTab();
        const oldTitle = activeTab.title;
        const rawTitle = activeTabTitleInput.value.trim();
        if (!rawTitle) return;
        const newTitle = rawTitle;
        activeTab.title = newTitle;

        if (oldTitle !== newTitle) {
          state.tabs.forEach(tab => {
            if (tab.anchors && tab.anchors[activeTab.id]) {
              const prevAnchoredName = tab.anchors[activeTab.id];
              const replaceRegex = new RegExp(
                `((?:^|[\\s(\\[{"'«]))@${escapeRegExp(prevAnchoredName)}(?=$|[\\s.,!?:;)\\]}"'»])`,
                'g'
              );
              tab.content = tab.content.replace(replaceRegex, `$1@${newTitle}`);
              tab.anchors[activeTab.id] = newTitle;
            }
          });
          editorTextarea.value = activeTab.content;
        }

        renderSidebarTabs();
        renderHighlightedContent();
        markDirty();
      });

      activeTabTitleInput.addEventListener('blur', () => {
        if (!activeTabTitleInput.value.trim()) {
          activeTabTitleInput.value = getActiveTab().title || 'Вкладка';
        }
      });

      window.addEventListener('pagehide', () => {
        if (hasUnsavedChanges) {
          persistToStorage(true);
        }
      });

      // Обработчики редактора
      editorTextarea.addEventListener('input', () => {
        const activeTab = getActiveTab();
        activeTab.content = editorTextarea.value;
        renderHighlightedContent();
        updateCurrentLineHighlight();
        handleMentionAutocomplete();
        checkTokenAtCursor();
        if (tabFilterInput.value.trim()) {
          renderSidebarTabs();
        }
        markDirty();
      });

      editorTextarea.addEventListener('click', () => {
        updateCurrentLineHighlight();
        handleMentionAutocomplete();
        checkTokenAtCursor();
      });

      editorTextarea.addEventListener('keyup', (e) => {
        if (['ArrowUp', 'ArrowDown', 'Enter', 'Escape'].includes(e.key) && mentionState.active) {
          return;
        }
        updateCurrentLineHighlight();
        checkTokenAtCursor();
      });

      editorTextarea.addEventListener('keydown', (e) => {
        if (mentionState.active) {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            mentionState.selectedIndex = (mentionState.selectedIndex + 1) % mentionState.filteredTabs.length;
            renderMentionPopup();
            return;
          }
          if (e.key === 'ArrowUp') {
            e.preventDefault();
            mentionState.selectedIndex = (mentionState.selectedIndex - 1 + mentionState.filteredTabs.length) % mentionState.filteredTabs.length;
            renderMentionPopup();
            return;
          }
          if (e.key === 'Enter' || e.key === 'Tab') {
            e.preventDefault();
            applyMentionSelection(mentionState.filteredTabs[mentionState.selectedIndex]);
            return;
          }
          if (e.key === 'Escape') {
            e.preventDefault();
            closeMentionPopup();
            return;
          }
        }
      });

      // Горячая клавиша Ctrl + S
      window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
          e.preventDefault();
          persistToStorage(false, 'Сохранено вручную (Ctrl+S)');
        }
      });

      manualSaveBtn.addEventListener('click', () => {
        persistToStorage(false, 'Сохранено вручную');
      });

      insertAnchorBtn.addEventListener('click', () => {
        editorTextarea.focus();
        const pos = editorTextarea.selectionStart;
        const text = editorTextarea.value;
        const prefix = pos > 0 && !/[\s(\[{"'«]/.test(text[pos - 1]) ? ' @' : '@';
        editorTextarea.value = text.slice(0, pos) + prefix + text.slice(pos);
        const newPos = pos + prefix.length;
        editorTextarea.setSelectionRange(newPos, newPos);
        handleMentionAutocomplete();
        renderHighlightedContent();
        updateCurrentLineHighlight();
      });

      function toggleTheme() {
        applyTheme(state.theme === 'light' ? 'dark' : 'light');
        persistToStorage(true, 'Тема обновлена');
      }

      themeToggleBtn.addEventListener('click', toggleTheme);
      settingsThemeBtn.addEventListener('click', toggleTheme);
      settingsToggleBtn.addEventListener('click', () => {
        if (settingsOpen) {
          switchTab(state.activeTabId);
        } else {
          openSettings();
        }
      });

      function changeEditorFontSize(delta) {
        const nextSize = Math.min(MAX_EDITOR_FONT_SIZE, Math.max(MIN_EDITOR_FONT_SIZE, editorFontSize + delta));
        if (nextSize === editorFontSize) return;

        try {
          localStorage.setItem(FONT_SIZE_KEY, String(nextSize));
          editorFontSize = nextSize;
          applyEditorFontSize();
          syncEditorHeight();
          updateCurrentLineHighlight();
        } catch (err) {
          console.error('Ошибка сохранения размера текста:', err);
          showToast('Не удалось сохранить размер текста в localStorage', 'error');
        }
      }

      fontSizeDecreaseBtn.addEventListener('click', () => changeEditorFontSize(-1));
      fontSizeIncreaseBtn.addEventListener('click', () => changeEditorFontSize(1));

      topbarAddTabBtn.addEventListener('click', () => createNewTab());
      closeActiveTabBtn.addEventListener('click', () => deleteTab(state.activeTabId));
      tabFilterInput.addEventListener('input', renderSidebarTabs);
      clearSearchBtn.addEventListener('click', () => {
        tabFilterInput.value = '';
        renderSidebarTabs();
        tabFilterInput.focus();
      });

      function openMobileSidebar() {
        sidebar.classList.add('open');
        mobileBackdrop.classList.add('visible');
      }

      function closeMobileSidebar() {
        sidebar.classList.remove('open');
        mobileBackdrop.classList.remove('visible');
      }

      openSidebarBtn.addEventListener('click', openMobileSidebar);
      closeSidebarBtn.addEventListener('click', closeMobileSidebar);
      mobileBackdrop.addEventListener('click', closeMobileSidebar);

      // Экспорт и импорт .json и .txt
      function downloadFile(filename, content, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      }

      exportJsonBtn.addEventListener('click', () => {
        const jsonStr = JSON.stringify(state, null, 2);
        const dateTag = new Date().toISOString().slice(0, 10);
        downloadFile(`bloknot_${dateTag}.json`, jsonStr, 'application/json;charset=utf-8');
        showToast('Весь блокнот экспортирован в .json', 'success');
      });

      importJsonBtn.addEventListener('click', () => {
        jsonFileInput.value = '';
        jsonFileInput.click();
      });

      jsonFileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            if (!parsed || !Array.isArray(parsed.tabs) || parsed.tabs.length === 0) {
              throw new Error('Некорректная структура JSON');
            }
            state.theme = parsed.theme === 'dark' ? 'dark' : state.theme;
            state.tabs = parsed.tabs.map(t => ({
              id: t.id || generateId(),
              title: typeof t.title === 'string' && t.title.trim() ? t.title : 'Вкладка',
              content: typeof t.content === 'string' ? t.content : '',
              anchors: (t.anchors && typeof t.anchors === 'object') ? t.anchors : {}
            }));
            state.activeTabId = state.tabs.some(t => t.id === parsed.activeTabId)
              ? parsed.activeTabId
              : state.tabs[0].id;

            applyTheme(state.theme);
            switchTab(state.activeTabId);
            persistToStorage(false, 'Блокнот импортирован из .json');
          } catch (err) {
            showToast('Ошибка импорта .json: неверный формат файла', 'error');
          }
        };
        reader.readAsText(file, 'utf-8');
      });

      exportTxtBtn.addEventListener('click', () => {
        const activeTab = getActiveTab();
        const safeName = (activeTab.title || 'Вкладка').replace(/[\\/:*?"<>|]/g, '_');
        downloadFile(`${safeName}.txt`, activeTab.content, 'text/plain;charset=utf-8');
        showToast(`Вкладка «${activeTab.title}» экспортирована в .txt`, 'success');
      });

      importTxtBtn.addEventListener('click', () => {
        txtFileInput.value = '';
        txtFileInput.click();
      });

      txtFileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const tabName = file.name.replace(/\.txt$/i, '').trim() || 'Импорт TXT';
          createNewTab(tabName, String(reader.result || ''));
          persistToStorage(false, `Импортирован файл «${tabName}.txt»`);
        };
        reader.readAsText(file, 'utf-8');
      });

      window.addEventListener('resize', () => {
        syncEditorHeight();
        updateCurrentLineHighlight();
      });

      // Запуск приложения
      editorFontSize = loadEditorFontSize();
      applyEditorFontSize();
      loadState();
      applyTheme(state.theme);
      renderLastSavedInfo();
      switchTab(state.activeTabId);
    })();
  