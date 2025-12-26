// ===================================
// Points Table Page Logic
// ===================================

let pointsTableData = [];

// ===================================
// Render Functions
// ===================================

/**
 * Render points table
 */
function renderPointsTable(teams) {
    const tbody = document.getElementById('pointsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = teams.map(team => `
        <tr class="${team.status}">
            <td class="rank-col">${team.rank}</td>
            <td class="team-col">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span>${team.team}</span>
                    ${team.rank <= 4 ? '<span style="font-size: 0.9rem;">🔥</span>' : ''}
                </div>
            </td>
            <td>${team.played}</td>
            <td>${team.won}</td>
            <td>${team.lost}</td>
            <td>${team.noResult}</td>
            <td style="font-family: var(--font-display); font-size: 1.1rem;">
                ${team.nrr}
            </td>
            <td class="points-col">${team.points}</td>
        </tr>
    `).join('');
}

/**
 * Calculate and display team statistics
 */
function displayTeamStats(teams) {
    if (!teams || teams.length === 0) return;
    
    // Most wins
    const mostWinsTeam = teams.reduce((max, team) => 
        team.won > max.won ? team : max
    , teams[0]);
    
    document.getElementById('mostWinsTeam').textContent = mostWinsTeam.shortName;
    document.getElementById('mostWinsValue').textContent = `${mostWinsTeam.won} wins`;
    
    // Best NRR
    const bestNRRTeam = teams.reduce((max, team) => 
        parseFloat(team.nrr) > parseFloat(max.nrr) ? team : max
    , teams[0]);
    
    document.getElementById('bestNRRTeam').textContent = bestNRRTeam.shortName;
    document.getElementById('bestNRRValue').textContent = bestNRRTeam.nrr;
    
    // Current form (based on recent wins)
    const formTeam = teams[0]; // Top team has best form
    const formString = 'W'.repeat(Math.min(5, formTeam.won));
    
    document.getElementById('bestFormTeam').textContent = formTeam.shortName;
    document.getElementById('bestFormValue').textContent = formString || 'N/A';
}

/**
 * Add playoff qualification info
 */
function addPlayoffInfo() {
    const qualified = pointsTableData.filter(t => t.status === 'qualified').length;
    const spots = 4 - qualified;
    
    if (spots > 0) {
        console.log(`${spots} playoff spot(s) remaining`);
    }
}

// ===================================
// Data Loading
// ===================================

/**
 * Load points table
 */
async function loadPointsTable() {
    showLoading();
    
    try {
        const data = await getPointsTable();
        pointsTableData = data;
        
        renderPointsTable(pointsTableData);
        displayTeamStats(pointsTableData);
        addPlayoffInfo();
        
    } catch (error) {
        console.error('Error loading points table:', error);
        showError('Failed to load points table. Please try again.');
    } finally {
        hideLoading();
    }
}

// ===================================
// Additional Features
// ===================================

/**
 * Highlight user's favorite team (if set)
 */
function highlightFavoriteTeam() {
    const favoriteTeam = localStorage.getItem('favoriteTeam');
    if (!favoriteTeam) return;
    
    const rows = document.querySelectorAll('.points-table tbody tr');
    rows.forEach(row => {
        const teamName = row.querySelector('.team-col')?.textContent.trim();
        if (teamName && teamName.includes(favoriteTeam)) {
            row.style.backgroundColor = 'rgba(0, 217, 255, 0.1)';
            row.style.borderLeft = '4px solid var(--primary)';
        }
    });
}

/**
 * Add sort functionality (optional enhancement)
 */
function addSortFunctionality() {
    const headers = document.querySelectorAll('.points-table th');
    headers.forEach((header, index) => {
        if (index === 0 || index === 1) return; // Skip rank and team columns
        
        header.style.cursor = 'pointer';
        header.addEventListener('click', () => {
            sortTable(index);
        });
    });
}

/**
 * Sort table by column
 */
function sortTable(columnIndex) {
    // This is a simplified version - you can enhance it
    console.log('Sort by column:', columnIndex);
}

// ===================================
// Event Listeners
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Load data
    loadPointsTable();
    
    // Add interactive features
    setTimeout(() => {
        highlightFavoriteTeam();
        // addSortFunctionality(); // Uncomment if you want sortable columns
    }, 500);
});