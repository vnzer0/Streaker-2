/* ============================
   Streaker - Task Tracker App
   ============================ */

// ---- SHOP ITEM CATALOG ----
const SHOP_CATALOG = {
    furniture: [
        { id: 'f_plant1', name: 'Potted Fern', icon: '\u{1F33F}', price: 30, position: { bottom: '35%', left: '10%' } },
        { id: 'f_lamp1', name: 'Floor Lamp', icon: '\u{1F4A1}', price: 40, position: { bottom: '35%', right: '8%' } },
        { id: 'f_books1', name: 'Book Stack', icon: '\u{1F4DA}', price: 25, position: { bottom: '35%', left: '25%' } },
        { id: 'f_cactus', name: 'Cactus', icon: '\u{1F335}', price: 20, position: { bottom: '35%', right: '25%' } },
        { id: 'f_candle', name: 'Candle', icon: '\u{1F56F}\uFE0F', price: 15, position: { bottom: '60%', left: '15%' } },
        { id: 'f_painting', name: 'Wall Painting', icon: '\u{1F5BC}\uFE0F', price: 50, position: { top: '10%', left: '20%' } },
        { id: 'f_clock', name: 'Wall Clock', icon: '\u{1F570}\uFE0F', price: 35, position: { top: '8%', right: '15%' } },
        { id: 'f_guitar', name: 'Guitar', icon: '\u{1F3B8}', price: 60, position: { bottom: '35%', right: '40%' } },
        { id: 'f_tv', name: 'Television', icon: '\u{1F4FA}', price: 80, position: { bottom: '50%', left: '38%' } },
        { id: 'f_couch', name: 'Cozy Couch', icon: '\u{1F6CB}\uFE0F', price: 100, position: { bottom: '33%', left: '55%' } },
        { id: 'f_cat', name: 'Pet Cat', icon: '\u{1F408}', price: 120, position: { bottom: '36%', left: '70%' } },
        { id: 'f_dog', name: 'Pet Dog', icon: '\u{1F415}', price: 120, position: { bottom: '36%', right: '35%' } },
        { id: 'f_flower', name: 'Sunflower', icon: '\u{1F33B}', price: 20, position: { bottom: '35%', left: '5%' } },
        { id: 'f_globe', name: 'Globe', icon: '\u{1F30D}', price: 45, position: { bottom: '55%', right: '10%' } },
        { id: 'f_star', name: 'Star Light', icon: '\u{2B50}', price: 55, position: { top: '5%', left: '50%' } },
        { id: 'f_rug', name: 'Cozy Rug', icon: '\u{1F9F6}', price: 40, position: { bottom: '22%', left: '35%' } },
    ],
    wallpaper: [
        { id: 'w_purple', name: 'Deep Purple', price: 50, colors: ['#4a4068', '#3a3058'] },
        { id: 'w_forest', name: 'Forest Green', price: 50, colors: ['#2a5040', '#1a4030'] },
        { id: 'w_ocean', name: 'Ocean Blue', price: 50, colors: ['#2a4068', '#1a3058'] },
        { id: 'w_sunset', name: 'Sunset Orange', price: 60, colors: ['#684a40', '#583a30'] },
        { id: 'w_rose', name: 'Dusty Rose', price: 60, colors: ['#604050', '#503040'] },
        { id: 'w_midnight', name: 'Midnight', price: 70, colors: ['#1a1a30', '#101020'] },
        { id: 'w_cream', name: 'Cream', price: 55, colors: ['#686058', '#585048'] },
        { id: 'w_sky', name: 'Clear Sky', price: 65, colors: ['#4070a0', '#305880'] },
    ],
    flooring: [
        { id: 'fl_wood', name: 'Classic Wood', price: 50, colors: ['#5a4838', '#4a3828'] },
        { id: 'fl_dark', name: 'Dark Wood', price: 55, colors: ['#3a2818', '#2a1808'] },
        { id: 'fl_light', name: 'Light Oak', price: 55, colors: ['#8a7858', '#7a6848'] },
        { id: 'fl_stone', name: 'Stone Tile', price: 60, colors: ['#585860', '#484850'] },
        { id: 'fl_carpet', name: 'Soft Carpet', price: 65, colors: ['#5a4858', '#4a3848'] },
        { id: 'fl_bamboo', name: 'Bamboo', price: 60, colors: ['#7a7048', '#6a6038'] },
    ],
    clothing: [
        { id: 'c_shirt_red', name: 'Red Shirt', icon: '\u{1F534}', price: 30, type: 'torso', color: '#d05050' },
        { id: 'c_shirt_green', name: 'Green Shirt', icon: '\u{1F7E2}', price: 30, type: 'torso', color: '#50a060' },
        { id: 'c_shirt_purple', name: 'Purple Shirt', icon: '\u{1F7E3}', price: 30, type: 'torso', color: '#8060c0' },
        { id: 'c_shirt_orange', name: 'Orange Shirt', icon: '\u{1F7E0}', price: 30, type: 'torso', color: '#e08030' },
        { id: 'c_shirt_pink', name: 'Pink Shirt', icon: '\u{1F7E3}', price: 35, type: 'torso', color: '#d070a0' },
        { id: 'c_shirt_black', name: 'Black Shirt', icon: '\u{26AB}', price: 40, type: 'torso', color: '#303030' },
        { id: 'c_pants_blue', name: 'Blue Jeans', icon: '\u{1F535}', price: 30, type: 'legs', color: '#4060a0' },
        { id: 'c_pants_black', name: 'Black Pants', icon: '\u{26AB}', price: 35, type: 'legs', color: '#2a2a35' },
        { id: 'c_pants_brown', name: 'Brown Pants', icon: '\u{1F7E4}', price: 30, type: 'legs', color: '#6a5040' },
        { id: 'c_pants_green', name: 'Green Pants', icon: '\u{1F7E2}', price: 30, type: 'legs', color: '#406048' },
        { id: 'c_hat_crown', name: 'Crown', icon: '\u{1F451}', price: 100, type: 'hat' },
        { id: 'c_hat_top', name: 'Top Hat', icon: '\u{1F3A9}', price: 80, type: 'hat' },
        { id: 'c_hat_cap', name: 'Baseball Cap', icon: '\u{1F9E2}', price: 40, type: 'hat' },
        { id: 'c_hat_flower', name: 'Flower Crown', icon: '\u{1F338}', price: 50, type: 'hat' },
        { id: 'c_glasses', name: 'Cool Glasses', icon: '\u{1F576}\uFE0F', price: 45, type: 'accessory' },
    ],
};

// ---- DEFAULT STATE ----
function getDefaultState() {
    return {
        coins: 0,
        totalPointsEarned: 0,
        streak: 0,
        lastCompletionDate: null,
        tasks: [],
        ownedItems: [],
        equippedItems: {
            wallpaper: null,
            flooring: null,
            furniture: [],
            torso: null,
            legs: null,
            hat: null,
            accessory: null,
        },
        taskHistory: {},
    };
}

// ---- LOAD / SAVE STATE ----
let state = loadState();

function loadState() {
    try {
        const saved = localStorage.getItem('streaker_state');
        if (saved) {
            const parsed = JSON.parse(saved);
            const defaults = getDefaultState();
            // Merge with defaults to handle new fields
            return { ...defaults, ...parsed, equippedItems: { ...defaults.equippedItems, ...parsed.equippedItems } };
        }
    } catch (e) {
        console.error('Failed to load state:', e);
    }
    return getDefaultState();
}

function saveState() {
    try {
        localStorage.setItem('streaker_state', JSON.stringify(state));
    } catch (e) {
        console.error('Failed to save state:', e);
    }
}

// ---- UTILITY ----
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }

function todayStr() {
    return new Date().toISOString().slice(0, 10);
}

function showToast(msg) {
    const toast = $('#toast');
    toast.textContent = msg;
    toast.classList.remove('hidden');
    toast.classList.add('show');
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.classList.add('hidden'), 300);
    }, 2000);
}

function coinBurst(x, y, amount) {
    const el = document.createElement('div');
    el.className = 'coin-burst';
    el.textContent = `+${amount}`;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 900);
}

function generateId() {
    return 'task_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

// ---- STREAK LOGIC ----
function updateStreak() {
    const today = todayStr();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().slice(0, 10);

    if (!state.lastCompletionDate) {
        // No tasks ever completed
        state.streak = 0;
        return;
    }

    if (state.lastCompletionDate === today) {
        // Already completed something today, streak is fine
        return;
    }

    if (state.lastCompletionDate === yesterdayStr) {
        // Last completion was yesterday, streak preserved but not incremented
        // until they complete a task today
        return;
    }

    // More than 1 day gap - streak broken
    state.streak = 0;
}

function onTaskCompleted() {
    const today = todayStr();
    if (state.lastCompletionDate !== today) {
        // First completion of the day
        if (state.lastCompletionDate) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().slice(0, 10);
            if (state.lastCompletionDate === yesterdayStr) {
                state.streak += 1;
            } else {
                state.streak = 1;
            }
        } else {
            state.streak = 1;
        }
        state.lastCompletionDate = today;
    }
}

// ---- TASK COMPLETION TRACKING ----
function getTodayTaskCompletions() {
    const today = todayStr();
    return state.taskHistory[today] || [];
}

function markTaskCompletedToday(taskId) {
    const today = todayStr();
    if (!state.taskHistory[today]) {
        state.taskHistory[today] = [];
    }
    if (!state.taskHistory[today].includes(taskId)) {
        state.taskHistory[today].push(taskId);
    }
}

function unmarkTaskCompletedToday(taskId) {
    const today = todayStr();
    if (state.taskHistory[today]) {
        state.taskHistory[today] = state.taskHistory[today].filter(id => id !== taskId);
    }
}

function isTaskCompletedToday(taskId) {
    return getTodayTaskCompletions().includes(taskId);
}

// ---- TASKS SHOULD SHOW TODAY ----
function shouldShowTaskToday(task) {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday
    switch (task.repeat) {
        case 'daily': return true;
        case 'weekdays': return day >= 1 && day <= 5;
        case 'weekly': {
            // Show if not completed this week
            const weekStart = new Date(now);
            weekStart.setDate(now.getDate() - now.getDay());
            weekStart.setHours(0, 0, 0, 0);
            // Check if completed any day this week
            for (let d = new Date(weekStart); d <= now; d.setDate(d.getDate() + 1)) {
                const dStr = d.toISOString().slice(0, 10);
                if (state.taskHistory[dStr] && state.taskHistory[dStr].includes(task.id)) {
                    return true; // Show it but it'll appear completed
                }
            }
            return true;
        }
        case 'once': return true;
        default: return true;
    }
}

// ---- NAVIGATION ----
$$('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        $$('.nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        $$('.tab-content').forEach(t => t.classList.remove('active'));
        $(`#tab-${btn.dataset.tab}`).classList.add('active');
        renderCurrentTab(btn.dataset.tab);
    });
});

function renderCurrentTab(tab) {
    switch (tab) {
        case 'home': renderHome(); break;
        case 'tasks': renderTasks(); break;
        case 'shop': renderShop(); break;
        case 'inventory': renderInventory(); break;
    }
}

// ---- RENDER: TOP BAR ----
function renderTopBar() {
    $('#coin-display').textContent = state.coins;
    $('#streak-count').textContent = state.streak;
}

// ============================
// HOME TAB
// ============================
function renderHome() {
    renderTopBar();
    renderRoom();
    renderHomeStats();
}

function renderRoom() {
    // Apply wallpaper
    const wall = $('#room-wall');
    if (state.equippedItems.wallpaper) {
        const wp = SHOP_CATALOG.wallpaper.find(w => w.id === state.equippedItems.wallpaper);
        if (wp) {
            wall.style.background = `linear-gradient(180deg, ${wp.colors[0]}, ${wp.colors[1]})`;
        }
    } else {
        wall.style.background = '';
    }

    // Apply flooring
    const floor = $('#room-floor');
    if (state.equippedItems.flooring) {
        const fl = SHOP_CATALOG.flooring.find(f => f.id === state.equippedItems.flooring);
        if (fl) {
            floor.style.background = `linear-gradient(180deg, ${fl.colors[0]}, ${fl.colors[1]})`;
        }
    } else {
        floor.style.background = '';
    }

    // Render furniture
    const furnitureLayer = $('#furniture-layer');
    furnitureLayer.innerHTML = '';
    (state.equippedItems.furniture || []).forEach(fId => {
        const item = SHOP_CATALOG.furniture.find(f => f.id === fId);
        if (item) {
            const el = document.createElement('div');
            el.className = 'furniture-item';
            el.textContent = item.icon;
            Object.entries(item.position).forEach(([prop, val]) => {
                el.style[prop] = val;
            });
            furnitureLayer.appendChild(el);
        }
    });

    // Render character clothing
    const torso = $('#char-torso');
    if (state.equippedItems.torso) {
        const shirt = SHOP_CATALOG.clothing.find(c => c.id === state.equippedItems.torso);
        if (shirt) {
            torso.style.background = shirt.color;
            torso.style.boxShadow = `inset -4px -4px 0 ${adjustBrightness(shirt.color, -20)}`;
        }
    } else {
        torso.style.background = '#60a0e0';
        torso.style.boxShadow = 'inset -4px -4px 0 #5090d0';
    }

    const legs = $$('.char-leg');
    if (state.equippedItems.legs) {
        const pants = SHOP_CATALOG.clothing.find(c => c.id === state.equippedItems.legs);
        if (pants) {
            legs.forEach(leg => {
                leg.style.background = pants.color;
                leg.style.boxShadow = `inset -2px -2px 0 ${adjustBrightness(pants.color, -20)}`;
            });
        }
    } else {
        legs.forEach(leg => {
            leg.style.background = '#4a5080';
            leg.style.boxShadow = 'inset -2px -2px 0 #3a4070';
        });
    }

    // Hat
    let hatEl = document.getElementById('char-hat');
    if (state.equippedItems.hat) {
        const hat = SHOP_CATALOG.clothing.find(c => c.id === state.equippedItems.hat);
        if (hat) {
            if (!hatEl) {
                hatEl = document.createElement('div');
                hatEl.id = 'char-hat';
                $('#char-head').appendChild(hatEl);
            }
            hatEl.textContent = hat.icon;
            hatEl.style.display = '';
        }
    } else if (hatEl) {
        hatEl.style.display = 'none';
    }

    // Accessory (glasses, etc.) - show on face
    let accEl = document.getElementById('char-accessory');
    if (state.equippedItems.accessory) {
        const acc = SHOP_CATALOG.clothing.find(c => c.id === state.equippedItems.accessory);
        if (acc) {
            if (!accEl) {
                accEl = document.createElement('div');
                accEl.id = 'char-accessory';
                accEl.style.cssText = 'position:absolute;top:12px;left:50%;transform:translateX(-50%);font-size:1.2rem;z-index:20;';
                $('#char-head').appendChild(accEl);
            }
            accEl.textContent = acc.icon;
            accEl.style.display = '';
        }
    } else if (accEl) {
        accEl.style.display = 'none';
    }
}

function renderHomeStats() {
    const todayTasks = state.tasks.filter(t => shouldShowTaskToday(t));
    const completedToday = todayTasks.filter(t => isTaskCompletedToday(t.id));

    const pct = todayTasks.length > 0 ? (completedToday.length / todayTasks.length * 100) : 0;
    $('#daily-progress').style.width = pct + '%';
    $('#daily-progress-text').textContent = `${completedToday.length} / ${todayTasks.length} tasks`;
    $('#home-streak').textContent = state.streak + (state.streak === 1 ? ' day' : ' days');
    $('#total-points').textContent = state.totalPointsEarned;
}

function adjustBrightness(hex, amount) {
    hex = hex.replace('#', '');
    const r = Math.max(0, Math.min(255, parseInt(hex.slice(0, 2), 16) + amount));
    const g = Math.max(0, Math.min(255, parseInt(hex.slice(2, 4), 16) + amount));
    const b = Math.max(0, Math.min(255, parseInt(hex.slice(4, 6), 16) + amount));
    return `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`;
}

// ============================
// TASKS TAB
// ============================
let editingTaskId = null;
let selectedPoints = 15;

function renderTasks() {
    renderTopBar();
    const list = $('#task-list');

    const todayTasks = state.tasks.filter(t => shouldShowTaskToday(t));

    if (todayTasks.length === 0) {
        list.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">\u{1F4CB}</div>
                <div class="empty-state-text">No tasks yet. Tap "+ New Task" to get started!</div>
            </div>
        `;
        return;
    }

    list.innerHTML = '';
    todayTasks.forEach(task => {
        const done = isTaskCompletedToday(task.id);
        const el = document.createElement('div');
        el.className = 'task-item' + (done ? ' completed' : '');
        el.innerHTML = `
            <button class="task-check" data-id="${task.id}">${done ? '\u2713' : ''}</button>
            <div class="task-info">
                <div class="task-name">${escapeHtml(task.name)}</div>
                <div class="task-meta">
                    <span class="task-category cat-${task.category}">${task.category}</span>
                    <span class="task-points">\u25C9 ${task.points}</span>
                </div>
            </div>
            <div class="task-actions">
                <button class="task-action-btn edit" data-id="${task.id}" title="Edit">\u270E</button>
                <button class="task-action-btn delete" data-id="${task.id}" title="Delete">\u2715</button>
            </div>
        `;
        list.appendChild(el);
    });

    // Event listeners
    list.querySelectorAll('.task-check').forEach(btn => {
        btn.addEventListener('click', (e) => toggleTaskComplete(e, btn.dataset.id));
    });
    list.querySelectorAll('.task-action-btn.edit').forEach(btn => {
        btn.addEventListener('click', () => openEditTask(btn.dataset.id));
    });
    list.querySelectorAll('.task-action-btn.delete').forEach(btn => {
        btn.addEventListener('click', () => confirmDeleteTask(btn.dataset.id));
    });
}

function toggleTaskComplete(e, taskId) {
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return;

    if (isTaskCompletedToday(taskId)) {
        // Undo completion
        unmarkTaskCompletedToday(taskId);
        state.coins -= task.points;
        state.totalPointsEarned -= task.points;
        if (state.coins < 0) state.coins = 0;
        if (state.totalPointsEarned < 0) state.totalPointsEarned = 0;
        showToast('Task uncompleted');
    } else {
        // Complete task
        markTaskCompletedToday(taskId);
        state.coins += task.points;
        state.totalPointsEarned += task.points;
        onTaskCompleted();

        // Remove one-time tasks after completion
        if (task.repeat === 'once') {
            task._completedOnce = true;
        }

        // Coin burst animation
        const rect = e.target.getBoundingClientRect();
        coinBurst(rect.left + rect.width / 2, rect.top, task.points);
        showToast(`+${task.points} coins!`);
    }

    saveState();
    renderTasks();
    renderTopBar();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ---- TASK MODAL ----
$('#add-task-btn').addEventListener('click', () => openAddTask());

function openAddTask() {
    editingTaskId = null;
    selectedPoints = 15;
    $('#modal-title').textContent = 'New Task';
    $('#task-name-input').value = '';
    $('#task-category-input').value = 'health';
    $('#task-repeat-input').value = 'daily';
    updatePointsButtons();
    $('#task-modal').classList.remove('hidden');
    $('#task-name-input').focus();
}

function openEditTask(taskId) {
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return;
    editingTaskId = taskId;
    selectedPoints = task.points;
    $('#modal-title').textContent = 'Edit Task';
    $('#task-name-input').value = task.name;
    $('#task-category-input').value = task.category;
    $('#task-repeat-input').value = task.repeat;
    updatePointsButtons();
    $('#task-modal').classList.remove('hidden');
    $('#task-name-input').focus();
}

function closeModal() {
    $('#task-modal').classList.add('hidden');
    editingTaskId = null;
}

$('#modal-cancel').addEventListener('click', closeModal);
$('#task-modal .modal-backdrop').addEventListener('click', closeModal);

$$('.points-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        selectedPoints = parseInt(btn.dataset.points);
        updatePointsButtons();
    });
});

function updatePointsButtons() {
    $$('.points-btn').forEach(btn => {
        btn.classList.toggle('selected', parseInt(btn.dataset.points) === selectedPoints);
    });
}

$('#modal-save').addEventListener('click', () => {
    const name = $('#task-name-input').value.trim();
    if (!name) {
        showToast('Please enter a task name');
        return;
    }

    if (editingTaskId) {
        const task = state.tasks.find(t => t.id === editingTaskId);
        if (task) {
            task.name = name;
            task.points = selectedPoints;
            task.category = $('#task-category-input').value;
            task.repeat = $('#task-repeat-input').value;
        }
    } else {
        state.tasks.push({
            id: generateId(),
            name,
            points: selectedPoints,
            category: $('#task-category-input').value,
            repeat: $('#task-repeat-input').value,
            createdAt: todayStr(),
        });
    }

    saveState();
    closeModal();
    renderTasks();
    showToast(editingTaskId ? 'Task updated' : 'Task created');
});

// Handle Enter key in modal
$('#task-name-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        $('#modal-save').click();
    }
});

// ---- DELETE TASK ----
function confirmDeleteTask(taskId) {
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return;

    const dialog = document.createElement('div');
    dialog.className = 'confirm-dialog';
    dialog.innerHTML = `
        <div class="modal-backdrop"></div>
        <div class="modal-content">
            <p>Delete "<strong>${escapeHtml(task.name)}</strong>"?</p>
            <div class="modal-actions">
                <button class="btn-secondary" id="confirm-no">Cancel</button>
                <button class="btn-primary" id="confirm-yes" style="background:var(--red)">Delete</button>
            </div>
        </div>
    `;
    document.body.appendChild(dialog);

    dialog.querySelector('#confirm-yes').addEventListener('click', () => {
        state.tasks = state.tasks.filter(t => t.id !== taskId);
        // Clean up history
        Object.keys(state.taskHistory).forEach(date => {
            state.taskHistory[date] = state.taskHistory[date].filter(id => id !== taskId);
        });
        saveState();
        dialog.remove();
        renderTasks();
        showToast('Task deleted');
    });

    dialog.querySelector('#confirm-no').addEventListener('click', () => dialog.remove());
    dialog.querySelector('.modal-backdrop').addEventListener('click', () => dialog.remove());
}

// ============================
// SHOP TAB
// ============================
let currentShopCategory = 'furniture';

$$('.shop-cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        $$('.shop-cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentShopCategory = btn.dataset.shopCat;
        renderShopItems();
    });
});

function renderShop() {
    renderTopBar();
    $('#shop-coin-display').textContent = state.coins;
    renderShopItems();
}

function renderShopItems() {
    const container = $('#shop-items');
    const items = SHOP_CATALOG[currentShopCategory] || [];

    container.innerHTML = '';
    items.forEach(item => {
        const owned = state.ownedItems.includes(item.id);
        const el = document.createElement('div');
        el.className = 'shop-item' + (owned ? ' owned' : '');

        let preview = '';
        if (item.icon) {
            preview = `<div class="item-preview">${item.icon}</div>`;
        } else if (item.colors) {
            preview = `<div class="item-preview" style="width:50px;height:50px;margin:0 auto 8px;border-radius:8px;background:linear-gradient(135deg,${item.colors[0]},${item.colors[1]})"></div>`;
        } else if (item.color) {
            preview = `<div class="item-preview" style="width:50px;height:50px;margin:0 auto 8px;border-radius:8px;background:${item.color}"></div>`;
        }

        el.innerHTML = `
            ${preview}
            <div class="item-name">${item.name}</div>
            ${owned
                ? '<div class="item-owned-label">Owned</div>'
                : `<div class="item-price">${item.price}</div>`
            }
        `;

        if (!owned) {
            el.addEventListener('click', () => buyItem(item));
        }

        container.appendChild(el);
    });
}

function buyItem(item) {
    if (state.coins < item.price) {
        showToast('Not enough coins!');
        return;
    }
    if (state.ownedItems.includes(item.id)) return;

    state.coins -= item.price;
    state.ownedItems.push(item.id);

    // Auto-equip if nothing equipped in that slot
    autoEquip(item);

    saveState();
    renderShop();
    renderTopBar();
    showToast(`Bought ${item.name}!`);
}

function autoEquip(item) {
    // Determine category
    if (SHOP_CATALOG.furniture.find(f => f.id === item.id)) {
        state.equippedItems.furniture.push(item.id);
    } else if (SHOP_CATALOG.wallpaper.find(w => w.id === item.id)) {
        if (!state.equippedItems.wallpaper) state.equippedItems.wallpaper = item.id;
    } else if (SHOP_CATALOG.flooring.find(f => f.id === item.id)) {
        if (!state.equippedItems.flooring) state.equippedItems.flooring = item.id;
    } else if (item.type) {
        if (!state.equippedItems[item.type]) state.equippedItems[item.type] = item.id;
    }
}

// ============================
// INVENTORY TAB
// ============================
let currentInvCategory = 'furniture';

$$('.inv-cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        $$('.inv-cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentInvCategory = btn.dataset.invCat;
        renderInventoryItems();
    });
});

function renderInventory() {
    renderTopBar();
    renderInventoryItems();
}

function renderInventoryItems() {
    const container = $('#inventory-items');
    const allItems = SHOP_CATALOG[currentInvCategory] || [];
    const ownedInCategory = allItems.filter(item => state.ownedItems.includes(item.id));

    if (ownedInCategory.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column:1/-1">
                <div class="empty-state-icon">\u{1F4E6}</div>
                <div class="empty-state-text">Nothing here yet. Visit the shop!</div>
            </div>
        `;
        return;
    }

    container.innerHTML = '';
    ownedInCategory.forEach(item => {
        const equipped = isEquipped(item);
        const el = document.createElement('div');
        el.className = 'inventory-item' + (equipped ? ' equipped' : '');

        let preview = '';
        if (item.icon) {
            preview = `<div class="item-preview">${item.icon}</div>`;
        } else if (item.colors) {
            preview = `<div class="item-preview" style="width:50px;height:50px;margin:0 auto 8px;border-radius:8px;background:linear-gradient(135deg,${item.colors[0]},${item.colors[1]})"></div>`;
        } else if (item.color) {
            preview = `<div class="item-preview" style="width:50px;height:50px;margin:0 auto 8px;border-radius:8px;background:${item.color}"></div>`;
        }

        el.innerHTML = `
            ${preview}
            <div class="item-name">${item.name}</div>
            <div class="item-equip-label ${equipped ? 'active' : 'inactive'}">
                ${equipped ? 'Equipped' : 'Tap to equip'}
            </div>
        `;

        el.addEventListener('click', () => toggleEquip(item));
        container.appendChild(el);
    });
}

function isEquipped(item) {
    if (SHOP_CATALOG.furniture.find(f => f.id === item.id)) {
        return (state.equippedItems.furniture || []).includes(item.id);
    }
    if (SHOP_CATALOG.wallpaper.find(w => w.id === item.id)) {
        return state.equippedItems.wallpaper === item.id;
    }
    if (SHOP_CATALOG.flooring.find(f => f.id === item.id)) {
        return state.equippedItems.flooring === item.id;
    }
    if (item.type) {
        return state.equippedItems[item.type] === item.id;
    }
    return false;
}

function toggleEquip(item) {
    if (SHOP_CATALOG.furniture.find(f => f.id === item.id)) {
        const idx = state.equippedItems.furniture.indexOf(item.id);
        if (idx >= 0) {
            state.equippedItems.furniture.splice(idx, 1);
            showToast(`Removed ${item.name}`);
        } else {
            state.equippedItems.furniture.push(item.id);
            showToast(`Placed ${item.name}`);
        }
    } else if (SHOP_CATALOG.wallpaper.find(w => w.id === item.id)) {
        if (state.equippedItems.wallpaper === item.id) {
            state.equippedItems.wallpaper = null;
            showToast('Wallpaper removed');
        } else {
            state.equippedItems.wallpaper = item.id;
            showToast(`Applied ${item.name}`);
        }
    } else if (SHOP_CATALOG.flooring.find(f => f.id === item.id)) {
        if (state.equippedItems.flooring === item.id) {
            state.equippedItems.flooring = null;
            showToast('Flooring removed');
        } else {
            state.equippedItems.flooring = item.id;
            showToast(`Applied ${item.name}`);
        }
    } else if (item.type) {
        if (state.equippedItems[item.type] === item.id) {
            state.equippedItems[item.type] = null;
            showToast(`Unequipped ${item.name}`);
        } else {
            state.equippedItems[item.type] = item.id;
            showToast(`Equipped ${item.name}`);
        }
    }

    saveState();
    renderInventoryItems();
}

// ============================
// CLEANUP OLD HISTORY
// ============================
function cleanupOldHistory() {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 30);
    const cutoffStr = cutoff.toISOString().slice(0, 10);

    Object.keys(state.taskHistory).forEach(date => {
        if (date < cutoffStr) {
            delete state.taskHistory[date];
        }
    });
}

// ============================
// INIT
// ============================
function init() {
    updateStreak();
    cleanupOldHistory();
    saveState();
    renderHome();
    renderTopBar();
}

init();
