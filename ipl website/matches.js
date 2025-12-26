// ===================================
// Matches Page Logic
// ===================================

let allMatches = {
    upcoming: [],
    completed: []
};

let filteredMatches = {
    upcoming: [],
    completed: []
};

// ===================================
// Render Functions
// ===================================

/**
 * Render upcoming matches
 */
function renderUpcomingMatches(matches) {
    const container = document.getElementById('upcomingMatchesContainer');
    const noMatches = document.getElementById('noUpcomingMatches');
    
    if (!container) return;
    
    if (!matches || matches.length === 0) {
        container.style.display = 'none';
        if (noMatches) noMatches.style.display = 'flex';
        return;
    }
    
    container.style.display = 'flex';
    if (noMatches) noMatches.style.display = 'none';
    
    container.innerHTML = matches.map(match => {
        const countdown = getCountdown(match.date, match.time);
        
        return `
            <div class="match-card">
                <div class="match-info">
                    <div class="match-detail">
                        <span class="detail-icon">⏱️</span>
                        <span style="font-weight: 700; color: var(--primary);">${countdown}</span>
                    </div>
                </div>
                <div class="match-teams">
                    <div class="team">
                        <div class="team-name">${match.team1}</div>
                    </div>
                    <div class="match-vs">VS</div>
                    <div class="team">
                        <div class="team-name">${match.team2}</div>
                    </div>
                </div>
                <div class="match-info">
                    <div class="match-detail">
                        <span class="detail-icon">📅</span>
                        <span>${formatDate(match.date)} • ${match.time} IST</span>
                    </div>
                    <div class="match-detail">
                        <span class="detail-icon">📍</span>
                        <span>${match.venue}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Render completed matches
 */
function renderCompletedMatches(matches) {
    const container = document.getElementById('completedMatchesContainer');
    const noMatches = document.getElementById('noCompletedMatches');
    
    if (!container) return;
    
    if (!matches || matches.length === 0) {
        container.style.display = 'none';
        if (noMatches) noMatches.style.display = 'flex';
        return;
    }
    
    container.style.display = 'flex';
    if (noMatches) noMatches.style.display = 'none';
    
    container.innerHTML = matches.map(match => `
        <div class="match-card">
            <span class="match-status" style="background: var(--success);">COMPLETED</span>
            <div class="match-teams">
                <div class="team">
                    <div class="team-name">${match.team1}</div>
                    <div class="team-score">${match.team1Score}</div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary);">${match.team1Overs}</div>
                </div>
                <div class="match-vs">VS</div>
                <div class="team">
                    <div class="team-name">${match.team2}</div>
                    <div class="team-score">${match.team2Score}</div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary);">${match.team2Overs}</div>
                </div>
            </div>
            <div class="match-info">
                <div class="match-detail">
                    <span class="detail-icon">🏆</span>
                    <span style="font-weight: 600; color: var(--success);">${match.result}</span>
                </div>
                <div class="match-detail">
                    <span class="detail-icon">📅</span>
                    <span>${formatDate(match.date)}</span>
                </div>
                <div class="match-detail">
                    <span class="detail-icon">📍</span>
                    <span>${match.venue}</span>
                </div>
                ${match.manOfTheMatch ? `
                    <div class="match-detail">
                        <span class="detail-icon">⭐</span>
                        <span>Man of the Match: ${match.manOfTheMatch}</span>
                    </div>
                ` : ''}
            </div>
        </div>
    `).join('');
}

/**
 * Update match counts
 */
function updateMatchCounts() {
    const upcomingCount = document.getElementById('upcomingCount');
    const completedCount = document.getElementById('completedCount');
    
    if (upcomingCount) upcomingCount.textContent = filteredMatches.upcoming.length;
    if (completedCount) completedCount.textContent = filteredMatches.completed.length;
}

// ===================================
// Filtering
// ===================================

/**
 * Filter matches by team
 */
function filterByTeam(matches, teamFilter) {
    if (teamFilter === 'all') return matches;
    
    return matches.filter(match => {
        const team1Lower = match.team1.toLowerCase();
        const team2Lower = match.team2.toLowerCase();
        return team1Lower.includes(teamFilter) || team2Lower.includes(teamFilter);
    });
}

/**
 * Filter matches by date
 */
function filterByDate(matches, dateFilter) {
    if (!dateFilter) return matches;
    
    return matches.filter(match => match.date === dateFilter);
}

/**
 * Apply all filters
 */
function applyFilters() {
    const teamFilter = document.getElementById('teamFilter')?.value || 'all';
    const dateFilter = document.getElementById('dateFilter')?.value || '';
    
    // Filter upcoming matches
    filteredMatches.upcoming = allMatches.upcoming;
    filteredMatches.upcoming = filterByTeam(filteredMatches.upcoming, teamFilter);
    filteredMatches.upcoming = filterByDate(filteredMatches.upcoming, dateFilter);
    
    // Filter completed matches
    filteredMatches.completed = allMatches.completed;
    filteredMatches.completed = filterByTeam(filteredMatches.completed, teamFilter);
    filteredMatches.completed = filterByDate(filteredMatches.completed, dateFilter);
    
    // Re-render
    const activeTab = document.querySelector('.tab-btn.active')?.dataset.tab;
    if (activeTab === 'upcoming') {
        renderUpcomingMatches(filteredMatches.upcoming);
    } else {
        renderCompletedMatches(filteredMatches.completed);
    }
    
    updateMatchCounts();
}

/**
 * Reset filters
 */
function resetFilters() {
    const teamFilter = document.getElementById('teamFilter');
    const dateFilter = document.getElementById('dateFilter');
    
    if (teamFilter) teamFilter.value = 'all';
    if (dateFilter) dateFilter.value = '';
    
    applyFilters();
}

// ===================================
// Tabs
// ===================================

/**
 * Switch tabs
 */
function switchTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`)?.classList.add('active');
    
    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`${tabName}Tab`)?.classList.add('active');
    
    // Render appropriate matches
    if (tabName === 'upcoming') {
        renderUpcomingMatches(filteredMatches.upcoming);
    } else {
        renderCompletedMatches(filteredMatches.completed);
    }
}

// ===================================
// Data Loading
// ===================================

/**
 * Load all matches
 */
async function loadAllMatches() {
    showLoading();
    
    try {
        const [upcoming, completed] = await Promise.all([
            getUpcomingMatches(),
            getRecentMatches()
        ]);
        
        allMatches.upcoming = upcoming;
        allMatches.completed = completed;
        
        // Initial render with no filters
        filteredMatches.upcoming = [...allMatches.upcoming];
        filteredMatches.completed = [...allMatches.completed];
        
        // Render initial tab (upcoming)
        renderUpcomingMatches(filteredMatches.upcoming);
        updateMatchCounts();
        
    } catch (error) {
        console.error('Error loading matches:', error);
        showError('Failed to load matches. Please try again.');
    } finally {
        hideLoading();
    }
}

// ===================================
// Event Listeners
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Load matches
    loadAllMatches();
    
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            switchTab(btn.dataset.tab);
        });
    });
    
    // Filters
    const teamFilter = document.getElementById('teamFilter');
    const dateFilter = document.getElementById('dateFilter');
    const resetBtn = document.getElementById('resetFilters');
    
    if (teamFilter) {
        teamFilter.addEventListener('change', applyFilters);
    }
    
    if (dateFilter) {
        dateFilter.addEventListener('change', applyFilters);
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', resetFilters);
    }
});