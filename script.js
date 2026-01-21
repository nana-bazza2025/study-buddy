document.addEventListener('DOMContentLoaded', () => {
    // --- Data & State ---
    const appState = {
        profile: JSON.parse(localStorage.getItem('sb_profile')) || null,
        tasks: JSON.parse(localStorage.getItem('sb_tasks')) || [],
        badges: JSON.parse(localStorage.getItem('sb_badges')) || [],
        goals: JSON.parse(localStorage.getItem('sb_goals')) || [],
        flashcards: JSON.parse(localStorage.getItem('sb_flashcards')) || []
    };

    // --- Pomodoro State ---
    let pomoSeconds = 1500;
    let pomoInterval = null;
    let pomoMode = 'study';

    function updateTheme() {
        if (appState.profile) {
            if (appState.profile.gender === 'Girl') {
                document.body.classList.add('theme-girl');
                document.body.classList.remove('theme-boy');
            } else if (appState.profile.gender === 'Boy') {
                document.body.classList.add('theme-boy');
                document.body.classList.remove('theme-girl');
            } else {
                document.body.classList.remove('theme-girl', 'theme-boy');
            }
        } else {
            document.body.classList.remove('theme-girl', 'theme-boy');
        }
    }

    // Initial Theme Apply
    updateTheme();

    // --- Badge System Data (20 Badges) ---
    const badgesData = {
        'badge-early-bird': { name: "Early Bird 🐣", emoji: "🐣", desc: "First login before 8 AM! The worm didn't stand a chance." },
        'badge-night-owl': { name: "Night Owl 🦉", emoji: "🦉", desc: "Studying after 10 PM. Who needs sleep when you have knowledge?" },
        'badge-task-crusher': { name: "Task Crusher 🔨", emoji: "🔨", desc: "Completed your first task. Crush 'em all!" },
        'badge-goal-getter': { name: "Goal Getter 🎯", emoji: "🎯", desc: "Set your first big goal. Aim high!" },
        'badge-fire': { name: "On Fire! 🔥", emoji: "🔥", desc: "Completed 5 tasks. You're unstoppable!" },
        'badge-zen': { name: "Zen Master 🧘", emoji: "🧘", desc: "Used breathing exercises. Peace is power." },
        'badge-scholar': { name: "Mega Scholar 📚", emoji: "📚", desc: "Added 5 study materials. Building that library!" },
        'badge-streak': { name: "Iron Will 🛡️", emoji: "🛡️", desc: "Logged in on a streak! Consistency is key." },
        'badge-flash': { name: "Flash Learner ⚡", emoji: "⚡", desc: "Created your first flashcard. Light speed!" },
        'badge-pomo': { name: "Focus Titan 🧠", emoji: "🧠", desc: "Completed a Pomodoro session. Titan-level focus." },
        'badge-mood': { name: "Emotion Ninja 🌈", emoji: "🌈", desc: "Checked in on your mood. Mental health matters!" },
        'badge-journal': { name: "Deep Thinker ✍️", emoji: "✍️", desc: "Wrote your first journal entry. Soul searching!" },
        'badge-science': { name: "Lab Rat 🔬", emoji: "🔬", desc: "Explored Science pathways. To the moon!" },
        'badge-art': { name: "Da Vinci 🎨", emoji: "🎨", desc: "Explored Art pathways. Masterpiece in progress." },
        'badge-commerce': { name: "CEO Mindset 💰", emoji: "💰", desc: "Explored Commerce pathways. Big business vibes." },
        'badge-uni': { name: "Uni Bound 🏛️", emoji: "🏛️", desc: "Checked out university links. Future looks bright!" },
        'badge-self-care': { name: "Spa Day 🧸", emoji: "🧸", desc: "Spent time in Downtime. Recharge those batteries." },
        'badge-deen': { name: "Barakah seeker 🕌", emoji: "🕌", desc: "Found peace in Deen for Me. Blessings incoming." },
        'badge-buddy': { name: "Buddy's Bestie 🧸", emoji: "🧸", desc: "Activated your Study Toy Buddy. Friends forever!" },
        'badge-legend': { name: "Ultimate Legend ⭐", emoji: "⭐", desc: "Earned 10 badges! You are a Study Buddy god." }
    };

    function renderBadges() {
        const container = document.getElementById('badges-container');
        if (!container) return;
        container.innerHTML = '';

        Object.keys(badgesData).forEach(id => {
            const b = badgesData[id];
            const unlocked = appState.badges.includes(id);
            const div = document.createElement('div');
            div.className = `badge ${unlocked ? 'unlocked' : 'locked'}`;
            div.innerHTML = `
                <span>${unlocked ? b.emoji : '🔒'}</span>
                <p>${b.name}</p>
            `;
            if (unlocked) {
                div.onclick = () => {
                    alert(`${b.name}: ${b.desc}`);
                };
            }
            container.appendChild(div);
        });
    }

    window.unlockBadge = function (id) {
        if (!badgesData[id]) return;
        if (appState.badges.includes(id)) return;

        appState.badges.push(id);
        localStorage.setItem('sb_badges', JSON.stringify(appState.badges));

        // Show Celebration
        const overlay = document.getElementById('badge-celebration');
        const box = document.getElementById('celebration-box');
        const emoji = document.getElementById('celebration-emoji');
        const name = document.getElementById('celebration-name');
        const desc = document.getElementById('celebration-desc');

        emoji.innerText = badgesData[id].emoji;
        name.innerText = badgesData[id].name;
        desc.innerText = badgesData[id].desc;

        overlay.style.display = 'flex';
        setTimeout(() => {
            box.style.transform = 'scale(1)';
        }, 10);

        renderBadges();

        // Check for Legend Badge
        if (appState.badges.length >= 10 && !appState.badges.includes('badge-legend')) {
            setTimeout(() => unlockBadge('badge-legend'), 4000);
        }
    };

    window.closeCelebration = function () {
        const overlay = document.getElementById('badge-celebration');
        const box = document.getElementById('celebration-box');
        box.style.transform = 'scale(0)';
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 400);
    };

    // Initialize Badges
    renderBadges();

    // Check for Time-based badges
    if (appState.profile) {
        unlockBadge('badge-streak');
    }
    const hour = new Date().getHours();
    if (hour < 8) unlockBadge('badge-early-bird');
    if (hour >= 22) unlockBadge('badge-night-owl');

    // --- Components & UI References ---
    const ui = {
        // Sections
        welcomeNest: document.getElementById('welcome-nest'),
        profileCard: document.getElementById('profile-card'),

        // Navigation
        hamburgerBtn: document.getElementById('hamburger-btn'),
        sideMenu: document.getElementById('side-menu'),
        closeMenuBtn: document.getElementById('close-menu-btn'),
        menuOverlay: document.getElementById('menu-overlay'),
        navLinks: document.querySelectorAll('.nav-link'),
        sections: document.querySelectorAll('section'),

        // Profile
        profileForm: document.getElementById('profile-form'),
        profileView: document.getElementById('profile-view'),
        avatarContainer: document.getElementById('avatar-container'),
        selectedAvatarInput: document.getElementById('selected-avatar'),
        headerGreeting: document.getElementById('header-greeting'),
        profileAvatarDisplay: document.getElementById('profile-avatar-display'),
        profileNicknameDisplay: document.getElementById('profile-nickname-display'),
        editProfileBtn: document.getElementById('edit-profile-btn'),

        // Quotes Widgets
        motivationalList: document.getElementById('motivational-quotes-list'),
        islamicList: document.getElementById('islamic-quotes-list'),

        // Breathing (New)
        breathBubble: document.getElementById('breathing-bubble'),
        breathText: document.getElementById('breath-text'),
        breathBtns: document.querySelectorAll('.breath-btn'),

        // Stretches (New)
        stretchBtns: document.querySelectorAll('.stretch-btn'),
        stretchName: document.getElementById('stretch-name'),
        stretchTimer: document.getElementById('stretch-timer'),
        silhouette: document.getElementById('silhouette-container'),

        // Chat (removed old ones as we want to wipe but keeping if they exist in html, wait I wiped them in HTML)
        // Keeping only what's in HTML now.
        // chatHistory: document.getElementById('chat-history'),
        // chatInput: document.getElementById('chat-input'),
        // chatSendBtn: document.getElementById('chat-send-btn'),

        // Tasks
        todoList: document.getElementById('todo-list'),
        newTaskInput: document.getElementById('new-task-input'),
        addTaskBtn: document.getElementById('add-task-btn'),
        taskDateInput: document.getElementById('task-date-input'),
        taskTimeInput: document.getElementById('task-time-input'),

        // Reminders
        reminderWidget: document.getElementById('reminder-widget'),
        reminderList: document.getElementById('reminder-list'),

        // Badges
        badgesContainer: document.getElementById('badges-container'),

        // Goals
        goalsList: document.getElementById('goals-list'),
        addGoalBtn: document.getElementById('add-goal-btn')
    };

    // --- 9. Enhanced Task & Reminder Logic ---
    function hasReminder(task) {
        return task.date && task.time && !task.completed;
    }

    function formatDateTime(dateStr, timeStr) {
        if (!dateStr || !timeStr) return '';
        const d = new Date(`${dateStr}T${timeStr}`);
        return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
    }

    function renderReminders() {
        if (!ui.reminderWidget || !ui.reminderList) return;

        const activeReminders = appState.tasks.filter(t => hasReminder(t));

        ui.reminderList.innerHTML = '';
        if (activeReminders.length > 0) {
            ui.reminderWidget.classList.add('active');
            activeReminders.forEach(task => {
                const item = document.createElement('div');
                item.className = 'reminder-item';

                const label = document.createElement('div');
                label.innerHTML = `<strong>${task.text}</strong><br><span style="font-size:0.8rem">${formatDateTime(task.date, task.time)}</span>`;

                const check = document.createElement('input');
                check.type = 'checkbox';
                check.className = 'reminder-checkbox';
                check.title = 'Mark done to dismiss';
                check.addEventListener('change', () => {
                    task.completed = true;
                    saveTasks();
                    renderTasks();
                    renderReminders();
                    alert('Great job! Task completed!');
                    unlockBadge('badge-task-crusher');
                });

                item.appendChild(label);
                item.appendChild(check);
                ui.reminderList.appendChild(item);
            });
        } else {
            ui.reminderWidget.classList.remove('active');
        }
    }

    // 6. Tasks Logic (Updated)
    if (ui.todoList) {
        function saveTasks() {
            localStorage.setItem('sb_tasks', JSON.stringify(appState.tasks));
        }

        function addTask() {
            const text = ui.newTaskInput.value.trim();
            const date = ui.taskDateInput ? ui.taskDateInput.value : '';
            const time = ui.taskTimeInput ? ui.taskTimeInput.value : '';

            if (text) {
                appState.tasks.push({
                    text,
                    completed: false,
                    date,
                    time
                });

                ui.newTaskInput.value = '';
                if (ui.taskDateInput) ui.taskDateInput.value = '';
                if (ui.taskTimeInput) ui.taskTimeInput.value = '';

                saveTasks();
                renderTasks();
                renderReminders();
            }
        }

        function renderTasks() {
            ui.todoList.innerHTML = '';
            const bulletinList = document.getElementById('bulletin-task-list');
            if (bulletinList) bulletinList.innerHTML = '';

            appState.tasks.forEach((task, index) => {
                // Task Maker List
                const li = document.createElement('li');
                li.style.background = task.completed ? '#27AE60' : '#2C3E50'; // Solid color
                li.style.color = 'white';
                li.style.marginBottom = '10px';
                li.style.padding = '12px';
                li.style.borderRadius = '10px';

                if (task.completed) li.classList.add('completed-task');

                const span = document.createElement('span');
                let displayHtml = `<strong>${task.text}</strong>`;
                if (task.date && task.time) {
                    displayHtml += ` <br><small style="color:#BDC3C7;">(Due: ${formatDateTime(task.date, task.time)})</small>`;
                }
                span.innerHTML = displayHtml;

                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.checked = task.completed;
                checkbox.style.marginRight = '15px';
                checkbox.addEventListener('change', () => {
                    task.completed = checkbox.checked;
                    if (task.completed) {
                        unlockBadge('badge-task-crusher');
                        const dayTasks = appState.tasks.filter(t => t.completed).length;
                        if (dayTasks >= 5) unlockBadge('badge-fire');
                    }
                    saveTasks();
                    renderTasks();
                    renderReminders();
                });

                const delBtn = document.createElement('button');
                delBtn.textContent = '🗑️';
                delBtn.style.background = 'none';
                delBtn.style.border = 'none';
                delBtn.style.cursor = 'pointer';
                delBtn.style.marginLeft = '10px';
                delBtn.addEventListener('click', () => {
                    appState.tasks.splice(index, 1);
                    saveTasks();
                    renderTasks();
                    renderReminders();
                });

                li.prepend(checkbox);
                li.appendChild(span);
                li.appendChild(delBtn);
                ui.todoList.appendChild(li);

                // Bulletin Board Sync (Only show uncompleted)
                if (bulletinList && !task.completed) {
                    const bItem = document.createElement('div');
                    bItem.style.cssText = 'background: #FFFFFF; color: #2C3E50; padding: 12px; border-radius: 10px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); border-left: 5px solid var(--color-card-bg); display: flex; justify-content: space-between; align-items: center;';
                    bItem.innerHTML = `
                        <div>
                            <strong>${task.text}</strong><br>
                            <small style="color: #7F8C8D;">${task.time || 'No time set'}</small>
                        </div>
                        <button class="btn-primary" style="padding: 5px 10px; font-size: 0.7rem; border-radius: 50%;" onclick="this.parentElement.style.opacity='0.5';">✓</button>
                    `;
                    // Add click listener to mark as done from bulletin
                    bItem.querySelector('button').onclick = () => {
                        task.completed = true;
                        saveTasks();
                        renderTasks();
                        renderReminders();
                    };
                    bulletinList.appendChild(bItem);
                }
            });

            if (bulletinList && bulletinList.innerHTML === '') {
                bulletinList.innerHTML = '<p style="color: #7F8C8D; font-style: italic;">All caught up! No active tasks. ☀️</p>';
            }
        }

        ui.addTaskBtn.addEventListener('click', addTask);
        ui.newTaskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') addTask();
        });

        // Initial Renders
        renderTasks();
        renderReminders();
    }

    // --- 0. Navigation Logic ---
    function toggleMenu(show) {
        if (show) {
            ui.sideMenu.classList.remove('hidden');
            ui.menuOverlay.classList.remove('hidden');
        } else {
            ui.sideMenu.classList.add('hidden');
            ui.menuOverlay.classList.add('hidden');
        }
    }

    if (ui.hamburgerBtn) {
        ui.hamburgerBtn.addEventListener('click', () => toggleMenu(true));
        ui.closeMenuBtn.addEventListener('click', () => toggleMenu(false));
        ui.menuOverlay.addEventListener('click', () => toggleMenu(false));
    }

    if (ui.navLinks) {
        ui.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('data-target');

                // Hide all sections
                document.querySelectorAll('.content-section, section').forEach(sec => {
                    sec.classList.remove('active-section');
                    if (sec.id === targetId) {
                        sec.classList.add('active-section');
                    }
                });

                // Update Active Link
                ui.navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');

                // Auto-refresh quotes on navigation
                if (typeof refreshQuotes === 'function') refreshQuotes();

                // Close Menu
                toggleMenu(false);
            });
        });
    }

    // --- 1. Profile Logic ---
    const avatars = [
        '🎓', '🧠', '🎀', '🦋', '💐', '🧪', '🧬', '🚀', '⚽', '🏀', '☁️', '📓', '🦄'
    ];

    // --- Safe Initialization Wrappers ---

    // 1. Profile Page Logic
    if (ui.profileForm) {
        function renderAvatars() {
            ui.avatarContainer.innerHTML = '';
            avatars.forEach(item => {
                const el = document.createElement('button');
                el.className = 'avatar-btn';
                el.type = 'button';

                if (item.endsWith('.png') || item.endsWith('.jpg') || item.endsWith('.jfif')) {
                    const img = document.createElement('img');
                    img.src = item;
                    img.style.width = '80%';
                    img.style.height = '80%';
                    img.style.objectFit = 'contain';
                    el.appendChild(img);
                } else {
                    el.textContent = item;
                }

                el.setAttribute('aria-label', `Select avatar ${item}`);
                el.setAttribute('aria-pressed', 'false');
                el.onclick = () => {
                    document.querySelectorAll('.avatar-btn').forEach(a => {
                        a.classList.remove('selected');
                        a.setAttribute('aria-pressed', 'false');
                    });
                    el.classList.add('selected');
                    el.setAttribute('aria-pressed', 'true');
                    ui.selectedAvatarInput.value = item;
                };
                if (appState.profile && appState.profile.avatar === item) {
                    el.classList.add('selected');
                    el.setAttribute('aria-pressed', 'true');
                    ui.selectedAvatarInput.value = item;
                }
                ui.avatarContainer.appendChild(el);
            });
        }

        function setAvatarDisplay(el, avatar) {
            if (!el) return;
            if (avatar && (avatar.endsWith('.png') || avatar.endsWith('.jpg') || avatar.endsWith('.jfif'))) {
                el.innerHTML = `<img src="${avatar}" style="width: 100%; height: 100%; object-fit: contain;">`;
            } else {
                el.textContent = avatar || '🐰';
            }
        }

        function updateProfileUI() {
            if (appState.profile) {
                ui.profileForm.classList.add('hidden');
                ui.profileView.classList.remove('hidden');
                setAvatarDisplay(ui.profileAvatarDisplay, appState.profile.avatar);
                ui.profileNicknameDisplay.textContent = appState.profile.nickname;

                // Populate form
                document.getElementById('nickname').value = appState.profile.nickname;
                renderAvatars();
            } else {
                ui.profileForm.classList.remove('hidden');
                ui.profileView.classList.add('hidden');
                renderAvatars();
            }
        }

        // Gender Selection Highlighting Logic
        const genderLabels = document.querySelectorAll('.gender-label');
        genderLabels.forEach(label => {
            const radio = label.parentElement.querySelector('input[type="radio"]');

            // Initial state check
            if (radio.checked) label.classList.add('selected');

            label.addEventListener('click', () => {
                genderLabels.forEach(l => l.classList.remove('selected'));
                label.classList.add('selected');
                radio.checked = true;

                // Instant theme preview
                if (radio.value === 'Girl') {
                    document.body.classList.add('theme-girl');
                    document.body.classList.remove('theme-boy');
                } else if (radio.value === 'Boy') {
                    document.body.classList.add('theme-boy');
                    document.body.classList.remove('theme-girl');
                } else {
                    document.body.classList.remove('theme-girl', 'theme-boy');
                }
            });
        });

        function createConfetti() {
            const overlay = document.getElementById('animation-overlay');
            for (let i = 0; i < 50; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.backgroundColor = ['#3498DB', '#E74C3C', '#F1C40F', '#2ECC71', '#9B59B6'][Math.floor(Math.random() * 5)];
                confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
                confetti.style.animationDelay = Math.random() * 2 + 's';
                confetti.style.animationName = 'confettiExplode';
                overlay.appendChild(confetti);
            }
        }

        ui.profileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nickname = document.getElementById('nickname').value.trim();
            const avatar = ui.selectedAvatarInput.value;
            const gender = document.querySelector('input[name="gender"]:checked')?.value;

            if (!nickname) {
                alert('Please enter a nickname! ✨');
                return;
            }
            if (!avatar) {
                alert('Please pick a profile icon! 🎓');
                return;
            }
            if (!gender) {
                alert('Please select your gender! 🚻');
                return;
            }

            // Ask the user if they want to save
            if (!confirm('Do you want to save your profile details? 💾')) {
                return;
            }

            appState.profile = { nickname, avatar, gender, age: '', grade: '' };
            localStorage.setItem('sb_profile', JSON.stringify(appState.profile));
            updateTheme();

            // Show Success Animation
            const overlay = document.getElementById('animation-overlay');
            const cap = overlay.querySelector('.grad-cap');
            const welcome = overlay.querySelector('.welcome-message');

            overlay.style.display = 'flex';
            cap.classList.add('animate-cap');
            welcome.classList.add('animate-welcome');
            createConfetti();

            // Redirect after animation (matches the 3s welcomeFadeInOut)
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 3500);
        });

        ui.editProfileBtn.addEventListener('click', () => {
            ui.profileView.classList.add('hidden');
            ui.profileForm.classList.remove('hidden');
        });

        // Init Profile Page
        updateProfileUI();
    }

    // 2. Global / Home Header Logic
    if (ui.headerGreeting && !ui.profileForm) { // Only on Home Page

        // Profile Dropdown Elements
        const profileMenuBtn = document.getElementById('profile-menu-btn');
        const profileDropdown = document.getElementById('profile-dropdown-menu');
        const logoutBtn = document.getElementById('logout-btn');
        const dropdownName = document.getElementById('dropdown-name');

        if (profileMenuBtn && profileDropdown) {
            // Toggle Dropdown
            profileMenuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                profileDropdown.classList.toggle('hidden');
            });

            // Close Dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (!profileMenuBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
                    profileDropdown.classList.add('hidden');
                }
            });
        }

        // Logout Logic
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                const logoutOverlay = document.getElementById('logout-overlay');
                const logoutText = document.getElementById('logout-text');

                // 1. Show overlay
                logoutOverlay.classList.add('show');

                // 2. Wait for book to almost close (2.5s animation), then show text
                setTimeout(() => {
                    logoutText.classList.add('show');
                }, 2000);

                // 3. Fade out and redirect immediately
                setTimeout(() => {
                    logoutOverlay.classList.remove('show');
                    localStorage.clear(); // Clear EVERYTHING as requested
                    window.location.href = 'welcome.html';
                    setTimeout(() => location.reload(), 100); // Full refresh
                }, 3500);
            });
        }

        // Check Profile & Redirect if missing
        if (!appState.profile) {
            // If no profile on dashboard, go to welcome/profile creation
            // window.location.href = 'welcome.html'; 
            // Commented out to prevent loops while testing, but strictly should be enabled.
            // For now, let's just show a generic guest view or redirect.
            window.location.href = 'welcome.html';
        } else {
            ui.headerGreeting.textContent = `Welcome ${appState.profile.nickname}, time to lock in!`;
            const headerIcon = document.getElementById('header-avatar-icon');
            if (headerIcon) {
                const avatar = appState.profile.avatar;
                if (avatar && (avatar.endsWith('.png') || avatar.endsWith('.jpg') || avatar.endsWith('.jfif'))) {
                    headerIcon.innerHTML = `<img src="${avatar}" style="width: 100%; height: 100%; object-fit: contain; border-radius: 50%;">`;
                } else {
                    headerIcon.textContent = avatar || '👤';
                }
            }
            if (dropdownName) dropdownName.textContent = appState.profile.nickname;
        }
    }

    // 3. Quotes Widgets Logic (Updated Themes)
    const motivationalQuotes = [
        "Resilience is knowing that you are the only one that has the power and the responsibility to pick yourself up. – Mary Holloway",
        "Independence is happiness. – Susan B. Anthony",
        "The price of greatness is responsibility. – Winston Churchill",
        "Success is not final, failure is not fatal: it is the courage to continue that counts. – Winston Churchill",
        "Don't give up. Don't ever give up. – Jim Valvano",
        "A river cuts through rock, not because of its power, but because of its persistence. (Resilience)",
        "Responsibility to yourself means refusing to let others do your thinking, talking, and naming for you. – Adrienne Rich",
        "Independence is a heady draught. – Maya Angelou",
        "Courage is grace under pressure. – Ernest Hemingway",
        "Our greatest glory is not in never falling, but in rising every time we fall. – Confucius"
    ];

    const islamicQuotes = [
        "Verily, with hardship comes ease. (Quran 94:6 – Surah Ash-Sharh)",
        "The seeking of knowledge is obligatory for every Muslim. (Hadith – Sunan Ibn Majah)",
        "The Mujahid (Struggler) is he who struggles against his own soul for the sake of Allah. (Hadith – Jami' at-Tirmidhi)",
        "Allah does not burden a soul beyond that it can bear. (Quran 2:286 – Surah Al-Baqarah)",
        "He who follows a path to seek knowledge, Allah will make easy for him a path to Paradise. (Hadith – Sahih Muslim)",
        "And those who strive for Us - We will surely guide them to Our ways. (Quran 29:69 – Surah Al-Ankabut)",
        "Seek help through patience and prayer. Indeed, Allah is with the patient. (Quran 2:153 – Surah Al-Baqarah)",
        "If Allah wants to do good to a person, He makes him very knowledgeable in Deen. (Hadith – Sahih Bukhari)",
        "Whoever travels in search of knowledge is on the path of Jihad until he returns. (Hadith – Jami' at-Tirmidhi)",
        "No fatigue, nor disease, nor sorrow, nor sadness, nor hurt, nor distress befalls a Muslim, even if it were the prick he receives from a thorn, but that Allah expiates some of his sins for that. (Hadith – Sahih Bukhari)"
    ];

    function setRandomQuote(elementId, quotesArray) {
        const displayEl = document.getElementById(elementId);
        if (!displayEl) return;
        displayEl.style.opacity = 0;
        setTimeout(() => {
            const randomQuote = quotesArray[Math.floor(Math.random() * quotesArray.length)];
            displayEl.textContent = randomQuote;
            displayEl.style.opacity = 1;
        }, 300);
    }

    // Expose for navigation refresh
    window.refreshQuotes = function () {
        setRandomQuote('motivational-quote-display', motivationalQuotes);
        setRandomQuote('islamic-quote-display', islamicQuotes);
    };

    // Initial Renders
    if (document.getElementById('motivational-quote-display')) {
        refreshQuotes();
    }

    // 4. Goals Logic
    if (ui.goalsList) {
        function saveGoals() {
            localStorage.setItem('sb_goals', JSON.stringify(appState.goals));
        }

        function renderGoals() {
            ui.goalsList.innerHTML = '';
            if (appState.goals.length === 0) {
                ui.goalsList.innerHTML = '<p style="text-align:center; color:#999; padding:10px;">No goals yet. Tap + to start!</p>';
                return;
            }

            appState.goals.forEach((goal, index) => {
                const item = document.createElement('div');
                item.className = `goal-item ${goal.achieved ? 'achieved' : ''}`;

                // Achieving Button (Circular with Number)
                const achieveBtn = document.createElement('button');
                achieveBtn.className = 'goal-achieve-btn';
                achieveBtn.textContent = index + 1; // Numbering inside button
                achieveBtn.title = goal.achieved ? 'Unmark' : 'Achieve!';
                achieveBtn.onclick = () => {
                    appState.goals[index].achieved = !appState.goals[index].achieved;
                    saveGoals();
                    renderGoals();
                    if (appState.goals[index].achieved) unlockBadge('badge-goal-getter');
                };

                const text = document.createElement('span');
                text.className = 'goal-text';
                text.textContent = goal.text; // Text without number here

                const actions = document.createElement('div');
                actions.className = 'goal-actions';

                const editBtn = document.createElement('button');
                editBtn.className = 'goal-item-btn';
                editBtn.textContent = '✏️';
                editBtn.onclick = () => {
                    const newText = prompt('Edit your goal:', goal.text);
                    if (newText !== null && newText.trim() !== '') {
                        appState.goals[index].text = newText.trim();
                        saveGoals();
                        renderGoals();
                    }
                };

                const delBtn = document.createElement('button');
                delBtn.className = 'goal-item-btn';
                delBtn.textContent = '🗑️';
                delBtn.onclick = () => {
                    if (confirm('Delete this goal?')) {
                        appState.goals.splice(index, 1);
                        saveGoals();
                        renderGoals();
                    }
                };

                actions.appendChild(editBtn);
                actions.appendChild(delBtn);

                item.appendChild(achieveBtn);
                item.appendChild(text);
                item.appendChild(actions);

                ui.goalsList.appendChild(item);
            });
        }

        ui.addGoalBtn.onclick = () => {
            const newGoal = prompt('What is your new goal?');
            if (newGoal && newGoal.trim()) {
                unlockBadge('badge-goal-getter');
                appState.goals.push({ text: newGoal.trim(), achieved: false });
                saveGoals();
                renderGoals();
            }
        };

        renderGoals();
    }


    // 5. Timetable Management System (Multiple Timetables with Save/Edit/Delete)
    const tableRowsInput = document.getElementById('table-rows');
    const tableColsInput = document.getElementById('table-cols');
    const generateTableBtn = document.getElementById('generate-table-btn');
    const mergeCellsBtn = document.getElementById('merge-cells-btn');
    const studyTable = document.getElementById('dynamic-study-table');

    // Timetable state
    let timetables = JSON.parse(localStorage.getItem('sb_timetables')) || [];
    let currentTimetableId = null;
    let selectedCells = [];

    function saveTimetables() {
        localStorage.setItem('sb_timetables', JSON.stringify(timetables));
    }

    function serializeTable() {
        if (!studyTable) return null;
        const data = [];
        const rows = studyTable.querySelectorAll('tr');
        rows.forEach((tr, rIdx) => {
            const cells = tr.querySelectorAll('td');
            cells.forEach((td, cIdx) => {
                const input = td.querySelector('input');
                if (input && td.style.display !== 'none') {
                    data.push({
                        row: parseInt(td.dataset.row),
                        col: parseInt(td.dataset.col),
                        value: input.value,
                        rowSpan: td.rowSpan || 1,
                        colSpan: td.colSpan || 1,
                        display: td.style.display
                    });
                }
            });
        });
        return {
            rows: parseInt(tableRowsInput.value) || 3,
            cols: parseInt(tableColsInput.value) || 3,
            cells: data
        };
    }

    function loadTableData(tableData) {
        if (!studyTable || !tableData) return;

        tableRowsInput.value = tableData.rows;
        tableColsInput.value = tableData.cols;
        selectedCells = [];

        studyTable.innerHTML = '';
        for (let r = 0; r < tableData.rows; r++) {
            const tr = document.createElement('tr');
            for (let c = 0; c < tableData.cols; c++) {
                const td = document.createElement('td');
                td.dataset.row = r;
                td.dataset.col = c;

                const resizeDiv = document.createElement('div');
                resizeDiv.className = 'resizable-cell';

                const input = document.createElement('input');
                input.type = 'text';
                input.placeholder = '...';

                // Find saved data for this cell
                const cellData = tableData.cells.find(cell => cell.row === r && cell.col === c);
                if (cellData) {
                    input.value = cellData.value;
                    if (cellData.rowSpan > 1) td.rowSpan = cellData.rowSpan;
                    if (cellData.colSpan > 1) td.colSpan = cellData.colSpan;
                    if (cellData.display) td.style.display = cellData.display;
                }

                resizeDiv.appendChild(input);
                td.appendChild(resizeDiv);

                td.addEventListener('click', function (e) {
                    if (e.target.tagName === 'INPUT') return;
                    this.classList.toggle('selected-cell');
                    const idx = selectedCells.indexOf(this);
                    if (idx > -1) selectedCells.splice(idx, 1);
                    else selectedCells.push(this);
                });

                tr.appendChild(td);
            }
            studyTable.appendChild(tr);
        }
    }

    function generateTable() {
        if (!studyTable) return;
        const rows = parseInt(tableRowsInput.value) || 3;
        const cols = parseInt(tableColsInput.value) || 3;
        selectedCells = [];

        studyTable.innerHTML = '';
        for (let r = 0; r < rows; r++) {
            const tr = document.createElement('tr');
            for (let c = 0; c < cols; c++) {
                const td = document.createElement('td');
                td.dataset.row = r;
                td.dataset.col = c;

                const resizeDiv = document.createElement('div');
                resizeDiv.className = 'resizable-cell';

                const input = document.createElement('input');
                input.type = 'text';
                input.placeholder = '...';

                resizeDiv.appendChild(input);
                td.appendChild(resizeDiv);

                td.addEventListener('click', function (e) {
                    if (e.target.tagName === 'INPUT') return;
                    this.classList.toggle('selected-cell');
                    const idx = selectedCells.indexOf(this);
                    if (idx > -1) selectedCells.splice(idx, 1);
                    else selectedCells.push(this);
                });

                tr.appendChild(td);
            }
            studyTable.appendChild(tr);
        }
    }

    function mergeSelected() {
        if (selectedCells.length < 2) {
            alert('Please select at least 2 cells to merge!');
            return;
        }

        let minR = Infinity, maxR = -Infinity;
        let minC = Infinity, maxC = -Infinity;

        selectedCells.forEach(td => {
            const r = parseInt(td.dataset.row);
            const c = parseInt(td.dataset.col);
            minR = Math.min(minR, r); maxR = Math.max(maxR, r);
            minC = Math.min(minC, c); maxC = Math.max(maxC, c);
        });

        const rowSpan = maxR - minR + 1;
        const colSpan = maxC - minC + 1;

        // Target cell (top-leftmost)
        let targetCell = null;
        selectedCells.forEach(td => {
            const r = parseInt(td.dataset.row);
            const c = parseInt(td.dataset.col);
            if (r === minR && c === minC) targetCell = td;
            else td.style.display = 'none'; // Hide other cells
            td.classList.remove('selected-cell');
        });

        if (targetCell) {
            targetCell.rowSpan = rowSpan;
            targetCell.colSpan = colSpan;
        }

        selectedCells = [];
    }

    function saveTimetable() {
        const title = prompt('Enter a title for this timetable:', currentTimetableId ? timetables.find(t => t.id === currentTimetableId)?.title : 'My Timetable');
        if (!title) return;

        const tableData = serializeTable();
        if (!tableData) return;

        if (currentTimetableId) {
            // Update existing
            const idx = timetables.findIndex(t => t.id === currentTimetableId);
            if (idx !== -1) {
                timetables[idx] = { id: currentTimetableId, title, data: tableData, updated: Date.now() };
            }
        } else {
            // Create new
            const newId = 'tt_' + Date.now();
            timetables.push({ id: newId, title, data: tableData, updated: Date.now() });
            currentTimetableId = newId;
        }

        saveTimetables();
        renderTimetableList();
        alert('Timetable saved successfully!');
    }

    function createNewTimetable() {
        currentTimetableId = null;
        tableRowsInput.value = 3;
        tableColsInput.value = 3;
        generateTable();
    }

    function loadTimetable(id) {
        const tt = timetables.find(t => t.id === id);
        if (!tt) return;
        currentTimetableId = id;
        loadTableData(tt.data);
    }

    function deleteTimetable(id) {
        if (!confirm('Are you sure you want to delete this timetable?')) return;
        timetables = timetables.filter(t => t.id !== id);
        saveTimetables();
        if (currentTimetableId === id) {
            currentTimetableId = null;
            generateTable();
        }
        renderTimetableList();
    }

    function renderTimetableList() {
        const container = document.getElementById('timetable-list');
        if (!container) return;

        container.innerHTML = '';
        if (timetables.length === 0) {
            container.innerHTML = '<p style="color: #7F8C8D; font-style: italic; font-size: 0.9rem;">No saved timetables yet.</p>';
            return;
        }

        timetables.forEach(tt => {
            const div = document.createElement('div');
            div.style.cssText = 'background: #FFFFFF; padding: 12px; border-radius: 10px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 2px 5px rgba(0,0,0,0.1); border-left: 4px solid var(--color-card-bg);';
            div.innerHTML = `
                <div style="flex: 1; cursor: pointer;" onclick="window.loadTimetableById('${tt.id}')">
                    <strong style="color: #2C3E50; font-size: 1rem;">${tt.title}</strong>
                    <br><small style="color: #7B7D7D; font-weight: 600;">${new Date(tt.updated).toLocaleDateString()}</small>
                </div>
                <button onclick="window.deleteTimetableById('${tt.id}')" style="background: #E74C3C; color: white; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 0.8rem; font-weight: bold;">Delete</button>
            `;
            container.appendChild(div);
        });
    }

    // Global functions for onclick handlers
    window.loadTimetableById = loadTimetable;
    window.deleteTimetableById = deleteTimetable;
    window.saveTimetable = saveTimetable;
    window.createNewTimetable = createNewTimetable;

    // Initialize timetable
    if (generateTableBtn) {
        generateTableBtn.addEventListener('click', generateTable);
        generateTable(); // Initial table
    }

    if (mergeCellsBtn) {
        mergeCellsBtn.addEventListener('click', mergeSelected);
    }

    // Load first timetable if exists
    if (timetables.length > 0 && !currentTimetableId) {
        loadTimetable(timetables[0].id);
    }

    renderTimetableList();


    // 6. Downtime Logic (Breathing)
    let breathInterval = null;

    const breathTypes = {
        '4-7-8': [
            { text: 'Inhale...', duration: 4000, scale: 2 },
            { text: 'Hold...', duration: 7000, scale: 2 },
            { text: 'Exhale...', duration: 8000, scale: 1 }
        ],
        'box': [
            { text: 'Inhale...', duration: 4000, scale: 2 },
            { text: 'Hold...', duration: 4000, scale: 2 },
            { text: 'Exhale...', duration: 4000, scale: 1 },
            { text: 'Hold...', duration: 4000, scale: 1 }
        ],
        'calm': [
            { text: 'Breathe in...', duration: 5000, scale: 1.5 },
            { text: 'Breathe out...', duration: 5000, scale: 1 }
        ]
    };

    const stopBreathingBtn = document.getElementById('stop-breathing-btn');

    function stopBreathing() {
        clearInterval(breathInterval);
        breathInterval = null;
        ui.breathBtns.forEach(btn => btn.classList.remove('active'));
        ui.breathText.textContent = 'Ready to relax?';
        ui.breathBubble.style.transform = 'scale(1)';
        if (stopBreathingBtn) stopBreathingBtn.style.display = 'none';
    }

    function startBreathing(type) {
        clearInterval(breathInterval);
        ui.breathBtns.forEach(btn => btn.classList.remove('active'));
        const activeBtn = Array.from(ui.breathBtns).find(b => b.dataset.type === type);
        if (activeBtn) activeBtn.classList.add('active');

        const cycle = breathTypes[type];
        let step = 0;
        unlockBadge('badge-zen');
        unlockBadge('badge-self-care');

        // Show stop button
        if (stopBreathingBtn) stopBreathingBtn.style.display = 'block';

        function runStep() {
            const current = cycle[step];
            ui.breathText.textContent = current.text;
            ui.breathBubble.style.transition = `transform ${current.duration}ms linear`;
            ui.breathBubble.style.transform = `scale(${current.scale})`;

            breathInterval = setTimeout(() => {
                step = (step + 1) % cycle.length;
                runStep();
            }, current.duration);
        }
        runStep();
    }

    if (stopBreathingBtn) {
        stopBreathingBtn.onclick = stopBreathing;
    }

    ui.breathBtns.forEach(btn => {
        btn.onclick = () => startBreathing(btn.dataset.type);
    });




    // 7. Mood Check-In with Personalized Tips
    const moodBtns = document.querySelectorAll('.mood-btn');
    const moodAnimArea = document.getElementById('ai-active-animation');
    const moodInfoCard = document.getElementById('mood-info-card');
    const closeMoodCard = document.getElementById('close-mood-card');

    let currentMood = null;

    const moodData = {
        calm: {
            emoji: '🍃',
            anim: 'anim-calm',
            desc: "Calmness is a state of inner peace and tranquility. It allows your mind to rest and refocus without the noise of stress.",
            type: 'positive',
            tips: [
                "Protect your peace by setting boundaries with your time and energy",
                "Use this clarity to tackle one meaningful task with full focus",
                "Journal about what's working well in your life right now",
                "Share your calm energy with someone who might need it today",
                "Keep your phone on silent during study sessions to maintain this flow"
            ]
        },
        happy: {
            emoji: '😊',
            anim: 'anim-happy',
            desc: "Happiness is a positive emotional state characterized by feelings of joy, satisfaction, and contentment.",
            type: 'positive',
            tips: [
                "Capture this moment! Write down what made you smile today",
                "Channel this energy into a creative project or challenging task",
                "Spread the joy - send an encouraging message to a friend",
                "Use this momentum to tackle something you've been putting off",
                "Remember this feeling when things get tough - you can get back here"
            ]
        },
        grateful: {
            emoji: '🙏',
            anim: 'anim-grateful',
            desc: "Gratitude is the quality of being thankful; readiness to show appreciation for and to return kindness.",
            type: 'positive',
            tips: [
                "Write thank-you notes to people who've helped you recently",
                "Start a gratitude jar - add one thing daily that you're thankful for",
                "Pay it forward: do something kind for someone else today",
                "Reflect on how far you've come in your academic journey",
                "Take a photo of something beautiful you noticed today"
            ]
        },
        optimistic: {
            emoji: '✨',
            anim: 'anim-optimistic',
            desc: "Optimism is hopefulness and confidence about the future or the success of something.",
            type: 'positive',
            tips: [
                "Set one ambitious goal for this week while you're feeling motivated",
                "Visualize your success - imagine yourself achieving your dreams",
                "Make a vision board or playlist that captures this energy",
                "Share your excitement with someone who believes in you",
                "Write a letter to your future self about how you're feeling now"
            ]
        },
        confident: {
            emoji: '😎',
            anim: 'anim-confident',
            desc: "Confidence is a feeling of self-assurance arising from one's appreciation of one's own abilities.",
            type: 'positive',
            tips: [
                "Tackle that challenging assignment you've been avoiding",
                "Speak up in class or share your ideas with confidence",
                "List 3 things you're genuinely good at and celebrate them",
                "Help someone else who's struggling - teaching reinforces confidence",
                "Set a new personal record in something you care about"
            ]
        },
        academic: {
            emoji: '🧐',
            anim: 'anim-academic',
            desc: "An academic mood is one of curiosity and intellectual focus, ready to absorb and analyze new information.",
            type: 'positive',
            tips: [
                "Dive deep into a topic that fascinates you - follow your curiosity",
                "Create detailed study notes or mind maps while you're in the zone",
                "Challenge yourself with advanced problems or extra reading",
                "Teach someone else what you've learned to solidify your knowledge",
                "Set up your study space to maximize this focused energy"
            ]
        },
        guru: {
            emoji: '🧘‍♂️',
            anim: 'anim-guru',
            desc: "The Guru state represents peak mindfulness and focus, where you are the master of your own attention.",
            type: 'positive',
            tips: [
                "Meditate for 10 minutes to deepen this state of awareness",
                "Practice mindful studying - be fully present with each concept",
                "Share wisdom: mentor someone or write reflective insights",
                "Eliminate all distractions and enter a deep work session",
                "Document your thoughts - this clarity is precious"
            ]
        },
        anxious: {
            emoji: '😟',
            anim: 'anim-anxious',
            desc: "Anxiety is a feeling of worry, nervousness, or unease, typically about an imminent event or something with an uncertain outcome.",
            type: 'negative',
            tips: [
                "Try the 5-4-3-2-1 grounding technique: name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste",
                "Write down your worries, then write one small action you can take for each",
                "Practice box breathing: inhale 4 counts, hold 4, exhale 4, hold 4",
                "Talk to someone you trust - anxiety loses power when shared",
                "Remind yourself: 'I've survived 100% of my worst days so far'"
            ]
        },
        stressed: {
            emoji: '😰',
            anim: 'anim-stressed',
            desc: "Stress is your body's way of responding to any kind of demand or threat. When you feel 'bottled up', it's time to release.",
            type: 'negative',
            tips: [
                "Take a 10-minute walk outside - movement releases stress hormones",
                "Break your tasks into tiny, manageable 15-minute chunks",
                "Do a brain dump: write everything down to clear mental clutter",
                "Try progressive muscle relaxation: tense and release each muscle group",
                "Ask for help - you don't have to carry everything alone"
            ]
        },
        annoyed: {
            emoji: '😒',
            anim: 'anim-annoyed',
            desc: "Annoyance is a mild state of anger. It often comes from small, repetitive frustrations that build up.",
            type: 'negative',
            tips: [
                "Step away for 5 minutes - distance gives perspective",
                "Identify what you CAN control vs what you can't, then let go of the latter",
                "Channel this energy into cleaning, organizing, or physical activity",
                "Practice the 'pause and breathe' technique before responding",
                "Ask yourself: 'Will this matter in a week?' to gain perspective"
            ]
        },
        angry: {
            emoji: '😤',
            anim: 'anim-angry',
            desc: "Anger is a natural response to perceived threats or injustices. It's powerful energy that needs a healthy outlet.",
            type: 'negative',
            tips: [
                "Physical release: do jumping jacks, punch a pillow, or go for a run",
                "Write an angry letter (don't send it) - get it all out on paper",
                "Count backwards from 100 by 7s to engage your logical brain",
                "Talk to someone who will listen without judgment",
                "Once calm, identify the real issue beneath the anger and address it"
            ]
        },
        burn: {
            emoji: '🔥',
            anim: 'anim-burn',
            desc: "Burnout is a state of emotional, physical, and mental exhaustion caused by excessive and prolonged stress.",
            type: 'negative',
            tips: [
                "STOP. Take a complete break - even 30 minutes of doing nothing helps",
                "Say 'no' to one thing today - protect your energy fiercely",
                "Sleep is non-negotiable: aim for 8 hours tonight",
                "Reach out for support - talk to a counselor, teacher, or trusted adult",
                "Remember: rest is productive. You can't pour from an empty cup"
            ]
        }
    };

    function selectMood(mood) {
        currentMood = mood;
        moodBtns.forEach(btn => btn.classList.remove('active'));
        const activeBtn = Array.from(moodBtns).find(b => b.dataset.mood === mood);
        if (activeBtn) activeBtn.classList.add('active');
        unlockBadge('badge-mood');

        // Animation
        moodAnimArea.innerHTML = `<div class="${moodData[mood].anim}">${moodData[mood].emoji}</div>`;

        // Show Mood Meaning Card with Tips
        document.getElementById('mood-info-icon').innerText = moodData[mood].emoji;
        document.getElementById('mood-info-title').innerText = mood.charAt(0).toUpperCase() + mood.slice(1);
        document.getElementById('mood-info-desc').innerText = moodData[mood].desc;

        // Add personalized tips
        const tipsTitle = document.getElementById('mood-tips-title');
        const tipsList = document.getElementById('mood-tips-list');

        if (moodData[mood].type === 'positive') {
            tipsTitle.innerHTML = '✨ Keep Your Glow - Stay Sunny Side Up!';
        } else {
            tipsTitle.innerHTML = '🌈 Calming Strategies - You\'ve Got This';
        }

        tipsList.innerHTML = '';
        moodData[mood].tips.forEach(tip => {
            const li = document.createElement('li');
            li.textContent = tip;
            li.style.marginBottom = '8px';
            tipsList.appendChild(li);
        });

        moodInfoCard.classList.remove('hidden');
    }

    if (closeMoodCard) {
        closeMoodCard.onclick = () => moodInfoCard.classList.add('hidden');
    }

    moodBtns.forEach(btn => {
        btn.onclick = () => selectMood(btn.dataset.mood);
    });

    // 8. Journal Logic
    const journalBook = document.getElementById('journal-book-cover');
    const journalNotebook = document.getElementById('journal-notebook-area');
    const backToBookBtn = document.getElementById('back-to-book');
    const journalDateDisplay = document.getElementById('journal-date-display');
    const journalTitleInput = document.getElementById('journal-title-input');
    const journalContentInput = document.getElementById('journal-content-input');
    const saveJournalBtn = document.getElementById('save-journal-btn');
    const journalHistoryList = document.getElementById('journal-history');

    let journalEntries = JSON.parse(localStorage.getItem('studybuddy_journal')) || [];

    function updateJournalDate() {
        const now = new Date();
        journalDateDisplay.textContent = now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    function renderJournalHistory() {
        if (!journalHistoryList) return;
        journalHistoryList.innerHTML = '';
        if (journalEntries.length === 0) {
            journalHistoryList.innerHTML = '<p style="text-align:center; color:#7F8C8D; font-size:0.8rem;">No entries yet. Start writing!</p>';
            return;
        }

        journalEntries.slice().reverse().forEach((entry, reverseIndex) => {
            const actualIndex = journalEntries.length - 1 - reverseIndex;
            const div = document.createElement('div');
            div.className = 'journal-entry-card';
            div.innerHTML = `
                <div style="display:flex; justify-content:space-between; margin-bottom:5px;">
                    <strong style="color:#8E44AD;">${entry.title || 'Untitled'}</strong>
                    <span style="font-size:0.7rem; color:#7F8C8D;">${entry.date}</span>
                </div>
                <p style="font-size:0.9rem; white-space: pre-wrap; margin-bottom: 10px;">${entry.content}</p>
                <div style="display: flex; gap: 8px; justify-content: flex-end;">
                    <button onclick="editJournalEntry(${actualIndex})" style="background: #3498DB; color: white; border: none; padding: 5px 12px; border-radius: 5px; cursor: pointer; font-size: 0.8rem;">✏️ Edit</button>
                    <button onclick="deleteJournalEntry(${actualIndex})" style="background: #E74C3C; color: white; border: none; padding: 5px 12px; border-radius: 5px; cursor: pointer; font-size: 0.8rem;">🗑️ Delete</button>
                </div>
            `;
            journalHistoryList.appendChild(div);
        });
    }

    let editingIndex = null;

    window.editJournalEntry = function (index) {
        const entry = journalEntries[index];
        if (!entry) return;

        editingIndex = index;
        journalTitleInput.value = entry.title || '';
        journalContentInput.value = entry.content || '';

        // Scroll to top of journal
        if (journalNotebook) {
            journalNotebook.scrollTop = 0;
        }

        // Change button text to indicate editing
        if (saveJournalBtn) {
            saveJournalBtn.textContent = '💾 Update Entry';
            saveJournalBtn.style.background = '#F39C12';
        }
    };

    window.deleteJournalEntry = function (index) {
        if (!confirm('Are you sure you want to delete this journal entry?')) return;

        journalEntries.splice(index, 1);
        localStorage.setItem('studybuddy_journal', JSON.stringify(journalEntries));
        renderJournalHistory();

        // Reset form if we were editing this entry
        if (editingIndex === index) {
            editingIndex = null;
            journalTitleInput.value = '';
            journalContentInput.value = '';
            if (saveJournalBtn) {
                saveJournalBtn.textContent = '💾 Save Entry';
                saveJournalBtn.style.background = '';
            }
        }
    };

    if (journalBook) {
        journalBook.onclick = () => {
            journalBook.classList.add('hidden');
            journalNotebook.classList.remove('hidden');
            updateJournalDate();
            renderJournalHistory();
        };
    }

    if (backToBookBtn) {
        backToBookBtn.onclick = () => {
            journalNotebook.classList.add('hidden');
            journalBook.classList.remove('hidden');
        };
    }

    if (saveJournalBtn) {
        saveJournalBtn.onclick = () => {
            const title = journalTitleInput.value.trim();
            const content = journalContentInput.value.trim();

            if (!content) {
                alert('Please write something before saving!');
                return;
            }

            if (editingIndex !== null) {
                // Update existing entry
                journalEntries[editingIndex] = {
                    ...journalEntries[editingIndex],
                    title: title,
                    content: content,
                    date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' (edited)'
                };
                editingIndex = null;
                saveJournalBtn.textContent = '💾 Save Entry';
                saveJournalBtn.style.background = '';
                alert('Entry Updated!');
            } else {
                // Create new entry
                const newEntry = {
                    id: Date.now(),
                    title: title,
                    content: content,
                    date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                };
                journalEntries.push(newEntry);
                unlockBadge('badge-journal');
                alert('Entry Saved!');
            }

            localStorage.setItem('studybuddy_journal', JSON.stringify(journalEntries));

            // Reset Inputs
            journalTitleInput.value = '';
            journalContentInput.value = '';

            renderJournalHistory();
        };
    }

    // Restore Timetable Initialization
    if (generateTableBtn) {
        generateTableBtn.onclick = generateTable;
        if (mergeCellsBtn) mergeCellsBtn.onclick = mergeSelected;
        generateTable();
    }

    // --- Flashcard Maker Logic ---
    window.addFlashcard = function () {
        const front = document.getElementById('fc-front').value;
        const back = document.getElementById('fc-back').value;
        if (!front || !back) return alert('Fill both sides!');

        const newFc = { id: Date.now(), front, back };
        appState.flashcards.push(newFc);
        localStorage.setItem('sb_flashcards', JSON.stringify(appState.flashcards));
        unlockBadge('badge-flash');
        if (appState.flashcards.length >= 5) unlockBadge('badge-scholar');

        document.getElementById('fc-front').value = '';
        document.getElementById('fc-back').value = '';
        renderFlashcards();
    };

    window.deleteFlashcard = function (id) {
        appState.flashcards = appState.flashcards.filter(f => f.id !== id);
        localStorage.setItem('sb_flashcards', JSON.stringify(appState.flashcards));
        renderFlashcards();
    };

    function renderFlashcards() {
        const list = document.getElementById('flashcards-list');
        if (!list) return;
        list.innerHTML = '';

        appState.flashcards.forEach(fc => {
            const card = document.createElement('div');
            card.className = 'card';
            card.style = 'background: #f8f9fa; border: 1px solid #ddd; color: #2C3E50; position: relative;';
            card.innerHTML = `
                <div style="font-weight: bold; border-bottom: 1px solid #ddd; padding-bottom: 5px; margin-bottom: 5px;">Q: ${fc.front}</div>
                <div>A: ${fc.back}</div>
                <button onclick="deleteFlashcard(${fc.id})" style="position: absolute; top: 5px; right: 5px; background: none; color: #e74c3c; font-size: 0.8rem;">Delete</button>
            `;
            list.appendChild(card);
        });
    }
    renderFlashcards();

    // --- Pomodoro Timer Logic ---
    window.togglePomoTimer = function () {
        const btn = document.getElementById('pomo-start-btn');
        if (pomoInterval) {
            clearInterval(pomoInterval);
            pomoInterval = null;
            btn.innerText = 'Start';
        } else {
            btn.innerText = 'Pause';
            pomoInterval = setInterval(() => {
                pomoSeconds--;
                if (pomoSeconds <= 0) {
                    clearInterval(pomoInterval);
                    pomoInterval = null;
                    btn.innerText = 'Start';
                    unlockBadge('badge-pomo');

                    // Loud notification beep
                    const beep = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
                    beep.play().catch(err => console.log('Audio play failed', err));

                    alert(pomoMode === 'study' ? 'Time for a break! 🔔' : 'Break over! Back to study. 🔔');
                }
                updatePomoDisplay();
            }, 1000);
        }
    };

    window.resetPomoTimer = function () {
        if (pomoInterval) clearInterval(pomoInterval);
        pomoInterval = null;
        document.getElementById('pomo-start-btn').innerText = 'Start';
        pomoSeconds = pomoMode === 'study' ? 1500 : 300;
        updatePomoDisplay();
    };

    window.setPomoMode = function (mode) {
        pomoMode = mode;
        document.querySelectorAll('.pomo-mode-btn').forEach(b => b.classList.remove('active'));
        document.getElementById(mode === 'study' ? 'btn-mode-study' : 'btn-mode-break').classList.add('active');
        document.getElementById('pomo-mode-title').innerText = mode === 'study' ? 'Study Session' : 'Relax Time';
        resetPomoTimer();
    };

    function updatePomoDisplay() {
        const mins = Math.floor(pomoSeconds / 60);
        const secs = pomoSeconds % 60;
        document.getElementById('pomo-time-display').innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

        // Specialized Icons/Colors based on gender
        const isGirl = appState.profile && appState.profile.gender === 'Girl';
        const icon = document.getElementById('pomo-icon');
        const title = document.getElementById('pomo-mode-title');

        if (pomoMode === 'study') {
            icon.innerText = isGirl ? '🌸' : '⏲️';
            title.style.color = isGirl ? '#F78FB3' : '#3498DB';
        } else {
            icon.innerText = isGirl ? '🎀' : '☕';
            title.style.color = '#2ECC71'; // Neutral relax green
        }
    }
    // --- Pathways Logic ---
    const pathwayData = {
        science: [
            { name: "Medicine", ability: "Analytical, Resilience, Empathy", jamb: "English, Biology, Chemistry, Physics" },
            { name: "Computer Science", ability: "Logic, Problem solving, Constant learning", jamb: "English, Mathematics, Physics, Chemistry" },
            { name: "Engineering", ability: "Mathematics, Spatial reasoning, Design", jamb: "English, Mathematics, Physics, Chemistry" },
            { name: "Pharmacy", ability: "Attention to detail, Memory, Scientific interest", jamb: "English, Biology, Chemistry, Physics" }
        ],
        art: [
            { name: "Law", ability: "Critical thinking, Writing, Public speaking", jamb: "English, Literature, Government, and CRS/IRS or Economics" },
            { name: "Journalism", ability: "Writing, Communication, Investigation", jamb: "English, Literature, Government, and any other Art subject" },
            { name: "Mass Communication", ability: "Creativity, Public speaking, Writing", jamb: "English, Literature, and any two other Art/Social Science subjects" },
            { name: "International Relations", ability: "Diplomacy, History interest, Languages", jamb: "English, Government, History/Economics, Literature/French" }
        ],
        commerce: [
            { name: "Accounting", ability: "Numerical accuracy, Integrity, Analysis", jamb: "English, Mathematics, Economics, and one other Social Science subject" },
            { name: "Economics", ability: "Analytical thinking, Research, Data interpretation", jamb: "English, Mathematics, Economics, and one other subject" },
            { name: "Banking & Finance", ability: "Financial literacy, Ethics, Detail-oriented", jamb: "English, Mathematics, Economics, and one other subject" },
            { name: "Business Administration", ability: "Leadership, Strategy, Organization", jamb: "English, Mathematics, Economics, and one other subject" },
        ],
        universities: [
            { name: "University Selection", ability: "Research, Strategic planning", jamb: "Depends on course choice." }
        ]
    };

    window.showPathway = function (type) {
        if (type === 'science') unlockBadge('badge-science');
        if (type === 'art') unlockBadge('badge-art');
        if (type === 'commerce') unlockBadge('badge-commerce');
        if (type === 'universities') unlockBadge('badge-uni');

        const details = document.getElementById('pathway-details');
        details.style.display = 'block';
        details.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 15px; border-bottom: 2px solid #eee; padding-bottom: 10px;">
                <h3 style="text-transform: capitalize; color: #000000; margin: 0; font-weight: 800;">${type} Careers</h3>
                <button onclick="document.getElementById('pathway-details').style.display='none'" style="background: #000000; border: none; padding: 6px 15px; border-radius: 20px; cursor: pointer; font-size: 0.8rem; color: #FFFFFF; font-weight: bold;">← Back</button>
            </div>
        `;

        if (type === 'universities') {
            const uniList = [
                { name: "UI", logo: "🏛️", url: "https://ui.edu.ng/content/home-0" },
                { name: "UNILAG", logo: "🏛️", url: "https://unilag.edu.ng/" },
                { name: "Nile Univ", logo: "🏛️", url: "https://nileuniversity.edu.ng/" },
                { name: "OAU", logo: "🏛️", url: "https://oauife.edu.ng/" },
                { name: "ABU", logo: "🏛️", url: "https://abu.edu.ng/" },
                { name: "Baze Univ", logo: "🏛️", url: "https://bazeuniversity.edu.ng/" },
                { name: "AUN", logo: "🏛️", url: "https://www.aun.edu.ng/" }
            ];

            const grid = document.createElement('div');
            grid.style = "display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 10px;";

            uniList.forEach(uni => {
                const uniCard = document.createElement('div');
                uniCard.className = 'tool-card';
                uniCard.style = "padding: 10px; text-align: center; cursor: pointer; background: white; border: 1px solid #eee; border-radius: 10px; transition: all 0.2s;";
                uniCard.innerHTML = `
                    <span style="font-size: 1.5rem;">${uni.logo}</span>
                    <p style="font-size: 0.7rem; font-weight: bold; margin-top: 5px;">${uni.name}</p>
                `;
                uniCard.onclick = () => {
                    unlockBadge('badge-uni');
                    window.open(uni.url, '_blank');
                };
                uniCard.onmouseover = () => { uniCard.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)"; uniCard.style.borderColor = "#3498db"; };
                uniCard.onmouseout = () => { uniCard.style.boxShadow = "none"; uniCard.style.borderColor = "#eee"; };
                grid.appendChild(uniCard);
            });
            details.appendChild(grid);
            return;
        }

        pathwayData[type].forEach(career => {
            const div = document.createElement('div');
            div.style = "background: white; padding: 15px; border-radius: 10px; margin-bottom: 10px; cursor: pointer; border: 1px solid #eee; transition: transform 0.2s;";
            div.innerHTML = `<strong>${career.name}</strong> <span style="float: right; color: #3498db; font-size: 0.8rem;">View Details →</span>`;
            div.onmouseover = () => { div.style.transform = "scale(1.02)"; div.style.borderColor = "#3498db"; };
            div.onmouseout = () => { div.style.transform = "scale(1)"; div.style.borderColor = "#eee"; };
            div.onclick = () => {
                alert(`Career: ${career.name}\n\nAbility Required: ${career.ability}\n\nJAMB Combination: ${career.jamb}`);
            };
            details.appendChild(div);
        });
    };
    // --- PWA Installation Logic ---
    let deferredPrompt;
    const pwaModal = document.getElementById('pwa-install-modal');
    const pwaAcceptBtn = document.getElementById('pwa-accept-btn');
    const pwaDeclineBtn = document.getElementById('pwa-decline-btn');

    window.addEventListener('beforeinstallprompt', (e) => {
        // Prevent Chrome 67 and earlier from automatically showing the prompt
        e.preventDefault();
        // Stash the event so it can be triggered later.
        deferredPrompt = e;

        // Check if user has already declined in this session
        const pwaDismissed = localStorage.getItem('sb_pwa_dismissed');
        if (!pwaDismissed) {
            // Show the modal after a short delay
            setTimeout(() => {
                if (pwaModal) pwaModal.style.display = 'block';
            }, 5000); // 5 seconds delay to let them settle
        }
    });

    if (pwaAcceptBtn) {
        pwaAcceptBtn.addEventListener('click', () => {
            if (pwaModal) pwaModal.style.display = 'none';
            if (deferredPrompt) {
                deferredPrompt.prompt();
                deferredPrompt.userChoice.then((choiceResult) => {
                    if (choiceResult.outcome === 'accepted') {
                        console.log('User accepted the A2HS prompt');
                    }
                    deferredPrompt = null;
                });
            }
        });
    }

    if (pwaDeclineBtn) {
        pwaDeclineBtn.addEventListener('click', () => {
            if (pwaModal) pwaModal.style.display = 'none';
            // Store dismissal in localStorage (cleared on logout as requested)
            localStorage.setItem('sb_pwa_dismissed', 'true');
        });
    }
});

// --- Modal Global Functions ---
window.openModal = function (id) {
    if (id === 'deen-for-me-modal') unlockBadge('badge-deen');
    document.getElementById(id).style.display = 'block';
}

window.closeModal = function (id) {
    document.getElementById(id).style.display = 'none';
}

// Close modal if clicked outside
window.onclick = function (event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}
