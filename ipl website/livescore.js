// ===================================
// Live Score Page Logic
// ===================================

let autoRefreshInterval;
const REFRESH_INTERVAL = 30000; // 30 seconds

// ===================================
// Render Functions
// ===================================

/**
 * Render live matches
 */
function renderLiveMatches(matches) {
    const container = document.getElementById('liveMatchesContainer');
    const noMatches = document.getElementById('noLiveMatches');
    
    if (!container) return;
    
    if (!matches || matches.length === 0) {
        container.style.display = 'none';
        if (noMatches) noMatches.style.display = 'flex';
        return;
    }
    
    container.style.display = 'grid';
    if (noMatches) noMatches.style.display = 'none';
    
    container.innerHTML = matches.map(match => `
        <div class="match-card">
            <span class="match-status">${match.status}</span>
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
                    <span class="detail-icon">📍</span>
                    <span>${match.venue}</span>
                </div>
                ${match.currentRunRate ? `
                    <div class="match-detail">
                        <span class="detail-icon">📊</span>
                        <span>CRR: ${match.currentRunRate}</span>
                    </div>
                ` : ''}
                ${match.requiredRunRate ? `
                    <div class="match-detail">
                        <span class="detail-icon">🎯</span>
                        <span>RRR: ${match.requiredRunRate}</span>
                    </div>
                ` : ''}
                ${match.result ? `
                    <div class="match-detail" style="color: var(--success); font-weight: 600;">
                        <span class="detail-icon">🏆</span>
                        <span>${match.result}</span>
                    </div>
                ` : ''}
            </div>
        </div>
    `).join('');
}

/**
 * Render recent matches
 */
function renderRecentMatches(matches) {
    const container = document.getElementById('recentMatchesContainer');
    if (!container) return;
    
    const recentMatches = matches.slice(0, 3); // Show only 3
    
    container.innerHTML = recentMatches.map(match => `
        <div class="match-item">
            <div class="match-teams-horizontal">
                <div class="team-horizontal">
                    ${match.team1}
                    <span class="score-horizontal">${match.team1Score}</span>
                </div>
                <div class="match-vs">VS</div>
                <div class="team-horizontal">
                    ${match.team2}
                    <span class="score-horizontal">${match.team2Score}</span>
                </div>
            </div>
            <div class="match-result">
                <div class="winner">${match.result}</div>
                <div style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 4px;">
                    ${formatDate(match.date)}
                </div>
                ${match.manOfTheMatch ? `
                    <div style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 2px;">
                        MoM: ${match.manOfTheMatch}
                    </div>
                ` : ''}
            </div>
        </div>
    `).join('');
}

/**
 * Render upcoming matches
 */
function renderUpcomingMatches(matches) {
    const container = document.getElementById('upcomingMatchesContainer');
    if (!container) return;
    
    const upcomingMatches = matches.slice(0, 3); // Show only 3
    
    container.innerHTML = upcomingMatches.map(match => `
        <div class="match-item">
            <div class="match-teams-horizontal">
                <div class="team-horizontal">${match.team1}</div>
                <div class="match-vs">VS</div>
                <div class="team-horizontal">${match.team2}</div>
            </div>
            <div class="match-result">
                <div style="font-weight: 600; color: var(--primary);">
                    ${getDaysUntilMatch(match.date)}
                </div>
                <div style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 4px;">
                    ${formatDate(match.date)} • ${match.time} IST
                </div>
                <div style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 2px;">
                    📍 ${match.venue}
                </div>
            </div>
        </div>
    `).join('');
}

/**
 * Update hero stats
 */
function updateHeroStats(liveCount, upcomingCount) {
    const liveCountEl = document.getElementById('liveMatchCount');
    const todayCountEl = document.getElementById('todayMatchCount');
    const upcomingCountEl = document.getElementById('upcomingMatchCount');
    
    if (liveCountEl) liveCountEl.textContent = liveCount;
    if (todayCountEl) todayCountEl.textContent = liveCount; // For demo
    if (upcomingCountEl) upcomingCountEl.textContent = upcomingCount;
}

// ===================================
// Data Loading
// ===================================

/**
 * Load all data
 */
async function loadAllData() {
    showLoading();
    
    try {
        const [liveMatches, recentMatches, upcomingMatches] = await Promise.all([
            getLiveMatches(),
            getRecentMatches(),
            getUpcomingMatches()
        ]);
        
        renderLiveMatches(liveMatches);
        renderRecentMatches(recentMatches);
        renderUpcomingMatches(upcomingMatches);
        updateHeroStats(liveMatches.length, upcomingMatches.length);
        
    } catch (error) {
        console.error('Error loading data:', error);
        showError('Failed to load match data. Please try again.');
    } finally {
        hideLoading();
    }
}

/**
 * Refresh live matches
 */
async function refreshLiveMatches() {
    try {
        const liveMatches = await getLiveMatches();
        renderLiveMatches(liveMatches);
        
        // Show success feedback
        const refreshBtn = document.getElementById('refreshBtn');
        if (refreshBtn) {
            const originalText = refreshBtn.innerHTML;
            refreshBtn.innerHTML = '<span class="refresh-icon">✓</span> Updated';
            setTimeout(() => {
                refreshBtn.innerHTML = originalText;
            }, 2000);
        }
    } catch (error) {
        console.error('Error refreshing data:', error);
        showError('Failed to refresh live scores.');
    }
}

/**
 * Start auto-refresh
 */
function startAutoRefresh() {
    if (autoRefreshInterval) {
        clearInterval(autoRefreshInterval);
    }
    
    autoRefreshInterval = setInterval(() => {
        refreshLiveMatches();
    }, REFRESH_INTERVAL);
}

/**
 * Stop auto-refresh
 */
function stopAutoRefresh() {
    if (autoRefreshInterval) {
        clearInterval(autoRefreshInterval);
        autoRefreshInterval = null;
    }
}

// ===================================
// Event Listeners
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Initial load
    loadAllData();
    
    // Start auto-refresh for live matches
    startAutoRefresh();
    
    // Manual refresh button
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', refreshLiveMatches);
    }
    
    // Stop auto-refresh when page is hidden
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stopAutoRefresh();
        } else {
            startAutoRefresh();
            refreshLiveMatches();
        }
    });
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    stopAutoRefresh();
});