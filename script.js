/**
 * ===================================
 * Technology Tracker - Event-Driven Programming Project
 * Mater Dei College - PF 302 Event Driven Programming
 * Student: [Your Name]
 * Instructor: Mr. Jhon Lyod M. Catalan
 * Presentation Date: April 13, 2026
 * 
 * This project demonstrates comprehensive event-driven programming
 * with multiple browser and user interaction events.
 * ===================================
 */

// ===================================
// GLOBAL VARIABLES AND STATE MANAGEMENT
// ===================================
const state = {
    sidebarOpen: false,
    searchBarOpen: false,
    currentView: 'grid',
    currentFilter: 'all',
    trackedItems: [],
    techItems: [],
    videoPlaying: false,
    scrollY: 0,
    windowWidth: window.innerWidth,
    searchQuery: ''
};

// ===================================
// DEFAULT TECHNOLOGY DATA
// ===================================
const defaultTechItems = [
    {
        id: 1,
        name: "GPT-5",
        category: "ai",
        url: "https://openai.com/gpt-5",
        image: "https://a.allegroimg.com/s512/114768/c150c9f14066968cf3ba97ae6efd/CHAT-GPT-PLUS-GPT-5-1-MIESIAC-30-DNI-PRYWATNE-KONTO-POLSKA-FV",
        description: "Ang GPT-5 gipaabot nga mao ang pinakalabaw nga AI model sa OpenAI, diin gidesinyo kini nga mas maalamon sa pagsulbad sa lisod nga mga problema, mas paspas mohatag og tubag, ug mas hanas na makig-istorya nga murag tinuod gayod nga tawo kon itandi sa mga karaan nga bersyon."
    },
    {
        id: 2,
        name: "iPhone 16 Pro",
        category: "mobile",
        url: "https://apple.com/iphone-16-pro",
        image: "https://idmphsmkuxkn.compat.objectstorage.us-ashburn-1.oraclecloud.com/cdn-bucket/uploads/2024/03/iPhone-16-Pro-Max-precio-lanzamiento-y-colores-disponibles.jpg",
        description: "Ang iPhone 16 Pro mao ang pinakabag-o nga high-end nga phone sa Apple nga mas dako og screen, mas paspas, ug duna’y bag-ong features sa camera."
    },
    {
        id: 3,
        name: "Mars Colony",
        category: "space",
        url: "https://spacex.com/starship",
        image: "https://i.pinimg.com/736x/85/04/4b/85044b5a30b057a59dc3d108c921a0cd.jpg",
        description: "Ang Mars Colony o kolonya sa Mars mao ang giplanong puy-anan sa mga tawo sa laing planeta, diin magtukod og mga high-tech nga istruktura aron makasugakod sa grabeng kabugnaw ug kakuwang sa hangin (oxygen) para mabuhi ang katawhan didto sa umaabot. ."
    },
    {
        id: 4,
        name: "Quantum Computer",
        category: "quantum",
        url: "https://www.cambridge.org/core/books/abs/quantum-mechanics/introduction-to-quantum-information-and-quantum-computing/330329253DE118CC1B21E1558EF5610D?gad_source=1",
        image: "https://assets.clevelandclinic.org/transform/2419787a-53b5-4f2a-aa36-47db8fa3ba79/ibm-quantum-system-one-ces-2020_50252942522_o_jpg",
        description: "Ang Quantum Computer mao ang usa ka super-advance nga matang sa kompyuter nga naggamit sa balaod sa quantum physics aron makasulbad sa mga problema nga dili makaya sa ordinaryong mga PC o bisan sa mga supercomputer karon sa mubo lang kaayo nga panahon."
    },
    {
        id: 5,
        name: "Neuralink Brain",
        category: "ai",
        url: "https://neuralink.com",
        image: "https://www.ijraset.com/images/text_version_uploads/4_294.png",
        description: "Ang Neuralink Brain Interface usa ka teknolohiya nga gihimo sa kompanya ni Elon Musk diin magbutang og gamay nga chip sa utok sa tawo aron direkta kining makasumpay ug makakontrol sa mga computer o gadgets gamit lang ang hunahuna."
    },
    {
        id: 6,
        name: "Internet of Things",
        category: "cybersecurity",
        url: "https://www.coursera.org/articles/internet-of-things",
        image: "https://www.cyberdb.co/wp-content/uploads/2022/12/iot.jpg",
        description: "Ang Internet of Things (IoT) nagpasabot sa pagsumpay sa mga ordinaryong gamit—sama sa suga, aircon, o bisan ang refrigerator—ngadto sa internet aron mas sayon kini kontrolon gamit ang cellphone ug awtomatiko kini nga makalihok base sa imong kinahanglan."
    },
    {
        id: 7,
        name: "Ethereum 3.0",
        category: "blockchain",
        url: "https://ethereum.org",
        image: "https://media.wired.com/photos/598a36a7f15ef46f2c68ebab/3:2/w_2560%2Cc_limit/iStock-696221484.jpg",
        description: "Ang Ethereum 3.0 mao ang giplanong sunod nga yugto sa Ethereum human sa diin tinguha niini nga mas mapapaspas pa ang mga transaksyon ug mas maminusan ang bayad o gas fees pinaagi sa teknolohiya nga gitawag og sharding."
    },
    {
        id: 8,
        name: "The Future Robots",
        category: "robotics",
        url: "https://bostondynamics.com/atlas",
        image: "https://www.simplilearn.com/ice9/free_resources_article_thumb/The_Future_of_Robotics.jpg",
        description: "Ang Future Human Robot o Humanoid Robot nagtumong sa mga robot nga gidesinyo nga murag tinuod nga tawo ang hitsura ug lihok, diin gamitan kini og Artificial Intelligence (AI) aron makahimo sa mga trabaho nga delikado o kapoy para sa mga tawo."
    }
];

// ===================================
// DOM ELEMENT REFERENCES
// ===================================
const elements = {
    // Preloader
    preloader: document.getElementById('preloader'),
    
    // Sidebar Elements
    sidebar: document.getElementById('sidebar'),
    menuToggle: document.getElementById('menuToggle'),
    closeSidebar: document.getElementById('closeSidebar'),
    mainContent: document.getElementById('mainContent'),
    
    // Search Elements
    searchBar: document.getElementById('searchBar'),
    searchToggle: document.getElementById('searchToggle'),
    searchClose: document.getElementById('searchClose'),
    searchInput: document.getElementById('searchInput'),
    
    // View Controls
    viewToggle: document.getElementById('viewToggle'),
    gridView: document.getElementById('gridView'),
    listView: document.getElementById('listView'),
    techGrid: document.getElementById('techGrid'),
    
    // Category Filters
    filterBtns: document.querySelectorAll('.filter-btn'),
    
    // Hero Section
    parallaxLayer: document.querySelector('.parallax-layer'),
    
    // Form Elements
    techForm: document.getElementById('techForm'),
    techName: document.getElementById('techName'),
    techCategory: document.getElementById('techCategory'),
    techURL: document.getElementById('techURL'),
    techImage: document.getElementById('techImage'),
    techDescription: document.getElementById('techDescription'),
    formMessage: document.getElementById('formMessage'),
    nameError: document.getElementById('nameError'),
    categoryError: document.getElementById('categoryError'),
    urlError: document.getElementById('urlError'),
    imageError: document.getElementById('imageError'),
    
    // Video Elements
    techVideo: document.getElementById('techVideo'),
    playPauseBtn: document.getElementById('playPauseBtn'),
    muteBtn: document.getElementById('muteBtn'),
    fullscreenBtn: document.getElementById('fullscreenBtn'),
    progressFill: document.getElementById('progressFill'),
    videoMessage: document.getElementById('videoMessage'),
    
    // Tracker Elements
    trackedItems: document.getElementById('trackedItems'),
    trackedCount: document.querySelector('.tracked-count'),
    clearTracker: document.getElementById('clearTracker'),
    
    // Stats Elements
    totalItems: document.getElementById('totalItems'),
    
    // Clock Elements
    clockTime: document.getElementById('clockTime'),
    clockDate: document.getElementById('clockDate'),
    
    // Animation Elements
    fadeElements: document.querySelectorAll('.fade-in-on-scroll')
};

// ===================================
// PAGE LOAD EVENT - Initialization behavior when page loads
// This event fires when the entire page has finished loading
// ===================================
window.addEventListener('load', () => {
    console.log('🚀 Page loaded successfully - Initializing Technology Tracker');
    
    // Initialize the application
    initializeApp();
});

/**
 * Initialize the application with all necessary setup
 */
function initializeApp() {
    // Load default tech items
    loadDefaultTechItems();
    
    // Initialize scroll animations
    initializeScrollAnimations();
    
    // Start live clock
    startLiveClock();
    
    // Initialize hero statistics
    animateHeroStats();
    
    // Load tracked items from localStorage
    loadTrackedItems();
    
    // Hide preloader after initialization
    setTimeout(() => {
        hidePreloader();
    }, 2000);
    
    console.log('✅ Application initialized successfully');
}

/**
 * Hide the preloader with smooth animation
 */
function hidePreloader() {
    elements.preloader.classList.add('hidden');
    console.log('🎬 Preloader hidden - Application ready');
}

/**
 * Load default technology items into the state
 */
function loadDefaultTechItems() {
    state.techItems = [...defaultTechItems];
    renderTechItems();
    updateStats();
    console.log('📦 Default tech items loaded:', state.techItems.length);
}

// ===================================
// BUTTON CLICK EVENTS - Interactive button actions
// Multiple buttons with different functionalities
// ===================================

/**
 * Menu Toggle Button - Opens/Closes Sidebar
 */
elements.menuToggle.addEventListener('click', () => {
    console.log('📱 Menu toggle clicked - Toggling sidebar');
    toggleSidebar();
});

/**
 * Close Sidebar Button
 */
elements.closeSidebar.addEventListener('click', () => {
    console.log('❌ Close sidebar clicked - Closing sidebar');
    closeSidebar();
});

/**
 * Search Toggle Button - Opens/Closes Search Bar
 */
elements.searchToggle.addEventListener('click', () => {
    console.log('🔍 Search toggle clicked - Toggling search bar');
    toggleSearchBar();
});

/**
 * Search Close Button
 */
elements.searchClose.addEventListener('click', () => {
    console.log('❌ Search close clicked - Closing search bar');
    closeSearchBar();
});

/**
 * View Toggle Buttons - Switch between Grid and List views
 */
elements.gridView.addEventListener('click', () => {
    console.log('📊 Grid view clicked - Switching to grid view');
    switchToGridView();
});

elements.listView.addEventListener('click', () => {
    console.log('📋 List view clicked - Switching to list view');
    switchToListView();
});

/**
 * Category Filter Buttons - Filter tech items by category
 */
elements.filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-category');
        console.log(`🏷️ Filter clicked: ${category}`);
        filterByCategory(category);
    });
});

/**
 * Clear Tracker Button - Remove all tracked items
 */
elements.clearTracker.addEventListener('click', () => {
    console.log('🗑️ Clear tracker clicked - Removing all items');
    clearAllTrackedItems();
});

// ===================================
// KEYBOARD EVENTS - Key press interactions
// ESC key to close sidebar, Ctrl+K for search, keyboard shortcuts
// ===================================

/**
 * Global keyboard event handler
 */
document.addEventListener('keydown', (e) => {
    console.log(`⌨️ Key pressed: ${e.key}${e.ctrlKey ? ' (Ctrl)' : ''}${e.metaKey ? ' (Cmd)' : ''}`);
    
    // ESC key - Close sidebar, search bar, or modal
    if (e.key === 'Escape') {
        console.log('🔑 ESC key pressed - Closing active elements');
        if (state.searchBarOpen) {
            closeSearchBar();
        } else if (state.sidebarOpen) {
            closeSidebar();
        }
    }
    
    // Keyboard shortcuts with Ctrl/Cmd
    if (e.ctrlKey || e.metaKey) {
        switch(e.key.toLowerCase()) {
            case 'k':
                e.preventDefault();
                console.log('🔑 Ctrl+K pressed - Toggling search bar');
                toggleSearchBar();
                break;
            case 'm':
                e.preventDefault();
                console.log('🔑 Ctrl+M pressed - Toggling sidebar');
                toggleSidebar();
                break;
            case 'g':
                e.preventDefault();
                console.log('🔑 Ctrl+G pressed - Switching to grid view');
                switchToGridView();
                break;
            case 'l':
                e.preventDefault();
                console.log('🔑 Ctrl+L pressed - Switching to list view');
                switchToListView();
                break;
        }
    }
});

/**
 * Search input event - Real-time search filtering
 */
elements.searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    state.searchQuery = query;
    console.log(`🔍 Search query: "${query}"`);
    filterTechItems();
});

// ===================================
// FORM SUBMISSION EVENT - Form handling and validation
// ===================================

/**
 * Tech form submission handler
 */
elements.techForm.addEventListener('submit', (e) => {
    e.preventDefault();
    console.log('📝 Form submitted - Validating and processing');
    
    // Clear previous errors
    clearFormErrors();
    
    // Get form values
    const formData = {
        name: elements.techName.value.trim(),
        category: elements.techCategory.value,
        url: elements.techURL.value.trim(),
        image: elements.techImage.value.trim() || `https://picsum.photos/seed/${elements.techName.value.trim().replace(/\s+/g, '-').toLowerCase()}/500/300.jpg`,
        description: elements.techDescription.value.trim()
    };
    
    // Validate form
    if (validateTechForm(formData)) {
        // Add new tech item
        addTechItem(formData);
        
        // Show success message
        showFormMessage('Technology added successfully!', 'success');
        
        // Reset form
        elements.techForm.reset();
        
        // Scroll to tech items section
        document.getElementById('techItems').scrollIntoView({ behavior: 'smooth' });
        
        console.log('✅ New technology item added:', formData.name);
    }
});

/**
 * Real-time validation feedback
 */
elements.techName.addEventListener('blur', () => {
    validateName(elements.techName.value.trim());
});

elements.techCategory.addEventListener('blur', () => {
    validateCategory(elements.techCategory.value);
});

elements.techURL.addEventListener('blur', () => {
    validateURL(elements.techURL.value.trim());
});

// ===================================
// SCROLL EVENTS - Scroll triggers animations and interactions
// ===================================

/**
 * Window scroll event handler
 */
let scrollTimer;
window.addEventListener('scroll', () => {
    // Update scroll position
    state.scrollY = window.scrollY;
    
    // Parallax effect for hero image
    updateParallax();
    
    // Scroll animations for elements
    updateScrollAnimations();
    
    // Update video progress bar if video is playing
    if (state.videoPlaying && elements.techVideo.duration) {
        updateVideoProgress();
    }
    
    // Debounced scroll logging for performance
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
        console.log(`📜 Scroll position: ${state.scrollY}px`);
    }, 100);
});

// ===================================
// WINDOW RESIZE EVENT - Layout adjusts dynamically to screen size
// ===================================

/**
 * Window resize event handler
 */
let resizeTimer;
window.addEventListener('resize', () => {
    const newWidth = window.innerWidth;
    console.log(`📐 Window resized from ${state.windowWidth}px to ${newWidth}px`);
    
    state.windowWidth = newWidth;
    
    // Auto-switch view based on screen size
    if (newWidth <= 768 && state.currentView === 'grid') {
        switchToListView();
    } else if (newWidth > 768 && state.currentView === 'list') {
        switchToGridView();
    }
    
    // Close sidebar on mobile if open
    if (newWidth <= 768 && state.sidebarOpen) {
        closeSidebar();
    }
    
    // Reinitialize animations if needed
    updateScrollAnimations();
    
    // Debounced resize logging
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        console.log('📐 Resize handling complete');
    }, 250);
});

// ===================================
// HOVER EVENTS - Interactive hover effects on elements
// ===================================

/**
 * Hover effects will be handled through CSS classes
 * Additional hover interactions can be added here if needed
// ===================================

/**
 * Video Events - Video start, pause, and end events
 */
elements.techVideo.addEventListener('play', () => {
    console.log('▶️ Video started playing');
    state.videoPlaying = true;
    elements.playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
    elements.videoMessage.innerHTML = '<p>Video is playing...</p>';
    elements.videoMessage.classList.remove('show-prompt');
});

elements.techVideo.addEventListener('pause', () => {
    console.log('⏸️ Video paused');
    state.videoPlaying = false;
    elements.playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
    elements.videoMessage.innerHTML = '<p>Video paused</p>';
    elements.videoMessage.classList.remove('show-prompt');
});

elements.techVideo.addEventListener('ended', () => {
    console.log('🏁 Video ended');
    state.videoPlaying = false;
    elements.playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
    elements.videoMessage.innerHTML = '<p>🎬 Video ended! <a href="#" onclick="showMoreVideos()">Watch more tech videos</a></p>';
    elements.videoMessage.classList.add('show-prompt');
});

// Intersection Observer to play video when scrolled into view
const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            elements.techVideo.play();
            console.log('📹 Video auto-playing on scroll');
        } else {
            elements.techVideo.pause();
        }
    });
}, { threshold: 0.5 });

if (elements.techVideo) {
    videoObserver.observe(elements.techVideo);
}

elements.techVideo.addEventListener('timeupdate', () => {
    if (state.videoPlaying) {
        updateVideoProgress();
    }
});

elements.techVideo.addEventListener('loadedmetadata', () => {
    console.log('📹 Video metadata loaded');
    elements.videoMessage.innerHTML = '<p>Video loaded and ready to play</p>';
});

elements.techVideo.addEventListener('error', () => {
    console.error('❌ Video error occurred');
    elements.videoMessage.innerHTML = '<p>Error loading video. Please try again later.</p>';
});

/**
 * Custom video controls
 */
elements.playPauseBtn.addEventListener('click', toggleVideoPlayPause);
elements.muteBtn.addEventListener('click', toggleVideoMute);
elements.fullscreenBtn.addEventListener('click', toggleVideoFullscreen);

/**
 * Video progress bar click
 */
document.querySelector('.video-progress').addEventListener('click', (e) => {
    const progressBar = e.currentTarget;
    const clickX = e.offsetX;
    const width = progressBar.offsetWidth;
    const percentage = clickX / width;
    
    if (elements.techVideo.duration) {
        elements.techVideo.currentTime = percentage * elements.techVideo.duration;
        console.log(`⏩ Video seeked to ${Math.round(percentage * 100)}%`);
    }
});

// ===================================
// CORE FUNCTIONS - Event handling logic
// ===================================

/**
 * Toggle sidebar open/closed
 */
function toggleSidebar() {
    state.sidebarOpen = !state.sidebarOpen;
    
    if (state.sidebarOpen) {
        elements.sidebar.classList.add('active');
        elements.mainContent.classList.add('sidebar-active');
        console.log('📂 Sidebar opened');
    } else {
        closeSidebar();
    }
}

/**
 * Close sidebar
 */
function closeSidebar() {
    state.sidebarOpen = false;
    elements.sidebar.classList.remove('active');
    elements.mainContent.classList.remove('sidebar-active');
    console.log('📂 Sidebar closed');
}

/**
 * Toggle search bar open/closed
 */
function toggleSearchBar() {
    state.searchBarOpen = !state.searchBarOpen;
    
    if (state.searchBarOpen) {
        elements.searchBar.classList.add('active');
        elements.searchInput.focus();
        console.log('🔍 Search bar opened');
    } else {
        closeSearchBar();
    }
}

/**
 * Close search bar
 */
function closeSearchBar() {
    state.searchBarOpen = false;
    elements.searchBar.classList.remove('active');
    elements.searchInput.value = '';
    state.searchQuery = '';
    filterTechItems();
    console.log('🔍 Search bar closed');
}

/**
 * Switch to grid view
 */
function switchToGridView() {
    state.currentView = 'grid';
    elements.techGrid.classList.remove('list-view');
    elements.gridView.classList.add('active');
    elements.listView.classList.remove('active');
    elements.viewToggle.innerHTML = '<i class="fas fa-th"></i>';
    console.log('📊 Switched to grid view');
}

/**
 * Switch to list view
 */
function switchToListView() {
    state.currentView = 'list';
    elements.techGrid.classList.add('list-view');
    elements.listView.classList.add('active');
    elements.gridView.classList.remove('active');
    elements.viewToggle.innerHTML = '<i class="fas fa-list"></i>';
    console.log('📋 Switched to list view');
}

/**
 * Filter tech items by category
 */
function filterByCategory(category) {
    state.currentFilter = category;
    
    // Update active filter button
    elements.filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-category') === category) {
            btn.classList.add('active');
        }
    });
    
    // Re-render tech items
    renderTechItems();
    console.log(`🏷️ Filtered by category: ${category}`);
}

/**
 * Filter tech items based on search query
 */
function filterTechItems() {
    renderTechItems();
}

/**
 * Get filtered tech items
 */
function getFilteredTechItems() {
    let filtered = state.techItems;
    
    // Filter by category
    if (state.currentFilter !== 'all') {
        filtered = filtered.filter(item => item.category === state.currentFilter);
    }
    
    // Filter by search query
    if (state.searchQuery) {
        filtered = filtered.filter(item => 
            item.name.toLowerCase().includes(state.searchQuery) ||
            item.description.toLowerCase().includes(state.searchQuery)
        );
    }
    
    return filtered;
}

/**
 * Render tech items to the DOM
 */
function renderTechItems() {
    const filteredItems = getFilteredTechItems();
    const techGrid = elements.techGrid;
    
    if (filteredItems.length === 0) {
        techGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <i class="fas fa-search"></i>
                <p>No technology items found matching your criteria.</p>
            </div>
        `;
        return;
    }
    
    techGrid.innerHTML = filteredItems.map(item => `
        <div class="tech-card fade-in-on-scroll" data-id="${item.id}">
            <div class="tech-card-image">
                <img src="${item.image}" alt="${item.name}" class="card-img">
                <div class="tech-card-header">
                    <span class="tech-category">${getCategoryLabel(item.category)}</span>
                </div>
            </div>
            <div class="tech-card-content">
                <h3 class="tech-title">${item.name}</h3>
                <p class="tech-description">${item.description}</p>
            </div>
            <div class="tech-card-footer">
                <a href="${item.url}" target="_blank" class="tech-url">
                    <i class="fas fa-external-link-alt"></i> View Details
                </a>
                <div class="tech-actions">
                    ${isTracked(item.id) ? 
                        `<button class="remove-tracker-btn" onclick="removeFromTracker(${item.id})">
                            <i class="fas fa-minus"></i> Remove
                        </button>` :
                        `<button class="add-tracker-btn" onclick="addToTracker(${item.id})">
                            <i class="fas fa-plus"></i> Add to Tracker
                        </button>`
                    }
                </div>
            </div>
        </div>
    `).join('');
    
    // Re-initialize scroll animations for new elements
    initializeScrollAnimations();
    console.log(`🎨 Rendered ${filteredItems.length} tech items`);
}

/**
 * Get category display label
 */
function getCategoryLabel(category) {
    const labels = {
        ai: 'AI & ML',
        mobile: 'Mobile',
        space: 'Space',
        quantum: 'Quantum',
        cybersecurity: 'Security',
        blockchain: 'Blockchain',
        robotics: 'Robotics'
    };
    return labels[category] || category;
}

/**
 * Check if item is tracked
 */
function isTracked(itemId) {
    return state.trackedItems.some(item => item.id === itemId);
}

/**
 * Add item to tracker
 */
function addToTracker(itemId) {
    const techItem = state.techItems.find(item => item.id === itemId);
    if (techItem && !isTracked(itemId)) {
        state.trackedItems.push(techItem);
        saveTrackedItems();
        renderTechItems();
        renderTrackedItems();
        updateStats();
        console.log(`➕ Added to tracker: ${techItem.name}`);
    }
}

/**
 * Remove item from tracker
 */
function removeFromTracker(itemId) {
    const techItem = state.trackedItems.find(item => item.id === itemId);
    state.trackedItems = state.trackedItems.filter(item => item.id !== itemId);
    saveTrackedItems();
    renderTechItems();
    renderTrackedItems();
    updateStats();
    console.log(`➖ Removed from tracker: ${techItem?.name || 'Unknown'}`);
}

/**
 * Clear all tracked items
 */
function clearAllTrackedItems() {
    if (state.trackedItems.length === 0) return;
    
    if (confirm('Are you sure you want to clear all tracked items?')) {
        state.trackedItems = [];
        saveTrackedItems();
        renderTechItems();
        renderTrackedItems();
        updateStats();
        console.log('🗑️ Cleared all tracked items');
    }
}

/**
 * Render tracked items
 */
function renderTrackedItems() {
    const trackedContainer = elements.trackedItems;
    
    if (state.trackedItems.length === 0) {
        trackedContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <p>No items tracked yet. Click "Add to Tracker" on any tech item!</p>
            </div>
        `;
        elements.trackedCount.textContent = '0 items tracked';
        return;
    }
    
    trackedContainer.innerHTML = state.trackedItems.map(item => `
        <div class="tracked-item">
            <div class="tracked-item-image">
                <img src="${item.image}" alt="${item.name}" class="tracked-img">
            </div>
            <div class="tracked-item-content">
                <div class="tracked-item-header">
                    <span class="tech-category">${getCategoryLabel(item.category)}</span>
                    <button class="remove-tracker-btn" onclick="removeFromTracker(${item.id})">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <h4 class="tech-title">${item.name}</h4>
                <p class="tech-description">${item.description}</p>
                <a href="${item.url}" target="_blank" class="tech-url">
                    <i class="fas fa-external-link-alt"></i> View Details
                </a>
            </div>
        </div>
    `).join('');
    
    elements.trackedCount.textContent = `${state.trackedItems.length} items tracked`;
}

/**
 * Save tracked items to localStorage
 */
function saveTrackedItems() {
    localStorage.setItem('trackedTechItems', JSON.stringify(state.trackedItems));
}

/**
 * Load tracked items from localStorage
 */
function loadTrackedItems() {
    const saved = localStorage.getItem('trackedTechItems');
    if (saved) {
        state.trackedItems = JSON.parse(saved);
        renderTrackedItems();
        updateStats();
        console.log('💾 Loaded tracked items from localStorage');
    }
}

/**
 * Update statistics
 */
function updateStats() {
    elements.totalItems.textContent = state.techItems.length;
}

// ===================================
// FORM VALIDATION FUNCTIONS
// ===================================

/**
 * Validate tech form data
 */
function validateTechForm(data) {
    let isValid = true;
    
    if (!validateName(data.name)) isValid = false;
    if (!validateCategory(data.category)) isValid = false;
    if (!validateURL(data.url)) isValid = false;
    
    return isValid;
}

/**
 * Validate name field
 */
function validateName(name) {
    if (name.length < 2) {
        showFormError('nameError', 'Name must be at least 2 characters long');
        return false;
    }
    return true;
}

/**
 * Validate category field
 */
function validateCategory(category) {
    if (!category) {
        showFormError('categoryError', 'Please select a category');
        return false;
    }
    return true;
}

/**
 * Validate URL field
 */
function validateURL(url) {
    const urlRegex = /^https?:\/\/.+/i;
    if (!urlRegex.test(url)) {
        showFormError('urlError', 'Please enter a valid URL (http:// or https://)');
        return false;
    }
    return true;
}

/**
 * Show form error message
 */
function showFormError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    
    // Add red border to input
    const inputElement = errorElement.previousElementSibling;
    if (inputElement) {
        inputElement.style.borderColor = 'var(--neon-pink)';
    }
}

/**
 * Clear all form errors
 */
function clearFormErrors() {
    elements.nameError.textContent = '';
    elements.categoryError.textContent = '';
    elements.urlError.textContent = '';
    
    // Reset input borders
    elements.techName.style.borderColor = '';
    elements.techCategory.style.borderColor = '';
    elements.techURL.style.borderColor = '';
}

/**
 * Show form message
 */
function showFormMessage(message, type) {
    elements.formMessage.textContent = message;
    elements.formMessage.className = `form-message ${type}`;
    elements.formMessage.style.display = 'block';
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        elements.formMessage.style.display = 'none';
    }, 5000);
}

/**
 * Add new tech item
 */
function addTechItem(data) {
    const newItem = {
        id: Date.now(),
        ...data
    };
    
    state.techItems.unshift(newItem);
    renderTechItems();
    updateStats();
    console.log('➕ New tech item added:', newItem);
}

// ===================================
// VIDEO CONTROL FUNCTIONS
// ===================================

/**
 * Toggle video play/pause
 */
function toggleVideoPlayPause() {
    if (state.videoPlaying) {
        elements.techVideo.pause();
    } else {
        elements.techVideo.play();
    }
}

/**
 * Toggle video mute
 */
function toggleVideoMute() {
    elements.techVideo.muted = !elements.techVideo.muted;
    elements.muteBtn.innerHTML = elements.techVideo.muted ? 
        '<i class="fas fa-volume-mute"></i>' : 
        '<i class="fas fa-volume-up"></i>';
    console.log(`🔊 Video ${elements.techVideo.muted ? 'muted' : 'unmuted'}`);
}

/**
 * Toggle video fullscreen
 */
function toggleVideoFullscreen() {
    if (!document.fullscreenElement) {
        elements.techVideo.requestFullscreen();
        elements.fullscreenBtn.innerHTML = '<i class="fas fa-compress"></i>';
    } else {
        document.exitFullscreen();
        elements.fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
    }
}

/**
 * Update video progress bar
 */
function updateVideoProgress() {
    if (elements.techVideo.duration) {
        const percentage = (elements.techVideo.currentTime / elements.techVideo.duration) * 100;
        elements.progressFill.style.width = `${percentage}%`;
    }
}

/**
 * Show more videos (placeholder function)
 */
function showMoreVideos() {
    alert('More videos feature coming soon! This would open a video gallery.');
}

// ===================================
// PARALLAX AND ANIMATION FUNCTIONS
// ===================================

/**
 * Update parallax effect
 */
function updateParallax() {
    if (elements.parallaxLayer) {
        const scrolled = window.scrollY;
        const speed = 0.5;
        const yPos = -(scrolled * speed);
        elements.parallaxLayer.style.transform = `translateY(${yPos}px)`;
    }
}

/**
 * Initialize scroll animations
 */
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                console.log(`👁️ Element scrolled into view: ${entry.target.className}`);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.fade-in-on-scroll').forEach(element => {
        observer.observe(element);
    });
}

/**
 * Update scroll animations
 */
function updateScrollAnimations() {
    document.querySelectorAll('.fade-in-on-scroll').forEach(element => {
        const rect = element.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            element.classList.add('visible');
        }
    });
}

/**
 * Animate hero statistics
 */
function animateHeroStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateNumber = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.floor(current);
                requestAnimationFrame(updateNumber);
            } else {
                stat.textContent = target;
            }
        };
        
        updateNumber();
    });
}

// ===================================
// LIVE CLOCK FUNCTION
// ===================================

/**
 * Start live clock
 */
function startLiveClock() {
    updateClock();
    setInterval(updateClock, 1000);
    console.log('🕐 Live clock started');
}

/**
 * Update clock display
 */
function updateClock() {
    const now = new Date();
    
    // Time
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    elements.clockTime.textContent = `${hours}:${minutes}:${seconds}`;
    
    // Date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    elements.clockDate.textContent = now.toLocaleDateString('en-US', options);
}

// ===================================
// UTILITY FUNCTIONS
// ===================================

/**
 * Debounce function for performance optimization
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Error handling for global events
 */
window.addEventListener('error', (e) => {
    console.error('❌ Global error caught:', e.error);
});

/**
 * Console logging for development
 */
console.log('🎯 Technology Tracker JavaScript loaded successfully');
console.log('⚡ Event-driven programming project initialized');
console.log('🎮 All event listeners attached and ready');
