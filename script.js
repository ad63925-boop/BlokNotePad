    (() => {
      const STORAGE_KEY = 'classic_multitab_notepad_v1';
      const FONT_SIZE_KEY = `${STORAGE_KEY}_font_size`;
      const LAST_SAVED_KEY = `${STORAGE_KEY}_last_saved`;
      const CHANGE_HISTORY_KEY = `${STORAGE_KEY}_change_history`;
      const BACKUP_HISTORY_KEY = `${STORAGE_KEY}_backup_history`;
      const DOCUMENTS_CHANGED_KEY = `${STORAGE_KEY}_documents_changed`;
      const DICTIONARY_KEY = `${STORAGE_KEY}_dictionary`;
      const AUTOSAVE_DELAY_MS = 10000;
      const BACKUP_REMINDER_DELAY_MS = 5 * 60 * 1000;
      const BACKUP_REMINDER_LATER_MS = 3 * 60 * 1000;
      const DEFAULT_EDITOR_FONT_SIZE = 15;
      const MIN_EDITOR_FONT_SIZE = 10;
      const MAX_EDITOR_FONT_SIZE = 32;

      // Ссылки на DOM-элементы
      const htmlEl = document.documentElement;
      const sidebar = document.getElementById('sidebar');
      const mobileBackdrop = document.getElementById('mobileBackdrop');
      const openSidebarBtn = document.getElementById('openSidebarBtn');
      const closeSidebarBtn = document.getElementById('closeSidebarBtn');
      const notebookTitleInput = document.getElementById('notebookTitleInput');
      const tabFilterInput = document.getElementById('tabFilterInput');
      const clearSearchBtn = document.getElementById('clearSearchBtn');
      const tabSortSelect = document.getElementById('tabSortSelect');
      const labelFilterSelect = document.getElementById('labelFilterSelect');
      const sidebarTabsList = document.getElementById('sidebarTabsList');
      const recentTabsList = document.getElementById('recentTabsList');
      const topbarAddTabBtn = document.getElementById('topbarAddTabBtn');
      const activeTabTitleInput = document.getElementById('activeTabTitleInput');
      const activeTabNumberInput = document.getElementById('activeTabNumberInput');
      const insertDateBtn = document.getElementById('insertDateBtn');
      const dateTokenPicker = document.getElementById('dateTokenPicker');
      const closeActiveTabBtn = document.getElementById('closeActiveTabBtn');
      const manualSaveBtn = document.getElementById('manualSaveBtn');
      const insertAnchorBtn = document.getElementById('insertAnchorBtn');
      const insertTopicBtn = document.getElementById('insertTopicBtn');
      const insertImageBtn = document.getElementById('insertImageBtn');
      const imageInsertPanel = document.getElementById('imageInsertPanel');
      const imageUrlInput = document.getElementById('imageUrlInput');
      const insertImageConfirmBtn = document.getElementById('insertImageConfirmBtn');
      const imagePreview = document.getElementById('imagePreview');
      const imagePreviewStatus = document.getElementById('imagePreviewStatus');
      const imageLightbox = document.getElementById('imageLightbox');
      const imageLightboxImage = document.getElementById('imageLightboxImage');
      const imageLightboxClose = document.getElementById('imageLightboxClose');
      const themeToggleBtn = document.getElementById('themeToggleBtn');
      const themeIcon = document.getElementById('themeIcon');
      const settingsToggleBtn = document.getElementById('settingsToggleBtn');
      const settingsPanel = document.getElementById('settingsPanel');
      const labelDisplayLimitInput = document.getElementById('labelDisplayLimitInput');
      const newLabelNameInput = document.getElementById('newLabelNameInput');
      const newLabelColorInput = document.getElementById('newLabelColorInput');
      const addLabelBtn = document.getElementById('addLabelBtn');
      const settingsLabelsList = document.getElementById('settingsLabelsList');
      const settingsThemeBtn = document.getElementById('settingsThemeBtn');
      const fontSizeDecreaseBtn = document.getElementById('fontSizeDecreaseBtn');
      const fontSizeIncreaseBtn = document.getElementById('fontSizeIncreaseBtn');
      const fontSizeValue = document.getElementById('fontSizeValue');
      const lastSavedInfo = document.getElementById('lastSavedInfo');
      const changeHistoryList = document.getElementById('changeHistoryList');
      const backupHistoryList = document.getElementById('backupHistoryList');
      const clearChangeHistoryBtn = document.getElementById('clearChangeHistoryBtn');
      const clearBackupHistoryBtn = document.getElementById('clearBackupHistoryBtn');
      const dictionaryWordsInput = document.getElementById('dictionaryWordsInput');
      const saveDictionaryWordsBtn = document.getElementById('saveDictionaryWordsBtn');
      const clearDictionaryWordsBtn = document.getElementById('clearDictionaryWordsBtn');
      const dictionaryStatus = document.getElementById('dictionaryStatus');
      const dictionaryCount = document.getElementById('dictionaryCount');
      const toggleDictionaryListBtn = document.getElementById('toggleDictionaryListBtn');
      const dictionaryWordsList = document.getElementById('dictionaryWordsList');
      const suggestionPanel = document.getElementById('suggestionPanel');

      const editorWrapper = document.getElementById('editorWrapper');
      const editorStage = document.getElementById('editorStage');
      const currentLineHighlight = document.getElementById('currentLineHighlight');
      const editorBackdrop = document.getElementById('editorBackdrop');
      const editorTextarea = document.getElementById('editorTextarea');
      const tabSearchPanel = document.getElementById('tabSearchPanel');
      const tabSearchInput = document.getElementById('tabSearchInput');
      const tabReplaceInput = document.getElementById('tabReplaceInput');
      const tabSearchCount = document.getElementById('tabSearchCount');
      const tabSearchPrevBtn = document.getElementById('tabSearchPrevBtn');
      const tabSearchNextBtn = document.getElementById('tabSearchNextBtn');
      const replaceCurrentBtn = document.getElementById('replaceCurrentBtn');
      const replaceAllBtn = document.getElementById('replaceAllBtn');
      const tabSearchToggleBtn = document.getElementById('tabSearchToggleBtn');
      const bookmarkToggleBtn = document.getElementById('bookmarkToggleBtn');
      const navigatorToggleBtn = document.getElementById('navigatorToggleBtn');
      const tabNavigator = document.getElementById('tabNavigator');
      const navigatorBookmarks = document.getElementById('navigatorBookmarks');
      const navigatorTopics = document.getElementById('navigatorTopics');
      const navigatorIncoming = document.getElementById('navigatorIncoming');
      const historyBackBtn = document.getElementById('historyBackBtn');
      const historyForwardBtn = document.getElementById('historyForwardBtn');
      const scrollTopBtn = document.getElementById('scrollTopBtn');
      const scrollBottomBtn = document.getElementById('scrollBottomBtn');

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
      const bubbleToolbar = document.getElementById('bubbleToolbar');
      const decreaseFontSizeBtn = document.getElementById('decreaseFontSizeBtn');
      const increaseFontSizeBtn = document.getElementById('increaseFontSizeBtn');
      const selectedFontSizeInput = document.getElementById('selectedFontSizeInput');
      const selectedFontFamilySelect = document.getElementById('selectedFontFamilySelect');
      const toastContainer = document.getElementById('toastContainer');
      const backupReminderBackdrop = document.getElementById('backupReminderBackdrop');
      const backupReminder = document.getElementById('backupReminder');
      const backupReminderOkBtn = document.getElementById('backupReminderOkBtn');
      const backupReminderLaterBtn = document.getElementById('backupReminderLaterBtn');

      // Состояние приложения
      let state = {
        notebookTitle: 'Блокнот',
        theme: 'light',
        activeTabId: null,
        tabs: [],
        labels: [],
        labelDisplayLimit: 2,
        sidebarCollapsed: false,
        navigationHistory: [],
        navigationIndex: -1,
        changeHistory: [],
        backupHistory: [],
        dictionary: [],
        customWords: [],
        removedWords: []
      };

      let hasUnsavedChanges = false;
      let lastChangedTabId = null;
      let settingsOpen = false;
      let editorFontSize = DEFAULT_EDITOR_FONT_SIZE;
      let autosaveTimer = null;
      let backupReminderTimer = null;
      let isApplyingSearchReplacement = false;
      let autosaveCountdown = null;
      let countdownSeconds = 0;
      let datePickerRange = null;
      let lastLineHistory = { tabId: null, line: null, signature: '', time: 0 };
      let mentionState = {
        active: false,
        startIndex: -1,
        query: '',
        selectedIndex: 0,
        filteredTabs: []
      };
      let currentTokenAction = null;
      let searchMatches = [];
      let currentSearchMatchIndex = 0;
      let locationSaveTimer = null;
      let renderedTabId = null;
      let documentsChangedSinceBackup = false;
      let imageInsertionRange = null;
      let bubbleSelectionStart = 0;
      let bubbleSelectionEnd = 0;
      let suggestionMatches = [];
      let suggestionContext = null;

      const BASE_DICTIONARY_WORDS = [
        'привет', 'приём', 'пример', 'принтер', 'программа', 'проект', 'работа',
        'работать', 'разница', 'разработка', 'решение', 'слово', 'список',
        'спасибо', 'сегодня', 'сайт', 'ссылка', 'текст', 'тема', 'телефон',
        'вопрос', 'встреча', 'время', 'документ', 'история', 'календарь',
        'клиент', 'команда', 'компьютер', 'магазин', 'минута', 'настройка',
        'новый', 'номер', 'обзор', 'описание', 'панель', 'папка', 'пароль',
        'письмо', 'план', 'пользователь', 'правило', 'результат', 'редактор',
        'сервис', 'страница', 'таблица', 'файл', 'функция', 'чат',
        'hello', 'world', 'window', 'welcome', 'work', 'today', 'time'
      ];

      function generateId() {
        return 'tab_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
      }

      function makeTabRecord(tab) {
        return {
          ...tab,
          id: tab.id || generateId(),
          title: typeof tab.title === 'string' && tab.title.trim() ? tab.title : 'Вкладка',
          number: typeof tab.number === 'number' ? tab.number : null,
          content: typeof tab.content === 'string' ? tab.content : '',
          formats: Array.isArray(tab.formats) ? tab.formats
            .filter(format => Number.isInteger(format.start) && Number.isInteger(format.end) && format.end > format.start)
            .map(format => ({
              id: typeof format.id === 'string' ? format.id : generateId(),
              start: Math.max(0, format.start),
              end: format.end,
              bold: format.bold === true,
              italic: format.italic === true,
              underline: format.underline === true,
              strike: format.strike === true,
              code: format.code === true,
              color: typeof format.color === 'string' ? format.color : null,
              bg: typeof format.bg === 'string' ? format.bg : null,
              fontSize: Number.isFinite(format.fontSize)
                ? Math.max(8, Math.min(72, format.fontSize))
                : null,
              fontFamily: [
                'Arial, sans-serif',
                'Georgia, serif',
                'Verdana, sans-serif',
                'Times New Roman, serif',
                'Courier New, monospace'
              ].includes(format.fontFamily) ? format.fontFamily : null
            })) : [],
          anchors: tab.anchors && typeof tab.anchors === 'object' ? tab.anchors : {},
          images: Array.isArray(tab.images) ? tab.images
            .filter(image => image && typeof image.id === 'string' && typeof image.url === 'string')
            .map(image => ({ id: image.id, url: image.url })) : [],
          labelIds: Array.isArray(tab.labelIds) ? tab.labelIds.filter(id => typeof id === 'string') : [],
          createdAt: tab.createdAt || new Date().toISOString(),
          updatedAt: tab.updatedAt || tab.createdAt || new Date().toISOString(),
          bookmarks: Array.isArray(tab.bookmarks) ? tab.bookmarks : [],
          scrollTop: Number.isFinite(tab.scrollTop) ? tab.scrollTop : 0,
          cursorStart: Number.isFinite(tab.cursorStart) ? tab.cursorStart : 0,
          cursorEnd: Number.isFinite(tab.cursorEnd) ? tab.cursorEnd : 0
        };
      }

      function formatTabNumber(number) {
        const n = Math.max(1, Number.parseInt(number, 10) || 1);
        return String(n).padStart(2, '0');
      }

      function normalizeTabNumbers() {
        const used = new Set();
        state.tabs.forEach((tab, index) => {
          if (!Number.isInteger(tab.number) || tab.number < 1 || tab.number > state.tabs.length || used.has(tab.number)) {
            tab.number = null;
          } else {
            used.add(tab.number);
          }
        });
        let next = 1;
        state.tabs.forEach(tab => {
          if (tab.number === null) {
            while (used.has(next)) next++;
            tab.number = next;
            used.add(next);
          }
        });
        state.tabs.sort((a, b) => a.number - b.number);
      }

      function swapTabNumbers(tab, targetNumber) {
        const fromNumber = tab.number;
        const target = state.tabs.find(entry => entry.number === targetNumber);
        if (!target || target.id === tab.id) return;
        tab.number = targetNumber;
        target.number = fromNumber;
        state.tabs.sort((a, b) => a.number - b.number);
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
      function normalizeWordArray(words) {
        if (!Array.isArray(words)) return [];
        const unique = new Map();
        words.forEach(word => {
          if (typeof word !== 'string') return;
          const trimmed = word.trim();
          if (!trimmed) return;
          const key = trimmed.toLocaleLowerCase();
          if (!unique.has(key)) unique.set(key, trimmed);
        });
        return Array.from(unique.values());
      }

      function loadState() {
        try {
          documentsChangedSinceBackup = localStorage.getItem(DOCUMENTS_CHANGED_KEY) === 'true';
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && Array.isArray(parsed.tabs) && parsed.tabs.length > 0) {
              state.notebookTitle = typeof parsed.notebookTitle === 'string' && parsed.notebookTitle.trim()
                ? parsed.notebookTitle.trim()
                : 'Блокнот';
              state.theme = parsed.theme === 'dark' ? 'dark' : 'light';
              state.tabs = parsed.tabs.map(makeTabRecord);
              normalizeTabNumbers();
              state.changeHistory = Array.isArray(parsed.changeHistory) ? parsed.changeHistory.slice(0, 5) : [];
              state.backupHistory = Array.isArray(parsed.backupHistory) ? parsed.backupHistory.slice(0, 5) : [];
              normalizeTabNumbers();
              state.labels = Array.isArray(parsed.labels) ? parsed.labels.filter(label =>
                label && typeof label.id === 'string' && typeof label.name === 'string'
              ) : [];
              state.labelDisplayLimit = Number.isInteger(parsed.labelDisplayLimit)
                ? Math.max(0, Math.min(20, parsed.labelDisplayLimit))
                : 2;
              state.dictionary = normalizeWordArray(parsed.dictionary);
              state.customWords = normalizeWordArray(parsed.customWords);
              state.removedWords = normalizeWordArray(parsed.removedWords).map(word => word.toLocaleLowerCase());
              state.sidebarCollapsed = parsed.sidebarCollapsed === true;
              state.navigationHistory = Array.isArray(parsed.navigationHistory)
                ? parsed.navigationHistory.filter(id => state.tabs.some(tab => tab.id === id))
                : [];
              state.navigationIndex = Number.isInteger(parsed.navigationIndex)
                ? Math.min(parsed.navigationIndex, state.navigationHistory.length - 1)
                : -1;
              state.dictionary = normalizeWordArray(parsed.dictionary);
              state.customWords = normalizeWordArray(parsed.customWords);
              state.removedWords = normalizeWordArray(parsed.removedWords).map(word => word.toLocaleLowerCase());
              state.activeTabId = state.tabs.some(t => t.id === parsed.activeTabId)
                ? parsed.activeTabId
                : state.tabs[0].id;
              if (!state.navigationHistory.length) {
                state.navigationHistory = [state.activeTabId];
                state.navigationIndex = 0;
              }
              return;
            }
          }
        } catch (err) {
          console.error('Ошибка чтения localStorage:', err);
        }

        const firstId = generateId();
        state = {
          notebookTitle: 'Блокнот',
          theme: 'light',
          activeTabId: firstId,
          tabs: [makeTabRecord({ id: firstId, title: 'Вкладка', content: '', anchors: {} })],
          labels: [],
          labelDisplayLimit: 2,
          sidebarCollapsed: false,
          navigationHistory: [firstId],
          navigationIndex: 0,
          dictionary: [],
          customWords: [],
          removedWords: []
        };
        persistToStorage(true);
      }

      function getActiveTab() {
        return state.tabs.find(t => t.id === state.activeTabId) || state.tabs[0];
      }

      function getLabel(labelId) {
        return state.labels.find(label => label.id === labelId);
      }

      function formatShortDate(value) {
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' });
      }

      function saveEditorLocation() {
        const tab = getActiveTab();
        if (!tab || settingsOpen || renderedTabId !== tab.id) return;
        tab.scrollTop = editorWrapper.scrollTop;
        tab.cursorStart = editorTextarea.selectionStart || 0;
        tab.cursorEnd = editorTextarea.selectionEnd || tab.cursorStart;
        if (locationSaveTimer) clearTimeout(locationSaveTimer);
        locationSaveTimer = setTimeout(() => {
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          } catch (err) {
            console.error('Ошибка сохранения позиции вкладки:', err);
          }
        }, 120);
      }

      function updateHistoryButtons() {
        historyBackBtn.disabled = state.navigationIndex <= 0;
        historyForwardBtn.disabled = state.navigationIndex < 0 || state.navigationIndex >= state.navigationHistory.length - 1;
        const backTab = state.navigationIndex > 0
          ? state.tabs.find(tab => tab.id === state.navigationHistory[state.navigationIndex - 1])
          : null;
        const forwardTab = state.navigationIndex >= 0 && state.navigationIndex < state.navigationHistory.length - 1
          ? state.tabs.find(tab => tab.id === state.navigationHistory[state.navigationIndex + 1])
          : null;
        historyBackBtn.title = backTab ? `Назад: ${backTab.title}` : 'Нет предыдущего файла';
        historyForwardBtn.title = forwardTab ? `Вперёд: ${forwardTab.title}` : 'Нет следующего файла';
      }

      function recordTabVisit(tabId) {
        if (state.navigationHistory[state.navigationIndex] === tabId) return;
        state.navigationHistory = state.navigationHistory.slice(0, state.navigationIndex + 1);
        state.navigationHistory.push(tabId);
        state.navigationIndex = state.navigationHistory.length - 1;
        if (state.navigationHistory.length > 100) {
          state.navigationHistory.shift();
          state.navigationIndex--;
        }
      }

      // Сохранение в localStorage (по кнопке, по Ctrl+S или по 10-секундному таймеру)
      function persistToStorage(silent = false, reason = 'Сохранено') {
        try {
          state.dictionary = normalizeWordArray([...(state.dictionary || []), ...getWordsFromNotebookText()]);
          state.customWords = normalizeWordArray(state.customWords);
          state.removedWords = normalizeWordArray(state.removedWords).map(word => word.toLocaleLowerCase());
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          localStorage.setItem(DICTIONARY_KEY, JSON.stringify({
            dictionary: state.dictionary,
            customWords: state.customWords,
            removedWords: state.removedWords
          }));
          const savedTab = state.tabs.find(tab => tab.id === lastChangedTabId) || getActiveTab();
          localStorage.setItem(LAST_SAVED_KEY, JSON.stringify({
            title: state.notebookTitle || (savedTab ? savedTab.title : 'Блокнот'),
            savedAt: new Date().toISOString()
          }));
          renderLastSavedInfo();
          hasUnsavedChanges = false;
          lastChangedTabId = null;
          if (autosaveTimer) {
            clearTimeout(autosaveTimer);
            autosaveTimer = null;
          }
          if (autosaveCountdown) {
            clearInterval(autosaveCountdown);
            autosaveCountdown = null;
            countdownSeconds = 0;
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
        documentsChangedSinceBackup = true;
        try {
          localStorage.setItem(DOCUMENTS_CHANGED_KEY, 'true');
        } catch (err) {
          console.error('Ошибка сохранения флага изменений документов:', err);
        }
        lastChangedTabId = state.activeTabId;
        const activeTab = getActiveTab();
        if (activeTab) activeTab.updatedAt = new Date().toISOString();
        manualSaveBtn.classList.add('visible');
        statusDot.classList.add('dirty');
        countdownSeconds = 10;
        statusText.textContent = 'Автосохранение через 10 сек';

        if (autosaveTimer) {
          clearTimeout(autosaveTimer);
        }
        if (autosaveCountdown) clearInterval(autosaveCountdown);
        autosaveCountdown = setInterval(() => {
          countdownSeconds = Math.max(0, countdownSeconds - 1);
          statusText.textContent = `Автосохранение через ${countdownSeconds} сек`;
        }, 1000);
        scheduleBackupReminder(BACKUP_REMINDER_DELAY_MS);
        autosaveTimer = setTimeout(() => {
          if (hasUnsavedChanges) {
            persistToStorage(false, 'Автосохранение выполнено');
          }
        }, AUTOSAVE_DELAY_MS);
      }

      function scheduleBackupReminder(delay) {
        if (backupReminderTimer) clearTimeout(backupReminderTimer);
        backupReminder.hidden = true;
        backupReminderBackdrop.hidden = true;
        backupReminderTimer = setTimeout(() => {
          if (!documentsChangedSinceBackup) return;
          backupReminder.hidden = false;
          backupReminderBackdrop.hidden = false;
          backupReminderOkBtn.focus();
        }, delay);
      }

      function createNotebookFilenameSlug(title) {
        const transliteration = {
          а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e',
          ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm',
          н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u',
          ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch',
          ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya'
        };

        const transliterated = String(title || '')
          .toLowerCase()
          .split('')
          .map(char => Object.prototype.hasOwnProperty.call(transliteration, char)
            ? transliteration[char]
            : char)
          .join('');

        const slug = transliterated
          .replace(/[\\/:*?"<>|\s]/g, '_')
          .replace(/_+/g, '_')
          .replace(/^_+|_+$/g, '');

        return slug || 'bloknot';
      }

      function downloadJsonBackup() {
        const now = new Date();
        const pad = value => String(value).padStart(2, '0');
        const dateTag = `${pad(now.getDate())}.${pad(now.getMonth() + 1)}.${String(now.getFullYear()).slice(-2)}_${pad(now.getHours())}-${pad(now.getMinutes())}`;
        const notebookTitle = String(notebookTitleInput.value || state.notebookTitle || '').trim();

        if (notebookTitle) {
          state.notebookTitle = notebookTitle;
          notebookTitleInput.value = notebookTitle;
          document.title = `${notebookTitle} — Многовкладочный редактор`;
        }

        const filenamePrefix = notebookTitle.toLowerCase() === 'блокнот'
          ? 'bloknot'
          : createNotebookFilenameSlug(notebookTitle);
        const jsonStr = JSON.stringify(state, null, 2);
        downloadFile(`${filenamePrefix}_${dateTag}.json`, jsonStr, 'application/json;charset=utf-8');
        addBackupHistory('Экспорт JSON', `${state.tabs.length} вкладок`);
        documentsChangedSinceBackup = false;
        try {
          localStorage.setItem(DOCUMENTS_CHANGED_KEY, 'false');
        } catch (err) {
          console.error('Ошибка сброса флага изменений документов:', err);
        }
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

      function escapeAttribute(str) {
        return escapeHtml(String(str)).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
      }

      function normalizeLabelColor(color) {
        return typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color) ? color : '#0969da';
      }

      function escapeRegExp(str) {
        return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      }

      function mergeDictionaryFromStorage() {
        try {
          const stored = JSON.parse(localStorage.getItem(DICTIONARY_KEY) || 'null');
          if (stored) {
            state.dictionary = normalizeWordArray([...(state.dictionary || []), ...normalizeWordArray(stored.dictionary)]);
            state.customWords = normalizeWordArray([...(state.customWords || []), ...normalizeWordArray(stored.customWords)]);
            state.removedWords = normalizeWordArray([...(state.removedWords || []), ...normalizeWordArray(stored.removedWords)])
              .map(word => word.toLocaleLowerCase());
          }
        } catch (err) {
          console.error('Ошибка чтения словаря подсказок:', err);
        }
      }

      function getWordsFromNotebookText() {
        const words = [];
        (state.tabs || []).forEach(tab => {
          if (typeof tab.content === 'string') {
            const found = tab.content.match(/[\p{L}\p{N}_]+/gu) || [];
            words.push(...found);
          }
        });
        return words;
      }

      function getAllDictionaryWords() {
        const removed = new Set((state.removedWords || []).map(word => word.toLocaleLowerCase()));
        const candidates = [
          ...BASE_DICTIONARY_WORDS,
          ...getWordsFromNotebookText(),
          ...(state.dictionary || []),
          ...(state.customWords || [])
        ];
        const unique = new Map();
        candidates.forEach(word => {
          if (typeof word !== 'string') return;
          const trimmed = word.trim();
          if (!trimmed || removed.has(trimmed.toLocaleLowerCase())) return;
          const key = trimmed.toLocaleLowerCase();
          if (!unique.has(key)) unique.set(key, trimmed);
        });
        return Array.from(unique.values());
      }

      function updateDictionaryCount() {
        dictionaryCount.textContent = `Количество слов в словаре: ${getAllDictionaryWords().length}`;
      }

      function renderDictionaryWordsList() {
        dictionaryWordsList.innerHTML = '';
        const words = getAllDictionaryWords()
          .slice()
          .sort((a, b) => a.localeCompare(b, 'ru', { sensitivity: 'base' }));

        if (!words.length) {
          const empty = document.createElement('div');
          empty.className = 'dictionary-status';
          empty.textContent = 'Словарь пуст';
          dictionaryWordsList.appendChild(empty);
          return;
        }

        words.forEach(word => {
          const row = document.createElement('div');
          row.className = 'dictionary-word-row';

          const input = document.createElement('input');
          input.type = 'text';
          input.className = 'dictionary-word-input';
          input.value = word;
          input.setAttribute('aria-label', `Исправить слово ${word}`);
          input.dataset.originalWord = word;

          input.addEventListener('change', () => {
            const original = input.dataset.originalWord;
            const replacement = input.value.trim();
            if (!replacement) {
              input.value = original;
              dictionaryStatus.textContent = 'Слово не может быть пустым';
              return;
            }
            if (replacement.toLocaleLowerCase() === original.toLocaleLowerCase()) {
              input.value = original;
              return;
            }

            const replacementKey = replacement.toLocaleLowerCase();
            const hasDuplicate = getAllDictionaryWords().some(item =>
              item.toLocaleLowerCase() === replacementKey &&
              item.toLocaleLowerCase() !== original.toLocaleLowerCase()
            );
            if (hasDuplicate) {
              input.value = original;
              dictionaryStatus.textContent = `Слово «${replacement}» уже есть в словаре`;
              return;
            }

            const originalKey = original.toLocaleLowerCase();
            state.customWords = (state.customWords || []).filter(item => item.toLocaleLowerCase() !== originalKey);
            state.dictionary = (state.dictionary || []).filter(item => item.toLocaleLowerCase() !== originalKey);
            state.customWords = normalizeWordArray([...(state.customWords || []), replacement]);
            state.dictionary = normalizeWordArray([...(state.dictionary || []), replacement]);
            state.removedWords = normalizeWordArray([...(state.removedWords || []), originalKey])
              .map(item => item.toLocaleLowerCase())
              .filter(item => item !== replacementKey);
            persistToStorage(true, 'Слово в словаре исправлено');
            dictionaryStatus.textContent = `Слово исправлено: «${original}» → «${replacement}»`;
            updateDictionaryCount();
            renderDictionaryWordsList();
            updateSuggestionPanel();
          });

          const deleteButton = document.createElement('button');
          deleteButton.type = 'button';
          deleteButton.className = 'dictionary-word-delete';
          deleteButton.title = `Удалить слово «${word}»`;
          deleteButton.setAttribute('aria-label', deleteButton.title);
          deleteButton.innerHTML = '🗑️';
          deleteButton.addEventListener('click', () => {
            if (!window.confirm(`Удалить слово «${word}» из словаря?`)) return;
            const key = word.toLocaleLowerCase();
            state.customWords = (state.customWords || []).filter(item => item.toLocaleLowerCase() !== key);
            state.dictionary = (state.dictionary || []).filter(item => item.toLocaleLowerCase() !== key);
            state.removedWords = normalizeWordArray([...(state.removedWords || []), key])
              .map(item => item.toLocaleLowerCase());
            persistToStorage(true, 'Слово удалено из словаря');
            dictionaryStatus.textContent = `Слово «${word}» удалено`;
            updateDictionaryCount();
            renderDictionaryWordsList();
            updateSuggestionPanel();
          });

          row.append(input, deleteButton);
          dictionaryWordsList.appendChild(row);
        });
      }

      function getSuggestionContext() {
        if (!editorTextarea || settingsOpen || editorTextarea.selectionStart !== editorTextarea.selectionEnd) return null;
        const position = editorTextarea.selectionStart || 0;
        const before = editorTextarea.value.slice(0, position);
        const match = before.match(/[\p{L}\p{N}_]+$/u);
        if (!match) return null;
        const query = match[0];
        if (query.length < 2) return null;
        return { query, start: position - query.length, end: position };
      }

      function applyPreservedCase(candidate, currentWord) {
        if (!candidate || !currentWord) return candidate;
        if (/^\p{Lu}/u.test(currentWord) && /^\p{Ll}/u.test(candidate)) {
          return candidate.charAt(0).toLocaleUpperCase() + candidate.slice(1);
        }
        return candidate;
      }

      function getTextareaCaretPosition() {
        const textareaRect = editorTextarea.getBoundingClientRect();
        const styles = window.getComputedStyle(editorTextarea);
        const mirror = document.createElement('div');
        mirror.style.position = 'fixed';
        mirror.style.visibility = 'hidden';
        mirror.style.whiteSpace = 'pre-wrap';
        mirror.style.wordWrap = 'break-word';
        mirror.style.overflowWrap = 'break-word';
        mirror.style.font = styles.font;
        mirror.style.lineHeight = styles.lineHeight;
        mirror.style.letterSpacing = styles.letterSpacing;
        mirror.style.padding = styles.padding;
        mirror.style.border = styles.border;
        mirror.style.width = `${editorTextarea.clientWidth}px`;
        mirror.style.left = `${textareaRect.left}px`;
        mirror.style.top = `${textareaRect.top}px`;
        document.body.appendChild(mirror);

        const textBeforeCaret = editorTextarea.value.slice(0, editorTextarea.selectionStart);
        mirror.textContent = textBeforeCaret;
        const marker = document.createElement('span');
        marker.textContent = '|';
        mirror.appendChild(marker);
        const markerRect = marker.getBoundingClientRect();
        mirror.remove();

        return {
          left: Math.max(8, Math.min(window.innerWidth - 8, markerRect.left)),
          top: markerRect.top
        };
      }

      function hideSuggestionPanel() {
        suggestionMatches = [];
        suggestionContext = null;
        suggestionPanel.hidden = true;
        suggestionPanel.innerHTML = '';
      }

      function applySuggestion(word) {
        if (!suggestionContext || !word) return;
        const currentWord = editorTextarea.value.slice(suggestionContext.start, suggestionContext.end);
        const replacement = applyPreservedCase(word, currentWord) + ' ';
        editorTextarea.setRangeText(replacement, suggestionContext.start, suggestionContext.end, 'end');
        editorTextarea.dispatchEvent(new Event('input', { bubbles: true }));
        editorTextarea.focus();
        hideSuggestionPanel();
      }

      function removeSuggestionWord(word) {
        if (!word) return;
        const key = word.toLocaleLowerCase();
        state.customWords = (state.customWords || []).filter(item => item.toLocaleLowerCase() !== key);
        state.dictionary = (state.dictionary || []).filter(item => item.toLocaleLowerCase() !== key);
        state.removedWords = normalizeWordArray([...(state.removedWords || []), key])
          .map(item => item.toLocaleLowerCase());
        persistToStorage(true, 'Слово удалено из подсказок');
        updateSuggestionPanel();
      }

      function updateSuggestionPanel() {
        if (settingsOpen) {
          hideSuggestionPanel();
          return;
        }
        const context = getSuggestionContext();
        if (!context) {
          hideSuggestionPanel();
          return;
        }
        const query = context.query.toLocaleLowerCase();
        suggestionMatches = getAllDictionaryWords()
          .filter(word => word.toLocaleLowerCase().startsWith(query))
          .sort((a, b) => a.toLocaleLowerCase().localeCompare(b.toLocaleLowerCase(), 'ru'))
          .slice(0, 3);
        if (!suggestionMatches.length) {
          hideSuggestionPanel();
          return;
        }

        suggestionContext = context;
        suggestionPanel.innerHTML = '';
        suggestionMatches.forEach((word, index) => {
          const item = document.createElement('div');
          item.className = 'suggestion-item';
          item.setAttribute('role', 'option');

          const wordButton = document.createElement('button');
          wordButton.type = 'button';
          wordButton.className = 'suggestion-word-btn';
          wordButton.title = `Подставить (${index + 1})`;
          wordButton.textContent = `${index + 1}. ${applyPreservedCase(word, context.query)}`;
          wordButton.addEventListener('mousedown', event => event.preventDefault());
          wordButton.addEventListener('click', () => applySuggestion(word));

          const deleteButton = document.createElement('button');
          deleteButton.type = 'button';
          deleteButton.className = 'suggestion-delete-btn';
          deleteButton.title = `Удалить слово «${word}» из словаря`;
          deleteButton.setAttribute('aria-label', deleteButton.title);
          deleteButton.innerHTML = '<i class="fa-solid fa-trash" aria-hidden="true"></i>';
          deleteButton.addEventListener('mousedown', event => event.preventDefault());
          deleteButton.addEventListener('click', () => removeSuggestionWord(word));

          item.append(wordButton, deleteButton);
          suggestionPanel.appendChild(item);
        });
        suggestionPanel.hidden = false;

        const caret = getTextareaCaretPosition();
        requestAnimationFrame(() => {
          const panelWidth = suggestionPanel.offsetWidth;
          const panelHeight = suggestionPanel.offsetHeight;
          const left = Math.max(8, Math.min(window.innerWidth - panelWidth - 8, caret.left));
          const top = Math.max(8, caret.top - panelHeight - 5);
          suggestionPanel.style.left = `${left}px`;
          suggestionPanel.style.top = `${top}px`;
        });
      }

      function loadHistoryLists() {
        try {
          const changeStored = JSON.parse(localStorage.getItem(CHANGE_HISTORY_KEY) || 'null');
          const backupStored = JSON.parse(localStorage.getItem(BACKUP_HISTORY_KEY) || 'null');
          if (Array.isArray(changeStored)) state.changeHistory = changeStored.slice(0, 5);
          if (Array.isArray(backupStored)) state.backupHistory = backupStored.slice(0, 5);
        } catch (err) {
          console.error('Ошибка чтения истории:', err);
        }
      }

      function saveHistoryLists() {
        state.changeHistory = (state.changeHistory || []).slice(0, 5);
        state.backupHistory = (state.backupHistory || []).slice(0, 5);
        try {
          localStorage.setItem(CHANGE_HISTORY_KEY, JSON.stringify(state.changeHistory));
          localStorage.setItem(BACKUP_HISTORY_KEY, JSON.stringify(state.backupHistory));
        } catch (err) {
          console.error('Ошибка сохранения истории:', err);
        }
      }

      function addChangeHistory(oldContent, newContent) {
        const tab = getActiveTab();
        if (!tab) return;
        let prefix = 0;
        while (prefix < oldContent.length && prefix < newContent.length && oldContent[prefix] === newContent[prefix]) prefix++;
        let suffix = 0;
        while (suffix < oldContent.length - prefix && suffix < newContent.length - prefix &&
          oldContent[oldContent.length - 1 - suffix] === newContent[newContent.length - 1 - suffix]) suffix++;
        const oldLine = oldContent.slice(0, prefix).split('\n').length;
        const newLine = newContent.slice(0, prefix).split('\n').length;
        const line = Math.max(1, newLine || oldLine);
        const oldChanged = oldContent.slice(prefix, oldContent.length - suffix);
        const newChanged = newContent.slice(prefix, newContent.length - suffix);
        let action = 'изменение строки';
        if (!oldChanged && newChanged) action = 'добавление';
        if (oldChanged && !newChanged) action = 'удаление';
        const now = Date.now();
        const signature = `${tab.id}|${line}|${action}`;
        if (lastLineHistory.tabId === tab.id && lastLineHistory.line === line &&
          lastLineHistory.signature === signature && now - lastLineHistory.time < 1500) return;
        lastLineHistory = { tabId: tab.id, line, signature, time: now };
        state.changeHistory = [{
          date: new Date().toISOString(),
          tabName: tab.title,
          line,
          action
        }, ...(state.changeHistory || [])].slice(0, 5);
        saveHistoryLists();
        renderHistories();
      }

      function addBackupHistory(action, details = '') {
        state.backupHistory = [{
          date: new Date().toISOString(),
          action,
          details
        }, ...(state.backupHistory || [])].slice(0, 5);
        saveHistoryLists();
        renderHistories();
      }

      function renderHistories() {
        const formatDate = value => new Date(value).toLocaleString('ru-RU');
        changeHistoryList.innerHTML = (state.changeHistory || []).length
          ? state.changeHistory.map(entry =>
              `<div class="history-entry" title="${escapeAttribute(`${entry.tabName}, строка ${entry.line}, ${entry.action}`)}">${escapeHtml(formatDate(entry.date))}<br>${escapeHtml(entry.tabName)} — строка ${entry.line}: ${escapeHtml(entry.action)}</div>`
            ).join('')
          : '<div class="history-entry-empty">Нет изменений</div>';
        backupHistoryList.innerHTML = (state.backupHistory || []).length
          ? state.backupHistory.map(entry =>
              `<div class="history-entry" title="${escapeAttribute(`${entry.action}${entry.details ? ` — ${entry.details}` : ''}`)}">${escapeHtml(formatDate(entry.date))}<br>${escapeHtml(entry.action)}${entry.details ? ` — ${escapeHtml(entry.details)}` : ''}</div>`
            ).join('')
          : '<div class="history-entry-empty">Нет операций с резервными копиями</div>';
      }

      function cloneFormat(format, start = format.start, end = format.end) {
        return {
          id: generateId(),
          start,
          end,
          bold: format.bold === true,
          italic: format.italic === true,
          underline: format.underline === true,
          strike: format.strike === true,
          code: format.code === true,
          color: format.color || null,
          bg: format.bg || null,
          fontSize: Number.isFinite(format.fontSize) ? format.fontSize : null,
          fontFamily: typeof format.fontFamily === 'string' ? format.fontFamily : null
        };
      }

      function formatHasStyle(format) {
        return format.bold || format.italic || format.underline || format.strike ||
          format.code || Boolean(format.color) || Boolean(format.bg) ||
          Number.isFinite(format.fontSize) || Boolean(format.fontFamily);
      }

      function normalizeFormats(formats) {
        const sorted = formats
          .filter(format => Number.isInteger(format.start) && Number.isInteger(format.end) &&
            format.end > format.start && formatHasStyle(format))
          .sort((a, b) => a.start - b.start || a.end - b.end);
        const boundaries = new Set([0]);
        sorted.forEach(format => {
          boundaries.add(format.start);
          boundaries.add(format.end);
        });
        const points = Array.from(boundaries).sort((a, b) => a - b);
        const segments = [];
        for (let index = 0; index < points.length - 1; index++) {
          const start = points[index];
          const end = points[index + 1];
          if (end <= start) continue;
          const overlapping = sorted.filter(format => format.start < end && format.end > start);
          if (!overlapping.length) continue;
          const combined = {
            id: generateId(),
            start,
            end,
            bold: overlapping.some(format => format.bold),
            italic: overlapping.some(format => format.italic),
            underline: overlapping.some(format => format.underline),
            strike: overlapping.some(format => format.strike),
            code: overlapping.some(format => format.code),
            color: overlapping.find(format => format.color)?.color || null,
            bg: overlapping.find(format => format.bg)?.bg || null,
            fontSize: overlapping.find(format => Number.isFinite(format.fontSize))?.fontSize || null,
            fontFamily: overlapping.find(format => format.fontFamily)?.fontFamily || null
          };
          segments.push(combined);
        }
        const merged = [];
        segments.forEach(format => {
          const previous = merged[merged.length - 1];
          if (previous && previous.end === format.start &&
              previous.bold === format.bold && previous.italic === format.italic &&
              previous.underline === format.underline && previous.strike === format.strike &&
              previous.code === format.code && previous.color === format.color && previous.bg === format.bg &&
              previous.fontSize === format.fontSize && previous.fontFamily === format.fontFamily) {
            previous.end = format.end;
          } else {
            merged.push(format);
          }
        });
        return merged;
      }

      function applyRangeFormat(start, end, patch, clear = false) {
        const tab = getActiveTab();
        if (!tab || end <= start) return;
        const nextFormats = [];
        tab.formats.forEach(format => {
          if (format.end <= start || format.start >= end) {
            nextFormats.push(cloneFormat(format));
            return;
          }
          if (format.start < start) nextFormats.push(cloneFormat(format, format.start, start));
          if (format.end > end) nextFormats.push(cloneFormat(format, end, format.end));
        });
        if (!clear) {
          const boundaries = new Set([start, end]);
          tab.formats.forEach(format => {
            if (format.start > start && format.start < end) boundaries.add(format.start);
            if (format.end > start && format.end < end) boundaries.add(format.end);
          });
          const points = Array.from(boundaries).sort((a, b) => a - b);
          for (let index = 0; index < points.length - 1; index++) {
            const segmentStart = points[index];
            const segmentEnd = points[index + 1];
            const overlapping = tab.formats.filter(format =>
              format.start < segmentEnd && format.end > segmentStart
            );
            const range = {
              id: generateId(),
              start: segmentStart,
              end: segmentEnd,
              bold: overlapping.some(format => format.bold),
              italic: overlapping.some(format => format.italic),
              underline: overlapping.some(format => format.underline),
              strike: overlapping.some(format => format.strike),
              code: overlapping.some(format => format.code),
              color: overlapping.find(format => format.color)?.color || null,
              bg: overlapping.find(format => format.bg)?.bg || null,
              fontSize: overlapping.find(format => Number.isFinite(format.fontSize))?.fontSize || null,
              fontFamily: overlapping.find(format => format.fontFamily)?.fontFamily || null
            };
            Object.assign(range, patch);
            if (formatHasStyle(range)) nextFormats.push(range);
          }
        }
        tab.formats = normalizeFormats(nextFormats);
        editorTextarea.setSelectionRange(start, end);
        renderHighlightedContent();
        markDirty();
        persistToStorage(true, 'Форматирование сохранено');
        updateBubbleToolbar();
      }

      function toggleRangeFormat(property, selectionStart = editorTextarea.selectionStart, selectionEnd = editorTextarea.selectionEnd) {
        const start = selectionStart;
        const end = selectionEnd;
        if (end <= start) return;
        const tab = getActiveTab();
        let covered = true;
        for (let position = start; position < end; position++) {
          const format = tab.formats.find(item => item.start <= position && item.end > position);
          if (!format || !format[property]) {
            covered = false;
            break;
          }
        }
        applyRangeFormat(start, end, { [property]: !covered });
      }

      function updateFormatsAfterEdit(tab, previousContent, nextContent) {
        let prefix = 0;
        while (prefix < previousContent.length && prefix < nextContent.length &&
          previousContent[prefix] === nextContent[prefix]) prefix++;
        let suffix = 0;
        while (suffix < previousContent.length - prefix && suffix < nextContent.length - prefix &&
          previousContent[previousContent.length - 1 - suffix] === nextContent[nextContent.length - 1 - suffix]) suffix++;
        const oldChangeEnd = previousContent.length - suffix;
        const insertedLength = nextContent.length - suffix - prefix;
        const delta = nextContent.length - previousContent.length;

        tab.formats = tab.formats.map(format => {
          let start = format.start;
          let end = format.end;
          if (prefix === oldChangeEnd) {
            if (start >= prefix) start += delta;
            if (end >= prefix) end += delta;
          } else {
            if (start >= oldChangeEnd) start += delta;
            else if (start > prefix) start = prefix;

            if (end <= prefix) {
              // unchanged
            } else if (end >= oldChangeEnd) {
              end += delta;
            } else {
              end = prefix + insertedLength;
            }
          }
          return { ...format, start: Math.max(0, start), end: Math.max(0, end) };
        }).filter(format => format.end > format.start)
          .map(format => ({ ...format, end: Math.min(format.end, nextContent.length), start: Math.min(format.start, nextContent.length) }));
        tab.formats = normalizeFormats(tab.formats);
      }

      function positionBubbleToolbar() {
        if (bubbleToolbar.hidden) return;
        bubbleToolbar.style.left = '50%';
        bubbleToolbar.style.top = '50%';
        bubbleToolbar.style.bottom = 'auto';
        bubbleToolbar.style.transform = 'translate(-50%, -50%)';
      }

      function updateBubbleToolbar() {
        const start = editorTextarea.selectionStart;
        const end = editorTextarea.selectionEnd;
        if (settingsOpen || end <= start ||
          (document.activeElement !== editorTextarea && !bubbleToolbar.contains(document.activeElement))) {
          bubbleToolbar.hidden = true;
          return;
        }
        bubbleSelectionStart = start;
        bubbleSelectionEnd = end;
        bubbleToolbar.hidden = false;
        bubbleToolbar.style.left = '50%';
        bubbleToolbar.style.top = '50%';
        bubbleToolbar.style.bottom = 'auto';
        bubbleToolbar.style.transform = 'translate(-50%, -50%)';

        const tab = getActiveTab();
        bubbleToolbar.querySelectorAll('[data-format]').forEach(button => {
          const property = button.dataset.format;
          if (property === 'clear') {
            button.classList.remove('active');
            return;
          }
          const sample = tab.formats.find(format => format.start < end && format.end > start);
          button.classList.toggle('active', Boolean(sample && sample[property]));
        });
        const sample = tab.formats.find(format => format.start < end && format.end > start);
        selectedFontSizeInput.value = String(sample && Number.isFinite(sample.fontSize)
          ? sample.fontSize
          : editorFontSize);
        selectedFontFamilySelect.value = sample && sample.fontFamily
          ? sample.fontFamily
          : '';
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
        const ranges = [];
        const imagePattern = /\[\[image:([a-zA-Z0-9_-]+)\]\]/g;
        let imageMatch;
        while ((imageMatch = imagePattern.exec(text)) !== null) {
          const image = (tab.images || []).find(item => item.id === imageMatch[1]);
          if (image) {
            ranges.push({
              start: imageMatch.index,
              end: imagePattern.lastIndex,
              classes: ['inserted-image-marker'],
              image
            });
          }
        }
        const urls = new RegExp(urlPattern, 'gi');
        let match;
        while ((match = urls.exec(text)) !== null) {
          ranges.push({ start: match.index, end: urls.lastIndex, classes: ['hl-url'] });
        }
        if (anchors.length) {
          const namesPattern = anchors.map(anchor => escapeRegExp(anchor.name)).join('|');
          const anchorRegex = new RegExp(`(?:^|[\\s(\\[{"'«])@(?:${namesPattern})(?=$|[\\s.,!?:;)\\]}"'»])`, 'gi');
          while ((match = anchorRegex.exec(text)) !== null) {
            const token = match[0].startsWith('@') ? match[0] : match[0].slice(1);
            const start = match.index + match[0].length - token.length;
            const found = anchors.find(anchor => anchor.name.toLowerCase() === token.slice(1).toLowerCase());
            ranges.push({ start, end: start + token.length, classes: ['hl-anchor'].concat(found && !found.exists ? ['broken'] : []) });
          }
        }
        const topics = /(^|\n)([ \t]*#[\wа-яё-]+)/giu;
        while ((match = topics.exec(text)) !== null) {
          const start = match.index + match[1].length;
          ranges.push({ start, end: start + match[2].length, classes: ['hl-topic'] });
        }
        const dates = /\[\d{2}\.\d{2}\.\d{2} г\.\]/g;
        while ((match = dates.exec(text)) !== null) {
          ranges.push({ start: match.index, end: dates.lastIndex, classes: ['hl-date'] });
        }
        searchMatches.forEach((range, index) => {
          ranges.push({ start: range.start, end: range.end, classes: [index === currentSearchMatchIndex ? 'hl-search-current' : 'hl-search-match'] });
        });
        tab.formats.forEach(format => {
          ranges.push({ start: format.start, end: format.end, classes: [], format });
        });
        const boundaries = new Set([0, text.length]);
        ranges.forEach(range => {
          boundaries.add(range.start);
          boundaries.add(range.end);
        });
        const sorted = Array.from(boundaries).sort((a, b) => a - b);
        let resultHtml = '';
        for (let index = 0; index < sorted.length - 1; index++) {
          const start = sorted[index];
          const end = sorted[index + 1];
          if (end <= start) continue;
          const imageRange = ranges.find(range => range.image && range.start === start && range.end === end);
          if (imageRange) {
            const safeUrl = escapeAttribute(imageRange.image.url);
            resultHtml += `<span class="inserted-image-row"><img src="${safeUrl}" alt="Вставленное изображение" data-full-image="${safeUrl}" /></span>`;
            continue;
          }
          const classes = new Set();
          let style = '';
          ranges.filter(range => range.start <= start && range.end >= end)
            .forEach(range => {
              range.classes.forEach(className => classes.add(className));
              if (range.format) {
                if (range.format.bold) style += 'font-weight:700;';
                if (range.format.italic) style += 'font-style:italic;';
                if (range.format.underline || range.format.strike) {
                  const decorations = [
                    range.format.underline ? 'underline' : '',
                    range.format.strike ? 'line-through' : ''
                  ].filter(Boolean).join(' ');
                  style += `text-decoration-line:${decorations};`;
                }
                 if (range.format.code) style += 'font-family:Consolas,"Courier New",monospace;background:rgba(127,127,127,.14);box-shadow:0 0 0 1px rgba(127,127,127,.35);border-radius:3px;';
                if (range.format.fontSize) style += `font-size:${range.format.fontSize}px;`;
                if (range.format.fontFamily) style += `font-family:${range.format.fontFamily};`;
                if (range.format.color) style += `color:${range.format.color};`;
                if (range.format.bg) style += `background:${range.format.bg};`;
              }
            });
          const content = escapeHtml(text.slice(start, end));
          const styleAttr = style ? ` style="${style}"` : '';
          resultHtml += (classes.size || style) ? `<span${classes.size ? ` class="${Array.from(classes).join(' ')}"` : ''}${styleAttr}>${content}</span>` : content;
        }
        if (text.endsWith('\n')) resultHtml += ' ';
        editorBackdrop.innerHTML = resultHtml;
        syncEditorHeight();
      }

      function getSearchRanges(text, rawQuery) {
        if (!rawQuery) return [];
        if (rawQuery.startsWith('#')) {
          const query = rawQuery.slice(1).toLocaleLowerCase();
          const matches = [];
          const topics = /(^|\n)([ \t]*#[\wа-яё-]+)/giu;
          let topic;
          while ((topic = topics.exec(text)) !== null) {
            const start = topic.index + topic[1].length;
            const token = topic[2].trim();
            if (token.slice(1).toLocaleLowerCase().includes(query)) {
              const tokenStart = start + topic[2].indexOf('#');
              matches.push({ start: tokenStart, end: tokenStart + token.length });
            }
          }
          return matches;
        }
        const lowerText = text.toLocaleLowerCase();
        const lowerQuery = rawQuery.toLocaleLowerCase();
        const matches = [];
        let from = 0;
        while (from < text.length) {
          const index = lowerText.indexOf(lowerQuery, from);
          if (index < 0) break;
          matches.push({ start: index, end: index + rawQuery.length });
          from = index + Math.max(1, rawQuery.length);
        }
        return matches;
      }

      function refreshTabSearch() {
        searchMatches = getSearchRanges(editorTextarea.value, tabSearchInput.value.trim());
        currentSearchMatchIndex = Math.min(currentSearchMatchIndex, Math.max(0, searchMatches.length - 1));
        tabSearchCount.textContent = searchMatches.length ? `${currentSearchMatchIndex + 1} / ${searchMatches.length}` : '0 / 0';
        renderHighlightedContent();
      }

      function jumpToSearchMatch(direction = 1) {
        if (!searchMatches.length) return;
        currentSearchMatchIndex = (currentSearchMatchIndex + direction + searchMatches.length) % searchMatches.length;
        refreshTabSearch();
        const match = searchMatches[currentSearchMatchIndex];
        editorTextarea.focus();
        editorTextarea.setSelectionRange(match.start, match.end);
        updateCurrentLineHighlight();
        editorWrapper.scrollTo({ top: Math.max(0, currentLineHighlight.offsetTop - editorWrapper.clientHeight / 3), behavior: 'smooth' });
      }

      function replaceSearchMatch(match) {
        editorTextarea.setRangeText(tabReplaceInput.value, match.start, match.end, 'end');
        isApplyingSearchReplacement = true;
        try {
          editorTextarea.dispatchEvent(new Event('input', { bubbles: true }));
        } finally {
          isApplyingSearchReplacement = false;
        }
      }

      function replaceCurrentSearchMatch() {
        if (!searchMatches.length) {
          showToast('Нет совпадений для замены');
          return;
        }
        replaceSearchMatch(searchMatches[currentSearchMatchIndex]);
        showToast('Совпадение заменено', 'success');
      }

      function replaceAllSearchMatches() {
        if (!searchMatches.length) {
          showToast('Нет совпадений для замены');
          return;
        }
        const matches = [...searchMatches].reverse();
        matches.forEach(replaceSearchMatch);
        currentSearchMatchIndex = 0;
        refreshTabSearch();
        showToast(`Заменено совпадений: ${matches.length}`, 'success');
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
        const anchorRegexes = anchors.map(anchor => ({
          anchor,
          regex: new RegExp(`(^|[\\s(\\[{"'«])@${escapeRegExp(anchor.name)}(?=$|[\\s.,!?:;)\\]}"'»])`, 'gi')
        }));
        for (const entry of anchorRegexes) {
          let anchorMatch;
          while ((anchorMatch = entry.regex.exec(text)) !== null) {
            const start = anchorMatch.index + anchorMatch[1].length;
            const end = start + entry.anchor.name.length + 1;
            if (pos >= start && pos <= end) {
              if (!tab.anchors[entry.anchor.targetId]) {
                tab.anchors[entry.anchor.targetId] = entry.anchor.name;
              }
              showLinkActionBar(
                entry.anchor.exists ? `Вкладка: @${entry.anchor.name}` : `Вкладка удалена — создать заново: @${entry.anchor.name}`,
                () => navigateToTabById(entry.anchor.targetId, entry.anchor.name)
              );
              return;
            }
          }
        }

        const urlPattern = 'https?:\\/\\/[^\\s<>"\'()]+|www\\.[^\\s<>"\'()]+';
        const regex = new RegExp(urlPattern, 'gi');
        let match;
        while ((match = regex.exec(text)) !== null) {
          const start = match.index;
          const end = regex.lastIndex;
          if (pos >= start && pos <= end) {
            const rawUrl = match[0];
            const href = rawUrl.startsWith('http') ? rawUrl : 'https://' + rawUrl;
            showLinkActionBar(`Сайт: ${rawUrl}`, () => {
              window.open(href, '_blank', 'noopener,noreferrer');
            });
            return;
          }
        }

        hideLinkActionBar();
      }

      function showLinkActionBar(label, onClick) {
        currentTokenAction = onClick;
        linkActionLabel.textContent = label;
        linkActionGoBtn.textContent = label.startsWith('Вкладка удалена') ? 'Создать заново' : 'Перейти';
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
        let target = state.tabs.find(t => t.id === targetId);
        if (!target) {
          hideLinkActionBar();
          target = createNewTab(fallbackName || 'Вкладка');
          const replacementId = target.id;
          state.tabs.forEach(tab => {
            if (tab.anchors && Object.prototype.hasOwnProperty.call(tab.anchors, targetId)) {
              tab.anchors[replacementId] = tab.anchors[targetId] || fallbackName;
              delete tab.anchors[targetId];
            }
          });
          renderHighlightedContent();
          renderTabNavigator();
          markDirty();
          showToast(`Вкладка «${target.title}» создана заново`);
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
        if (rawQuery.startsWith('#')) {
          const query = rawQuery.slice(1).toLocaleLowerCase();
          const topic = /(^|\n)([ \t]*#[\wа-яё-]+)/giu;
          let found;
          while ((found = topic.exec(content)) !== null) {
            if (found[2].slice(found[2].indexOf('#') + 1).toLocaleLowerCase().includes(query)) {
              const start = found.index + found[1].length;
              return escapeHtml(content.slice(start, Math.min(content.length, start + 48)).replace(/\s+/g, ' '));
            }
          }
          return '';
        }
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
        const firstMatch = getSearchRanges(text, rawQuery)[0];
        if (!firstMatch) return;

        editorTextarea.focus();
        editorTextarea.setSelectionRange(firstMatch.start, firstMatch.end);
        updateCurrentLineHighlight();

        // Плавная прокрутка контейнера редактора к подсвеченной строке
        const targetTop = Math.max(0, currentLineHighlight.offsetTop - editorWrapper.clientHeight / 3);
        editorWrapper.scrollTo({ top: targetTop, behavior: 'smooth' });
      }

      function createSidebarTabItem(tab, rawFilter, contentMatch) {
        const item = document.createElement('div');
        item.className = 'sidebar-tab-item' + (tab.id === state.activeTabId ? ' active' : '');
        const matchCount = rawFilter
          ? getSearchRanges(tab.content, rawFilter).length + (tab.title.toLocaleLowerCase().includes(rawFilter.toLocaleLowerCase()) ? 1 : 0)
          : 0;
        const assignedLabels = tab.labelIds.map(getLabel).filter(Boolean);
        const visibleLabels = assignedLabels.slice(0, state.labelDisplayLimit);
        const labelsHtml = visibleLabels.map(label =>
          `<button type="button" class="sidebar-label-chip selected" data-label-id="${escapeAttribute(label.id)}" style="background-color:${normalizeLabelColor(label.color)}" title="Убрать ярлык «${escapeAttribute(label.name)}»">${escapeHtml(label.name)}</button>`
        ).join('');
        const hiddenLabelCount = assignedLabels.length - visibleLabels.length;
        const snippet = rawFilter && contentMatch ? buildContentSnippet(tab.content, rawFilter) : '';
        item.innerHTML = `
          <div class="sidebar-tab-row">
            <i class="fa-regular fa-floppy-disk sidebar-tab-icon"></i>
            <span class="sidebar-tab-name" title="${escapeAttribute(tab.title)}">${escapeHtml(tab.title)}</span>
            ${matchCount ? `<span class="sidebar-match-count" title="Совпадения">×${matchCount}</span>` : ''}
            ${hasUnsavedChanges && tab.id === state.activeTabId ? '<span class="sidebar-tab-dirty" title="Не сохранено"></span>' : ''}
            <button class="sidebar-tab-del" type="button" title="Закрыть вкладку" aria-label="Закрыть вкладку"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <div class="sidebar-tab-meta">
          <input type="text" class="sidebar-tab-number" inputmode="numeric" maxlength="2" value="${formatTabNumber(tab.number)}" aria-label="Порядковый номер вкладки" title="Порядковый номер вкладки" />
            ${labelsHtml}
            ${hiddenLabelCount ? `<span class="sidebar-label-overflow" title="Скрыто ярлыков: ${hiddenLabelCount}">+${hiddenLabelCount}</span>` : ''}
            <button type="button" class="sidebar-label-add" title="Добавить ярлык" aria-label="Добавить ярлык" aria-expanded="false">+</button>
            <span class="sidebar-tab-date">${formatShortDate(tab.createdAt)}</span>
          </div>
          ${snippet ? `<div class="sidebar-tab-snippet">${snippet}</div>` : ''}
        `;
        const numberInput = item.querySelector('.sidebar-tab-number');
        numberInput.addEventListener('click', event => event.stopPropagation());
        numberInput.addEventListener('change', event => {
          event.stopPropagation();
          const raw = numberInput.value.trim();
          const value = raw === '' ? NaN : Number(raw);
          if (!/^\d+$/.test(raw) || !Number.isInteger(value) || value < 1 || value > state.tabs.length) {
            numberInput.value = formatTabNumber(tab.number);
            showToast(`Введите номер от 01 до ${formatTabNumber(state.tabs.length)}`, 'error');
            return;
          }
          swapTabNumbers(tab, value);
          normalizeTabNumbers();
          markDirty();
          renderSidebarTabs();
          if (tab.id === state.activeTabId) activeTabNumberInput.value = formatTabNumber(tab.number);
        });
        item.addEventListener('click', event => {
          if (event.target.closest('.sidebar-tab-del, .sidebar-label-chip, .sidebar-label-add, .sidebar-label-menu')) return;
          switchTab(tab.id);
          closeMobileSidebar();
          if (rawFilter && contentMatch) requestAnimationFrame(() => highlightFirstSearchMatchInEditor(rawFilter));
        });
        item.querySelector('.sidebar-tab-del').addEventListener('click', event => {
          event.stopPropagation();
          deleteTab(tab.id);
        });
        item.querySelectorAll('.sidebar-label-chip').forEach(button => {
          button.addEventListener('click', event => {
            event.stopPropagation();
            const labelId = button.dataset.labelId;
            tab.labelIds = tab.labelIds.includes(labelId)
              ? tab.labelIds.filter(id => id !== labelId)
              : tab.labelIds.concat(labelId);
            markDirty();
            renderSidebarTabs();
          });
        });
        item.querySelector('.sidebar-label-add').addEventListener('click', event => {
          event.stopPropagation();
          const currentMenu = item.querySelector('.sidebar-label-menu');
          if (currentMenu) {
            currentMenu.remove();
            event.currentTarget.setAttribute('aria-expanded', 'false');
            return;
          }
          const menu = document.createElement('div');
          menu.className = 'sidebar-label-menu';
          if (!state.labels.length) {
            menu.textContent = 'Создайте ярлык в настройках';
          } else {
            state.labels.forEach(label => {
              const selected = tab.labelIds.includes(label.id);
              const option = document.createElement('button');
              option.type = 'button';
              option.className = selected ? 'selected' : '';
              option.textContent = `${selected ? '✓ ' : '+ '}${label.name}`;
              option.style.borderLeftColor = normalizeLabelColor(label.color);
              option.addEventListener('click', menuEvent => {
                menuEvent.stopPropagation();
                tab.labelIds = selected
                  ? tab.labelIds.filter(id => id !== label.id)
                  : tab.labelIds.concat(label.id);
                markDirty();
                renderSidebarTabs();
              });
              menu.appendChild(option);
            });
          }
          item.appendChild(menu);
          event.currentTarget.setAttribute('aria-expanded', 'true');
        });
        return item;
      }

      // Отрисовка списка вкладок в левой панели (фильтрация по названию и содержимому)
      function renderSidebarTabs() {
        const rawFilter = tabFilterInput.value.trim();
        const filter = rawFilter.toLowerCase();
        clearSearchBtn.classList.toggle('visible', rawFilter.length > 0);
        sidebarTabsList.innerHTML = '';
        const selectedLabelId = labelFilterSelect.value;
        const matchedEntries = state.tabs
          .map(tab => {
            if (!filter) {
              return { tab, titleMatch: true, contentMatch: false, snippetHtml: '' };
            }
            if (filter.startsWith('#')) {
              const contentMatch = getSearchRanges(tab.content, rawFilter).length > 0;
              return { tab, titleMatch: false, contentMatch, snippetHtml: contentMatch ? buildContentSnippet(tab.content, rawFilter) : '' };
            }
            const titleMatch = tab.title.toLowerCase().includes(filter);
            const contentMatch = tab.content.toLowerCase().includes(filter);
            const snippetHtml = (!titleMatch && contentMatch)
              ? buildContentSnippet(tab.content, rawFilter)
              : '';
            return { tab, titleMatch, contentMatch, snippetHtml };
          })
          .filter(entry => (entry.titleMatch || entry.contentMatch) && (!selectedLabelId || entry.tab.labelIds.includes(selectedLabelId)));

        matchedEntries.sort((a, b) => {
          if (tabSortSelect.value === 'title') return a.tab.title.localeCompare(b.tab.title, 'ru');
          if (tabSortSelect.value === 'updated') return new Date(b.tab.updatedAt) - new Date(a.tab.updatedAt);
          if (tabSortSelect.value === 'number') return a.tab.number - b.tab.number;
          return new Date(a.tab.createdAt) - new Date(b.tab.createdAt);
        });

        if (matchedEntries.length === 0) {
          sidebarTabsList.innerHTML = '<div class="sidebar-empty-search">Ничего не найдено</div>';
        }

        matchedEntries.forEach(({ tab, contentMatch }) => sidebarTabsList.appendChild(createSidebarTabItem(tab, rawFilter, contentMatch)));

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
        const recentIds = [];
        for (let index = state.navigationHistory.length - 1; index >= 0; index--) {
          const id = state.navigationHistory[index];
          if (id !== state.activeTabId && state.tabs.some(tab => tab.id === id) && !recentIds.includes(id)) recentIds.push(id);
          if (recentIds.length === 3) break;
        }
        recentTabsList.innerHTML = '';
        recentIds.forEach(id => {
          const tab = state.tabs.find(entry => entry.id === id);
          recentTabsList.appendChild(createSidebarTabItem(tab, '', false));
        });
        document.getElementById('recentTabsSection').hidden = recentIds.length === 0;
        renderLabelControls();
        updateHistoryButtons();
      }

      function switchTab(tabId, options = {}) {
        const target = state.tabs.find(t => t.id === tabId);
        if (!target) return;
        saveEditorLocation();
        if (!imageInsertPanel.hidden) closeImageInsertPanel();
        if (options.addHistory !== false) recordTabVisit(target.id);

        settingsOpen = false;
        settingsPanel.hidden = true;
        editorStage.hidden = false;
        activeTabTitleInput.readOnly = false;
        closeActiveTabBtn.hidden = false;
        insertAnchorBtn.hidden = false;
        settingsToggleBtn.classList.remove('active');
        settingsToggleBtn.setAttribute('aria-pressed', 'false');
        state.activeTabId = target.id;
        renderedTabId = target.id;
        notebookTitleInput.value = state.notebookTitle || 'Блокнот';
        document.title = `${notebookTitleInput.value} — Многовкладочный редактор`;
        activeTabTitleInput.value = target.title;
        activeTabTitleInput.title = target.title;
        activeTabNumberInput.value = formatTabNumber(target.number);
        editorTextarea.value = target.content;
        const targetScrollTop = target.scrollTop || 0;
        const cursorStart = Math.min(target.cursorStart || 0, target.content.length);
        const cursorEnd = Math.min(target.cursorEnd || cursorStart, target.content.length);
        editorTextarea.setSelectionRange(cursorStart, cursorEnd);
        searchMatches = [];
        currentSearchMatchIndex = 0;
        refreshTabSearch();

        closeMentionPopup();
        hideLinkActionBar();
        renderSidebarTabs();
        renderHighlightedContent();
        editorWrapper.scrollTop = targetScrollTop;
        updateCurrentLineHighlight();
        renderTabNavigator();
        updateBookmarkButton();
        updateHistoryButtons();
        editorStage.hidden = false;
        tabSearchToggleBtn.classList.toggle('active', !tabSearchPanel.hidden);
        navigatorToggleBtn.classList.toggle('active', !tabNavigator.hidden);
        document.querySelector('.editor-jump-controls').hidden = false;
        saveEditorLocation();
      }

      function renderLabelControls() {
        const selected = labelFilterSelect.value;
        labelFilterSelect.innerHTML = '<option value="">Все ярлыки</option>';
        state.labels.forEach(label => {
          const option = document.createElement('option');
          option.value = label.id;
          option.textContent = label.name;
          labelFilterSelect.appendChild(option);
        });
        if (state.labels.some(label => label.id === selected)) labelFilterSelect.value = selected;
      }

      function renderSettingsLabels() {
        settingsLabelsList.innerHTML = '';
        if (!state.labels.length) {
          settingsLabelsList.innerHTML = '<div class="settings-label-empty">Ярлыки пока не созданы</div>';
          return;
        }
        state.labels.forEach(label => {
          const row = document.createElement('div');
          row.className = 'settings-label-row';
          row.innerHTML = `
            <input type="color" value="${normalizeLabelColor(label.color)}" aria-label="Цвет ярлыка ${escapeAttribute(label.name)}" />
            <input type="text" value="${escapeAttribute(label.name)}" aria-label="Название ярлыка" />
            <button type="button" aria-label="Удалить ярлык ${escapeAttribute(label.name)}" title="Удалить ярлык"><i class="fa-solid fa-trash"></i></button>
          `;
          const [colorInput, nameInput, deleteButton] = row.querySelectorAll('input, button');
          colorInput.addEventListener('input', () => {
            label.color = colorInput.value;
            markDirty();
            renderSidebarTabs();
          });
          nameInput.addEventListener('change', () => {
            const name = nameInput.value.trim();
            if (!name) {
              nameInput.value = label.name;
              return;
            }
            label.name = name;
            markDirty();
            renderSidebarTabs();
            renderSettingsLabels();
            renderHistories();
          });
          deleteButton.addEventListener('click', () => {
            state.labels = state.labels.filter(entry => entry.id !== label.id);
            state.tabs.forEach(tab => { tab.labelIds = tab.labelIds.filter(id => id !== label.id); });
            markDirty();
            renderSidebarTabs();
            renderSettingsLabels();
          });
          settingsLabelsList.appendChild(row);
        });
      }

      function addLabel() {
        const name = newLabelNameInput.value.trim();
        if (!name) {
          newLabelNameInput.focus();
          return;
        }
        state.labels.push({
          id: 'label_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
          name,
          color: newLabelColorInput.value || '#0969da'
        });
        newLabelNameInput.value = '';
        markDirty();
        renderSidebarTabs();
        renderSettingsLabels();
      }

      function getTopicRanges(content) {
        const ranges = [];
        const regex = /(^|\n)([ \t]*#[\wа-яё-]+)/giu;
        let match;
        while ((match = regex.exec(content)) !== null) {
          const start = match.index + match[1].length;
          const token = match[2].trim();
          ranges.push({
            name: token.slice(1),
            start: start + match[2].indexOf('#'),
            lineIndex: content.slice(0, start).split('\n').length - 1
          });
        }
        return ranges;
      }

      function renderNavigatorList(container, entries, onClick) {
        container.innerHTML = '';
        if (!entries.length) {
          const empty = document.createElement('span');
          empty.className = 'settings-label-empty';
          empty.textContent = 'Нет элементов';
          container.appendChild(empty);
          return;
        }
        entries.forEach(entry => {
          const button = document.createElement('button');
          button.type = 'button';
          button.textContent = entry.title;
          button.title = entry.title;
          button.addEventListener('click', () => onClick(entry));
          container.appendChild(button);
        });
      }

      function jumpToPosition(position) {
        const safePosition = Math.max(0, Math.min(position, editorTextarea.value.length));
        editorTextarea.focus();
        editorTextarea.setSelectionRange(safePosition, safePosition);
        updateCurrentLineHighlight();
        editorWrapper.scrollTo({ top: Math.max(0, currentLineHighlight.offsetTop - editorWrapper.clientHeight / 3), behavior: 'smooth' });
        saveEditorLocation();
      }

      function renderTabNavigator() {
        const tab = getActiveTab();
        if (!tab) return;
        renderNavigatorList(navigatorBookmarks, tab.bookmarks.map(bookmark => ({
          title: `Строка ${bookmark.lineIndex + 1}`,
          position: getPositionForBookmark(bookmark, tab.content)
        })), entry => jumpToPosition(entry.position));
        renderNavigatorList(navigatorTopics, getTopicRanges(tab.content).map(topic => ({
          title: `#${topic.name}`,
          position: topic.start
        })), entry => jumpToPosition(entry.position));
        const incoming = state.tabs.filter(source => {
          if (source.id === tab.id) return false;
          const name = source.anchors && source.anchors[tab.id] ? source.anchors[tab.id] : tab.title;
          return Boolean(name && new RegExp(`(?:^|[\\s(\\[{"'«])@${escapeRegExp(name)}(?=$|[\\s.,!?:;)\\]}"'»])`, 'i').test(source.content));
        });
        renderNavigatorList(navigatorIncoming, incoming.map(source => ({ title: source.title, tabId: source.id })), entry => switchTab(entry.tabId));
      }

      function getPositionForBookmark(bookmark, content) {
        const lines = content.split('\n');
        const lineIndex = Math.min(bookmark.lineIndex || 0, lines.length - 1);
        let position = 0;
        for (let index = 0; index < lineIndex; index++) position += lines[index].length + 1;
        return position + Math.min(bookmark.charOffset || 0, lines[lineIndex].length);
      }

      function updateBookmarkButton() {
        const tab = getActiveTab();
        if (!tab) return;
        const currentLine = editorTextarea.value.slice(0, editorTextarea.selectionStart || 0).split('\n').length - 1;
        const active = tab.bookmarks.some(bookmark => bookmark.lineIndex === currentLine);
        bookmarkToggleBtn.classList.toggle('active', active);
        bookmarkToggleBtn.title = active ? 'Снять закладку с текущей строки (Ctrl+Shift+B)' : 'Поставить закладку на текущую строку (Ctrl+Shift+B)';
      }

      function toggleBookmark() {
        const tab = getActiveTab();
        const offset = editorTextarea.selectionStart || 0;
        const before = editorTextarea.value.slice(0, offset);
        const lineIndex = before.split('\n').length - 1;
        const lineStart = before.lastIndexOf('\n') + 1;
        const existing = tab.bookmarks.findIndex(bookmark => bookmark.lineIndex === lineIndex);
        if (existing >= 0) {
          tab.bookmarks.splice(existing, 1);
        } else {
          tab.bookmarks.push({
            id: generateId(),
            lineIndex,
            charOffset: offset - lineStart,
            offset
          });
        }
        tab.bookmarks.sort((a, b) => a.lineIndex - b.lineIndex);
        markDirty();
        renderTabNavigator();
        updateBookmarkButton();
      }

      function updateBookmarksAfterEdit(tab, previousContent, nextContent) {
        let prefix = 0;
        while (prefix < previousContent.length && prefix < nextContent.length && previousContent[prefix] === nextContent[prefix]) prefix++;
        let suffix = 0;
        while (suffix < previousContent.length - prefix && suffix < nextContent.length - prefix &&
          previousContent[previousContent.length - 1 - suffix] === nextContent[nextContent.length - 1 - suffix]) suffix++;
        const oldEnd = previousContent.length - suffix;
        const delta = nextContent.length - previousContent.length;
        tab.bookmarks.forEach(bookmark => {
          const oldPosition = Number.isFinite(bookmark.offset)
            ? bookmark.offset
            : getPositionForBookmark(bookmark, previousContent);
          const nextPosition = oldPosition <= prefix ? oldPosition : oldPosition >= oldEnd ? oldPosition + delta : prefix + (nextContent.length - prefix - suffix);
          const safePosition = Math.max(0, Math.min(nextPosition, nextContent.length));
          const before = nextContent.slice(0, safePosition);
          bookmark.offset = safePosition;
          bookmark.lineIndex = before.split('\n').length - 1;
          bookmark.charOffset = safePosition - (before.lastIndexOf('\n') + 1);
        });
      }

      function navigateHistory(direction) {
        let nextIndex = state.navigationIndex + direction;
        while (nextIndex >= 0 && nextIndex < state.navigationHistory.length) {
          const id = state.navigationHistory[nextIndex];
          if (state.tabs.some(tab => tab.id === id)) {
            state.navigationIndex = nextIndex;
            switchTab(id, { addHistory: false });
            return;
          }
          nextIndex += direction;
        }
      }

      function openSettings() {
        settingsOpen = true;
        settingsPanel.hidden = false;
        updateDictionaryCount();
        labelDisplayLimitInput.value = String(state.labelDisplayLimit);
        editorStage.hidden = true;
        document.querySelector('.editor-jump-controls').hidden = true;
        tabSearchPanel.hidden = true;
        tabNavigator.hidden = true;
        activeTabTitleInput.value = 'Настройки';
        activeTabTitleInput.readOnly = true;
        closeActiveTabBtn.hidden = true;
        insertAnchorBtn.hidden = true;
        settingsToggleBtn.classList.add('active');
        settingsToggleBtn.setAttribute('aria-pressed', 'true');
        closeMentionPopup();
        hideLinkActionBar();
        renderSettingsLabels();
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

        const newTab = makeTabRecord({
          id: generateId(),
          title,
          content: customContent,
          anchors: {},
          number: state.tabs.length + 1
        });

        state.tabs.push(newTab);
        switchTab(newTab.id);
        markDirty();
        closeMobileSidebar();
        activeTabTitleInput.focus();
        activeTabTitleInput.select();
        return newTab;
      }

      function deleteTab(tabId) {
        const closingTab = state.tabs.find(tab => tab.id === tabId);
        if (!closingTab) return;
        const confirmation = state.tabs.length <= 1
          ? `Закрыть последнюю вкладку «${closingTab.title}» и очистить её текст?`
          : `Закрыть вкладку «${closingTab.title}»?`;
        if (!window.confirm(confirmation)) return;

        if (state.tabs.length <= 1) {
          const onlyTab = makeTabRecord({
            id: generateId(),
            title: 'Вкладка',
            content: '',
            anchors: {}
          });
          state.tabs[0] = onlyTab;
          state.activeTabId = onlyTab.id;
          switchTab(onlyTab.id);
          markDirty();
          showToast('Содержимое последней вкладки очищено');
          return;
        }

        const idx = state.tabs.findIndex(t => t.id === tabId);
        if (idx === -1) return;

        const removedTitle = state.tabs[idx].title;
        state.tabs.splice(idx, 1);
        normalizeTabNumbers();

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
        activeTabTitleInput.title = newTitle;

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

      activeTabNumberInput.addEventListener('change', () => {
        const tab = getActiveTab();
        const raw = activeTabNumberInput.value.trim();
        const value = /^\d+$/.test(raw) ? Number(raw) : NaN;
        if (!Number.isInteger(value) || value < 1 || value > state.tabs.length) {
          activeTabNumberInput.value = formatTabNumber(tab.number);
          showToast(`Введите номер от 01 до ${formatTabNumber(state.tabs.length)}`, 'error');
          return;
        }
        swapTabNumbers(tab, value);
        normalizeTabNumbers();
        activeTabNumberInput.value = formatTabNumber(tab.number);
        markDirty();
        renderSidebarTabs();
      });

      notebookTitleInput.addEventListener('input', () => {
        const title = notebookTitleInput.value.trim();
        if (!title) return;
        state.notebookTitle = title;
        document.title = `${title} — Многовкладочный редактор`;
        markDirty();
      });

      notebookTitleInput.addEventListener('blur', () => {
        if (!notebookTitleInput.value.trim()) {
          notebookTitleInput.value = state.notebookTitle || 'Блокнот';
        }
      });

      window.addEventListener('pagehide', () => {
        saveEditorLocation();
        if (hasUnsavedChanges) {
          persistToStorage(true);
        } else {
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          } catch (err) {
            console.error('Ошибка сохранения позиции вкладки:', err);
          }
        }
      });

      function saveImageInsertionRange() {
        const tab = getActiveTab();
        if (!tab) return;
        const start = Math.min(editorTextarea.selectionStart || 0, tab.content.length);
        const end = Math.min(editorTextarea.selectionEnd || start, tab.content.length);
        imageInsertionRange = { tabId: tab.id, start, end };
      }

      function isValidImageUrl(url) {
        try {
          const parsed = new URL(url, window.location.href);
          return parsed.protocol === 'http:' || parsed.protocol === 'https:' || parsed.protocol === 'data:image/';
        } catch (err) {
          return false;
        }
      }

      function updateImagePreview() {
        const url = imageUrlInput.value.trim();
        imagePreview.hidden = true;
        imagePreview.removeAttribute('src');
        insertImageConfirmBtn.disabled = true;
        if (!url) {
          imagePreviewStatus.textContent = '';
          imagePreviewStatus.className = 'image-preview-status';
          return;
        }
        if (!isValidImageUrl(url)) {
          imagePreviewStatus.textContent = 'Введите корректную ссылку http(s)';
          imagePreviewStatus.className = 'image-preview-status error';
          return;
        }
        imagePreviewStatus.textContent = 'Проверка изображения...';
        imagePreviewStatus.className = 'image-preview-status';
        const tester = new Image();
        tester.onload = () => {
          if (imageUrlInput.value.trim() !== url) return;
          imagePreview.src = url;
          imagePreview.hidden = false;
          imagePreviewStatus.textContent = 'Изображение загружено';
          imagePreviewStatus.className = 'image-preview-status';
          insertImageConfirmBtn.disabled = false;
        };
        tester.onerror = () => {
          if (imageUrlInput.value.trim() !== url) return;
          imagePreview.hidden = true;
          imagePreviewStatus.textContent = 'Не удалось загрузить изображение';
          imagePreviewStatus.className = 'image-preview-status error';
          insertImageConfirmBtn.disabled = true;
        };
        tester.src = url;
      }

      function openImageInsertPanel() {
        saveImageInsertionRange();
        bubbleToolbar.hidden = true;
        imageUrlInput.value = '';
        imagePreview.hidden = true;
        imagePreview.removeAttribute('src');
        imagePreviewStatus.textContent = '';
        insertImageConfirmBtn.disabled = true;
        imageInsertPanel.hidden = false;
        requestAnimationFrame(() => imageUrlInput.focus());
      }

      function closeImageInsertPanel() {
        imageInsertPanel.hidden = true;
        imageUrlInput.value = '';
        imagePreview.hidden = true;
        imagePreview.removeAttribute('src');
        imagePreviewStatus.textContent = '';
        imagePreviewStatus.className = 'image-preview-status';
        insertImageConfirmBtn.disabled = true;
      }

      function insertImageFromUrl() {
        if (insertImageConfirmBtn.disabled) return;
        const url = imageUrlInput.value.trim();
        if (!imageInsertionRange || !isValidImageUrl(url)) return;
        const tab = state.tabs.find(item => item.id === imageInsertionRange.tabId);
        if (!tab) return;

        const oldContent = tab.content;
        const start = Math.min(imageInsertionRange.start, oldContent.length);
        const end = Math.min(imageInsertionRange.end, oldContent.length);
        const id = 'img_' + generateId();
        const marker = `[[image:${id}]]`;
        const prefix = start > 0 && oldContent[start - 1] !== '\n' ? '\n' : '';
        const suffix = end < oldContent.length && oldContent[end] !== '\n' ? '\n' : '';
        const nextContent = oldContent.slice(0, start) + prefix + marker + suffix + oldContent.slice(end);

        tab.images = Array.isArray(tab.images) ? tab.images : [];
        tab.images.push({ id, url });
        updateBookmarksAfterEdit(tab, oldContent, nextContent);
        updateFormatsAfterEdit(tab, oldContent, nextContent);
        tab.content = nextContent;

        if (state.activeTabId === tab.id) {
          editorTextarea.value = nextContent;
          const cursorPosition = start + prefix.length + marker.length;
          editorTextarea.setSelectionRange(cursorPosition, cursorPosition);
          renderHighlightedContent();
          updateCurrentLineHighlight();
          refreshTabSearch();
          renderTabNavigator();
          editorTextarea.focus();
          saveEditorLocation();
        }
        closeImageInsertPanel();
        markDirty();
        renderSidebarTabs();
      }

      insertImageBtn.addEventListener('pointerdown', saveImageInsertionRange);
      insertImageBtn.addEventListener('click', () => {
        if (!imageInsertPanel.hidden) {
          closeImageInsertPanel();
          editorTextarea.focus();
          return;
        }
        openImageInsertPanel();
      });
      imageUrlInput.addEventListener('input', updateImagePreview);
      imageUrlInput.addEventListener('paste', () => setTimeout(updateImagePreview, 0));
      imageUrlInput.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
          event.preventDefault();
          insertImageFromUrl();
        } else if (event.key === 'Escape') {
          event.preventDefault();
          closeImageInsertPanel();
          editorTextarea.focus();
        }
      });
      insertImageConfirmBtn.addEventListener('click', insertImageFromUrl);
      editorBackdrop.addEventListener('click', event => {
        const image = event.target.closest('[data-full-image]');
        if (!image) return;
        imageLightboxImage.src = image.dataset.fullImage;
        imageLightbox.hidden = false;
      });
      editorBackdrop.addEventListener('load', () => syncEditorHeight(), true);
      imageLightboxClose.addEventListener('click', () => {
        imageLightbox.hidden = true;
        imageLightboxImage.removeAttribute('src');
      });
      imageLightbox.addEventListener('click', event => {
        if (event.target === imageLightbox) {
          imageLightbox.hidden = true;
          imageLightboxImage.removeAttribute('src');
        }
      });

      // Обработчики редактора
      editorTextarea.addEventListener('input', () => {
        const activeTab = getActiveTab();
        const previousContent = activeTab.content;
        addChangeHistory(previousContent, editorTextarea.value);
        if (!isApplyingSearchReplacement && previousContent.length > 0 && editorTextarea.value.length === 0) {
          if (!window.confirm('Очистить весь текст текущего документа?')) {
            editorTextarea.value = previousContent;
            const restorePosition = Math.min(activeTab.cursorStart || 0, previousContent.length);
            editorTextarea.setSelectionRange(restorePosition, restorePosition);
            renderHighlightedContent();
            updateCurrentLineHighlight();
            updateBookmarkButton();
            return;
          }
          activeTab.bookmarks = [];
          activeTab.formats = [];
        } else {
          updateBookmarksAfterEdit(activeTab, previousContent, editorTextarea.value);
          updateFormatsAfterEdit(activeTab, previousContent, editorTextarea.value);
        }
        activeTab.content = editorTextarea.value;
        updateDictionaryCount();
        const remainingImageIds = new Set(Array.from(editorTextarea.value.matchAll(/\[\[image:([a-zA-Z0-9_-]+)\]\]/g), match => match[1]));
        activeTab.images = (activeTab.images || []).filter(image => remainingImageIds.has(image.id));
        renderHighlightedContent();
        updateCurrentLineHighlight();
        refreshTabSearch();
        updateBookmarkButton();
        renderTabNavigator();
        handleMentionAutocomplete();
        checkTokenAtCursor();
        updateSuggestionPanel();
        if (tabFilterInput.value.trim()) {
          renderSidebarTabs();
        }
        markDirty();
      });

      editorTextarea.addEventListener('click', () => {
        updateCurrentLineHighlight();
        updateBookmarkButton();
        saveEditorLocation();
        handleMentionAutocomplete();
        checkTokenAtCursor();
        updateSuggestionPanel();
      });

      editorTextarea.addEventListener('keyup', (e) => {
        if (['ArrowUp', 'ArrowDown', 'Enter', 'Escape'].includes(e.key) && mentionState.active) {
          return;
        }
        updateCurrentLineHighlight();
        updateBookmarkButton();
        saveEditorLocation();
        checkTokenAtCursor();
        updateSuggestionPanel();
      });
      editorTextarea.addEventListener('select', () => {
        updateBookmarkButton();
        saveEditorLocation();
        requestAnimationFrame(updateBubbleToolbar);
      });
      editorTextarea.addEventListener('mouseup', () => requestAnimationFrame(updateBubbleToolbar));
      editorTextarea.addEventListener('keyup', () => requestAnimationFrame(updateBubbleToolbar));
      editorTextarea.addEventListener('touchend', () => requestAnimationFrame(updateBubbleToolbar));
      editorTextarea.addEventListener('focus', () => requestAnimationFrame(updateBubbleToolbar));

      editorTextarea.addEventListener('keydown', (e) => {
        if (!e.ctrlKey && !e.metaKey && !e.altKey && suggestionMatches.length) {
          if (/^[1-3]$/.test(e.key)) {
            const index = Number(e.key) - 1;
            if (suggestionMatches[index]) {
              e.preventDefault();
              applySuggestion(suggestionMatches[index]);
              return;
            }
          }
          if (e.key === 'Tab' && suggestionMatches[0]) {
            e.preventDefault();
            applySuggestion(suggestionMatches[0]);
            return;
          }
        }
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
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'b') {
          e.preventDefault();
          toggleBookmark();
        }
        if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'b') {
          e.preventDefault();
          toggleRangeFormat('bold');
        }
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'i') {
          e.preventDefault();
          toggleRangeFormat('italic');
        }
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'u') {
          e.preventDefault();
          toggleRangeFormat('underline');
        }
        if (e.altKey && e.key === 'ArrowLeft') {
          e.preventDefault();
          navigateHistory(-1);
        }
        if (e.altKey && e.key === 'ArrowRight') {
          e.preventDefault();
          navigateHistory(1);
        }
      });

      manualSaveBtn.addEventListener('click', () => {
        persistToStorage(false, 'Сохранено вручную');
      });

      insertAnchorBtn.addEventListener('click', () => {
        editorTextarea.focus();
        const pos = editorTextarea.selectionStart;
        const text = editorTextarea.value;
        const activeTab = getActiveTab();
        const prefix = pos > 0 && !/[\s(\[{"'«]/.test(text[pos - 1]) ? ' @' : '@';
        editorTextarea.value = text.slice(0, pos) + prefix + text.slice(pos);
        updateFormatsAfterEdit(activeTab, text, editorTextarea.value);
        activeTab.content = editorTextarea.value;
        const newPos = pos + prefix.length;
        editorTextarea.setSelectionRange(newPos, newPos);
        handleMentionAutocomplete();
        renderHighlightedContent();
        updateCurrentLineHighlight();
      });

      insertTopicBtn.addEventListener('click', () => {
        editorTextarea.focus();
        const pos = editorTextarea.selectionStart;
        const text = editorTextarea.value;
        const activeTab = getActiveTab();
        const lineStart = text.lastIndexOf('\n', pos - 1) + 1;
        const prefix = pos === lineStart ? '#' : (pos > 0 && /[\s]/.test(text[pos - 1]) ? '#' : ' #');
        editorTextarea.value = text.slice(0, pos) + prefix + text.slice(pos);
        updateFormatsAfterEdit(activeTab, text, editorTextarea.value);
        const newPos = pos + prefix.length;
        editorTextarea.setSelectionRange(newPos, newPos);
        activeTab.content = editorTextarea.value;
        renderHighlightedContent();
        updateCurrentLineHighlight();
        markDirty();
      });

      insertDateBtn.addEventListener('click', () => {
        editorTextarea.focus();
        const now = new Date();
        const pad = value => String(value).padStart(2, '0');
        dateTokenPicker.value = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
        datePickerRange = null;
        const rect = editorTextarea.getBoundingClientRect();
        dateTokenPicker.style.left = `${Math.min(window.innerWidth - 198, Math.max(8, rect.left + 20))}px`;
        dateTokenPicker.style.top = `${Math.min(window.innerHeight - 42, Math.max(8, rect.top + 10))}px`;
        dateTokenPicker.classList.add('visible');
        if (typeof dateTokenPicker.showPicker === 'function') {
          dateTokenPicker.showPicker();
        } else {
          dateTokenPicker.focus();
        }
      });

      function getDateTokenAtPosition(position) {
        const text = editorTextarea.value;
        const regex = /(?:📅\s*)?\[\d{2}\.\d{2}\.\d{2} г\.\]/g;
        let match;
        while ((match = regex.exec(text)) !== null) {
          if (position >= match.index && position <= regex.lastIndex) {
            return { start: match.index, end: regex.lastIndex, text: match[0] };
          }
        }
        return null;
      }

      editorTextarea.addEventListener('click', () => {
        const range = getDateTokenAtPosition(editorTextarea.selectionStart);
        if (!range) {
          dateTokenPicker.classList.remove('visible');
          datePickerRange = null;
          return;
        }
        const match = range.text.match(/(\d{2})\.(\d{2})\.(\d{2})/);
        if (!match) return;
        dateTokenPicker.value = `${2000 + Number(match[3])}-${match[2]}-${match[1]}`;
        datePickerRange = range;
        const rect = editorTextarea.getBoundingClientRect();
        dateTokenPicker.style.left = `${Math.min(window.innerWidth - 198, Math.max(8, rect.left + 20))}px`;
        dateTokenPicker.style.top = `${Math.min(window.innerHeight - 42, Math.max(8, rect.top + 10))}px`;
        dateTokenPicker.classList.add('visible');
      });

      dateTokenPicker.addEventListener('change', () => {
        if (!dateTokenPicker.value) return;
        const [year, month, day] = dateTokenPicker.value.split('-');
        const token = `📅 [${day}.${month}.${year.slice(-2)} г.]`;
        const text = editorTextarea.value;
        const previousContent = text;
        const pos = datePickerRange ? datePickerRange.start : editorTextarea.selectionStart;
        const end = datePickerRange ? datePickerRange.end : pos;
        editorTextarea.value = text.slice(0, pos) + token + text.slice(end);
        addChangeHistory(previousContent, editorTextarea.value);
        const activeTab = getActiveTab();
        updateFormatsAfterEdit(activeTab, previousContent, editorTextarea.value);
        activeTab.content = editorTextarea.value;
        const nextPos = pos + token.length;
        editorTextarea.setSelectionRange(nextPos, nextPos);
        datePickerRange = null;
        dateTokenPicker.classList.remove('visible');
        renderHighlightedContent();
        markDirty();
        editorTextarea.focus();
      });

      bubbleToolbar.querySelectorAll('[data-format]').forEach(button => {
        button.addEventListener('click', () => {
          const format = button.dataset.format;
          const start = bubbleSelectionStart;
          const end = bubbleSelectionEnd;
          if (format === 'clear') {
            applyRangeFormat(start, end, {}, true);
          } else {
            toggleRangeFormat(format, start, end);
          }
        });
      });
      bubbleToolbar.addEventListener('mousedown', event => {
        if (!event.target.closest('input, select')) event.preventDefault();
      });
      function applySelectedFontSize(size) {
        const start = bubbleSelectionStart;
        const end = bubbleSelectionEnd;
        if (end <= start) return;
        const fontSize = Math.max(8, Math.min(72, Number.parseInt(size, 10) || editorFontSize));
        selectedFontSizeInput.value = String(fontSize);
        applyRangeFormat(start, end, { fontSize });
      }
      decreaseFontSizeBtn.addEventListener('click', () => {
        applySelectedFontSize(Number.parseInt(selectedFontSizeInput.value, 10) - 1);
      });
      increaseFontSizeBtn.addEventListener('click', () => {
        applySelectedFontSize(Number.parseInt(selectedFontSizeInput.value, 10) + 1);
      });
      selectedFontSizeInput.addEventListener('change', () => {
        applySelectedFontSize(selectedFontSizeInput.value);
      });
      selectedFontFamilySelect.addEventListener('change', () => {
        const start = bubbleSelectionStart;
        const end = bubbleSelectionEnd;
        if (end <= start) return;
        applyRangeFormat(start, end, {
          fontFamily: selectedFontFamilySelect.value || null
        });
      });
      bubbleToolbar.querySelectorAll('[data-color]').forEach(button => {
        button.addEventListener('click', () => {
          const start = bubbleSelectionStart;
          const end = bubbleSelectionEnd;
          const color = button.dataset.color === 'reset' ? null : button.dataset.color;
          applyRangeFormat(start, end, { color });
        });
      });
      bubbleToolbar.querySelectorAll('[data-bg]').forEach(button => {
        button.addEventListener('click', () => {
          const start = bubbleSelectionStart;
          const end = bubbleSelectionEnd;
          const bg = button.dataset.bg === 'reset' ? null : button.dataset.bg;
          applyRangeFormat(start, end, { bg });
        });
      });
      document.addEventListener('mousedown', event => {
        if (!bubbleToolbar.hidden && !bubbleToolbar.contains(event.target)) {
          bubbleToolbar.hidden = true;
        }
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
      tabSortSelect.addEventListener('change', renderSidebarTabs);
      labelFilterSelect.addEventListener('change', renderSidebarTabs);
      labelDisplayLimitInput.addEventListener('change', () => {
        const value = Number(labelDisplayLimitInput.value);
        if (!Number.isInteger(value) || value < 0 || value > 20) {
          labelDisplayLimitInput.value = String(state.labelDisplayLimit);
          return;
        }
        state.labelDisplayLimit = value;
        markDirty();
        renderSidebarTabs();
      });
      addLabelBtn.addEventListener('click', addLabel);
      newLabelNameInput.addEventListener('keydown', event => {
        if (event.key === 'Enter') addLabel();
      });
      tabSearchToggleBtn.addEventListener('click', () => {
        tabSearchPanel.hidden = !tabSearchPanel.hidden;
        tabSearchToggleBtn.classList.toggle('active', !tabSearchPanel.hidden);
        if (!tabSearchPanel.hidden) tabSearchInput.focus();
      });
      tabSearchInput.addEventListener('input', () => {
        currentSearchMatchIndex = 0;
        refreshTabSearch();
      });
      tabSearchInput.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
          event.preventDefault();
          jumpToSearchMatch(event.shiftKey ? -1 : 1);
        }
        if (event.key === 'Escape') {
          tabSearchInput.value = '';
          refreshTabSearch();
        }
      });
      tabSearchPrevBtn.addEventListener('click', () => jumpToSearchMatch(-1));
      tabSearchNextBtn.addEventListener('click', () => jumpToSearchMatch(1));
      replaceCurrentBtn.addEventListener('click', replaceCurrentSearchMatch);
      replaceAllBtn.addEventListener('click', replaceAllSearchMatches);
      tabReplaceInput.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
          event.preventDefault();
          replaceCurrentSearchMatch();
        }
      });
      saveDictionaryWordsBtn.addEventListener('click', () => {
        if (!window.confirm('Сохранить слова из текстового поля в словарь подсказок?')) return;
        const raw = dictionaryWordsInput.value || '';
        const words = raw.split(/[\s,]+/u).map(word => word.trim()).filter(Boolean);
        const existing = new Set();
        [...BASE_DICTIONARY_WORDS, ...getWordsFromNotebookText(), ...(state.dictionary || []), ...(state.customWords || [])]
          .forEach(word => existing.add(word.toLocaleLowerCase()));

        let added = 0;
        let duplicates = 0;
        const newWords = [];
        words.forEach(word => {
          const key = word.toLocaleLowerCase();
          if (existing.has(key)) {
            duplicates++;
            return;
          }
          existing.add(key);
          newWords.push(word);
          added++;
        });

        if (newWords.length) {
          state.customWords = normalizeWordArray([...(state.customWords || []), ...newWords]);
          state.dictionary = normalizeWordArray([...(state.dictionary || []), ...newWords]);
          const addedKeys = new Set(newWords.map(word => word.toLocaleLowerCase()));
          state.removedWords = (state.removedWords || []).filter(word => !addedKeys.has(word.toLocaleLowerCase()));
        }
        persistToStorage(true, 'Словарь подсказок обновлен');
        dictionaryStatus.textContent = `Добавлено: ${added}; пропущено как дубли: ${duplicates}`;
        updateDictionaryCount();
        if (!dictionaryWordsList.hidden) renderDictionaryWordsList();
        updateSuggestionPanel();
      });
      clearDictionaryWordsBtn.addEventListener('click', () => {
        if (!window.confirm('Очистить весь пользовательский словарь подсказок? Базовый словарь и слова из текста останутся.')) return;
        state.customWords = [];
        state.dictionary = [];
        dictionaryWordsInput.value = '';
        persistToStorage(true, 'Пользовательский словарь подсказок очищен');
        dictionaryStatus.textContent = 'Пользовательские слова очищены';
        updateDictionaryCount();
        if (!dictionaryWordsList.hidden) renderDictionaryWordsList();
        updateSuggestionPanel();
      });
      toggleDictionaryListBtn.addEventListener('click', () => {
        const shouldShow = dictionaryWordsList.hidden;
        if (shouldShow) renderDictionaryWordsList();
        dictionaryWordsList.hidden = !shouldShow;
        toggleDictionaryListBtn.setAttribute('aria-expanded', String(shouldShow));
        toggleDictionaryListBtn.innerHTML = shouldShow
          ? '<i class="fa-solid fa-list"></i> Скрыть список слов'
          : '<i class="fa-solid fa-list"></i> Показать список слов';
        dictionaryStatus.textContent = shouldShow
          ? `Показан список слов: ${getAllDictionaryWords().length}`
          : 'Список слов скрыт';
        if (shouldShow) {
          requestAnimationFrame(() => dictionaryWordsList.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
        }
      });
      backupReminderOkBtn.addEventListener('click', () => {
        backupReminder.hidden = true;
        downloadJsonBackup();
        showToast('Резервная копия блокнота сохранена', 'success');
        scheduleBackupReminder(BACKUP_REMINDER_DELAY_MS);
      });
      backupReminderLaterBtn.addEventListener('click', () => {
        backupReminder.hidden = true;
        scheduleBackupReminder(BACKUP_REMINDER_LATER_MS);
      });
      bookmarkToggleBtn.addEventListener('click', toggleBookmark);
      navigatorToggleBtn.addEventListener('click', () => {
        tabNavigator.hidden = !tabNavigator.hidden;
        navigatorToggleBtn.classList.toggle('active', !tabNavigator.hidden);
      });
      historyBackBtn.addEventListener('click', () => navigateHistory(-1));
      historyForwardBtn.addEventListener('click', () => navigateHistory(1));
      scrollTopBtn.addEventListener('click', () => editorWrapper.scrollTo({ top: 0, behavior: 'smooth' }));
      scrollBottomBtn.addEventListener('click', () => editorWrapper.scrollTo({ top: editorWrapper.scrollHeight, behavior: 'smooth' }));
      editorWrapper.addEventListener('scroll', saveEditorLocation, { passive: true });
      editorWrapper.addEventListener('scroll', updateSuggestionPanel, { passive: true });
      window.addEventListener('resize', updateSuggestionPanel);
      clearSearchBtn.addEventListener('click', () => {
        tabFilterInput.value = '';
        renderSidebarTabs();
        tabFilterInput.focus();
      });

      function openMobileSidebar() {
        sidebar.classList.add('open');
        mobileBackdrop.classList.add('visible');
        updateSidebarToggle();
      }

      function closeMobileSidebar() {
        sidebar.classList.remove('open');
        mobileBackdrop.classList.remove('visible');
        updateSidebarToggle();
      }

      function updateSidebarToggle() {
        const isMobile = window.matchMedia('(max-width: 768px)').matches;
        const isOpen = isMobile ? sidebar.classList.contains('open') : !sidebar.classList.contains('collapsed');
        const icon = openSidebarBtn.querySelector('i');
        icon.className = isMobile
          ? (isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars')
          : (isOpen ? 'fa-solid fa-chevron-left' : 'fa-solid fa-chevron-right');
        const title = isOpen ? 'Свернуть левую панель' : 'Развернуть левую панель';
        openSidebarBtn.title = title;
        openSidebarBtn.setAttribute('aria-label', title);
        openSidebarBtn.setAttribute('aria-expanded', String(isOpen));
      }

      function syncSidebarState() {
        if (window.matchMedia('(max-width: 768px)').matches) {
          sidebar.classList.remove('collapsed');
        } else {
          sidebar.classList.remove('open');
          mobileBackdrop.classList.remove('visible');
          sidebar.classList.toggle('collapsed', state.sidebarCollapsed);
        }
        updateSidebarToggle();
      }

      function toggleSidebar() {
        if (window.matchMedia('(max-width: 768px)').matches) {
          if (sidebar.classList.contains('open')) closeMobileSidebar();
          else openMobileSidebar();
          return;
        }
        state.sidebarCollapsed = !state.sidebarCollapsed;
        sidebar.classList.toggle('collapsed', state.sidebarCollapsed);
        updateSidebarToggle();
        persistToStorage(true, state.sidebarCollapsed ? 'Панель свернута' : 'Панель развернута');
      }

      openSidebarBtn.addEventListener('click', toggleSidebar);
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
        downloadJsonBackup();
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
            state.notebookTitle = typeof parsed.notebookTitle === 'string' && parsed.notebookTitle.trim()
              ? parsed.notebookTitle.trim()
              : 'Блокнот';
            notebookTitleInput.value = state.notebookTitle;
            document.title = `${state.notebookTitle} — Многовкладочный редактор`;
            state.theme = parsed.theme === 'dark' ? 'dark' : state.theme;
            state.tabs = parsed.tabs.map(makeTabRecord);
            normalizeTabNumbers();
            state.changeHistory = [...(Array.isArray(parsed.changeHistory) ? parsed.changeHistory : []), ...(state.changeHistory || [])].slice(0, 5);
            state.backupHistory = [...(state.backupHistory || []), ...(Array.isArray(parsed.backupHistory) ? parsed.backupHistory : [])].slice(0, 5);
            state.labels = Array.isArray(parsed.labels) ? parsed.labels.filter(label =>
              label && typeof label.id === 'string' && typeof label.name === 'string'
            ) : [];
            state.labelDisplayLimit = Number.isInteger(parsed.labelDisplayLimit)
              ? Math.max(0, Math.min(20, parsed.labelDisplayLimit))
              : 2;
            state.sidebarCollapsed = parsed.sidebarCollapsed === true;
            state.activeTabId = state.tabs.some(t => t.id === parsed.activeTabId)
              ? parsed.activeTabId
              : state.tabs[0].id;
            state.navigationHistory = [state.activeTabId];
            state.navigationIndex = 0;
            syncSidebarState();

            applyTheme(state.theme);
            switchTab(state.activeTabId);
            addBackupHistory('Импорт JSON', `${file.name}, ${state.tabs.length} вкладок`);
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
        addBackupHistory('Экспорт TXT', `${safeName}.txt`);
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
          addBackupHistory('Импорт TXT', file.name);
          persistToStorage(false, `Импортирован файл «${tabName}.txt»`);
        };
        reader.readAsText(file, 'utf-8');
      });

      window.addEventListener('resize', () => {
        syncSidebarState();
        syncEditorHeight();
        updateCurrentLineHighlight();
      });

      clearChangeHistoryBtn.addEventListener('click', () => {
        state.changeHistory = [];
        saveHistoryLists();
        renderHistories();
        showToast('История изменений очищена');
      });

      clearBackupHistoryBtn.addEventListener('click', () => {
        state.backupHistory = [];
        saveHistoryLists();
        renderHistories();
        showToast('История бэкапов очищена');
      });

      // Запуск приложения
      editorFontSize = loadEditorFontSize();
      applyEditorFontSize();
      loadState();
      mergeDictionaryFromStorage();
      loadHistoryLists();
      normalizeTabNumbers();
      syncSidebarState();
      applyTheme(state.theme);
      renderLastSavedInfo();
      renderHistories();
      switchTab(state.activeTabId);
    })();
  