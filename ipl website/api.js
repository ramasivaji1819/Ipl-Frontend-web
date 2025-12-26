// ===================================
// API Configuration & Handler
// ===================================

const API_CONFIG = {
    // RapidAPI configuration (users need to add their own API key)
    RAPIDAPI_KEY: 'YOUR_RAPIDAPI_KEY_HERE', // Replace with actual key
    RAPIDAPI_HOST: 'cricbuzz-cricket.p.rapidapi.com',
    BASE_URL: 'https://cricbuzz-cricket.p.rapidapi.com',
    
    // Endpoints
    ENDPOINTS: {
        LIVE_MATCHES: '/matches/v1/live',
        RECENT_MATCHES: '/matches/v1/recent',
        UPCOMING_MATCHES: '/matches/v1/upcoming',
        MATCH_DETAILS: '/mcenter/v1/',
        POINTS_TABLE: '/stats/v1/series/2024/points-table',
    }
};

// ===================================
// Mock Data for Demo
// ===================================

const MOCK_DATA = {
    liveMatches: [
        {
            id: 1,
            team1: 'Mumbai Indians',
            team2: 'Chennai Super Kings',
            team1Score: '185/6',
            team2Score: '142/8',
            team1Overs: '(20)',
            team2Overs: '(18.2)',
            status: 'LIVE',
            venue: 'Wankhede Stadium, Mumbai',
            currentRunRate: '7.75',
            requiredRunRate: '26.40',
            result: 'MI won by 43 runs'
        },
        {
            id: 2,
            team1: 'Royal Challengers Bangalore',
            team2: 'Kolkata Knight Riders',
            team1Score: '203/5',
            team2Score: '156/4',
            team1Overs: '(20)',
            team2Overs: '(15)',
            status: 'LIVE',
            venue: 'M. Chinnaswamy Stadium, Bengaluru',
            currentRunRate: '10.40',
            requiredRunRate: '9.40'
        }
    ],
    
    recentMatches: [
        {
            id: 3,
            team1: 'Delhi Capitals',
            team2: 'Punjab Kings',
            team1Score: '195/7',
            team2Score: '192/8',
            team1Overs: '(20)',
            team2Overs: '(20)',
            status: 'Completed',
            result: 'DC won by 3 runs',
            date: '2025-03-24',
            venue: 'Arun Jaitley Stadium, Delhi',
            manOfTheMatch: 'Rishabh Pant'
        },
        {
            id: 4,
            team1: 'Sunrisers Hyderabad',
            team2: 'Rajasthan Royals',
            team1Score: '168/9',
            team2Score: '172/3',
            team1Overs: '(20)',
            team2Overs: '(18.4)',
            status: 'Completed',
            result: 'RR won by 7 wickets',
            date: '2025-03-23',
            venue: 'Rajiv Gandhi International Stadium, Hyderabad',
            manOfTheMatch: 'Jos Buttler'
        },
        {
            id: 5,
            team1: 'Gujarat Titans',
            team2: 'Lucknow Super Giants',
            team1Score: '212/3',
            team2Score: '208/6',
            team1Overs: '(20)',
            team2Overs: '(20)',
            status: 'Completed',
            result: 'GT won by 4 runs',
            date: '2025-03-22',
            venue: 'Narendra Modi Stadium, Ahmedabad',
            manOfTheMatch: 'Shubman Gill'
        }
    ],
    
    upcomingMatches: [
        {
            id: 6,
            team1: 'Mumbai Indians',
            team2: 'Royal Challengers Bangalore',
            date: '2025-03-26',
            time: '19:30',
            venue: 'Wankhede Stadium, Mumbai',
            status: 'Upcoming'
        },
        {
            id: 7,
            team1: 'Chennai Super Kings',
            team2: 'Kolkata Knight Riders',
            date: '2025-03-27',
            time: '15:30',
            venue: 'M. A. Chidambaram Stadium, Chennai',
            status: 'Upcoming'
        },
        {
            id: 8,
            team1: 'Delhi Capitals',
            team2: 'Sunrisers Hyderabad',
            date: '2025-03-27',
            time: '19:30',
            venue: 'Arun Jaitley Stadium, Delhi',
            status: 'Upcoming'
        },
        {
            id: 9,
            team1: 'Punjab Kings',
            team2: 'Rajasthan Royals',
            date: '2025-03-28',
            time: '19:30',
            venue: 'Punjab Cricket Association Stadium, Mohali',
            status: 'Upcoming'
        }
    ],
    
    pointsTable: [
        {
            rank: 1,
            team: 'Gujarat Titans',
            shortName: 'GT',
            played: 10,
            won: 8,
            lost: 2,
            noResult: 0,
            points: 16,
            nrr: '+0.892',
            status: 'qualified'
        },
        {
            rank: 2,
            team: 'Rajasthan Royals',
            shortName: 'RR',
            played: 10,
            won: 7,
            lost: 3,
            noResult: 0,
            points: 14,
            nrr: '+0.556',
            status: 'qualified'
        },
        {
            rank: 3,
            team: 'Lucknow Super Giants',
            shortName: 'LSG',
            played: 10,
            won: 7,
            lost: 3,
            noResult: 0,
            points: 14,
            nrr: '+0.334',
            status: 'contender'
        },
        {
            rank: 4,
            team: 'Mumbai Indians',
            shortName: 'MI',
            played: 10,
            won: 6,
            lost: 4,
            noResult: 0,
            points: 12,
            nrr: '+0.225',
            status: 'contender'
        },
        {
            rank: 5,
            team: 'Royal Challengers Bangalore',
            shortName: 'RCB',
            played: 10,
            won: 6,
            lost: 4,
            noResult: 0,
            points: 12,
            nrr: '-0.123',
            status: 'contender'
        },
        {
            rank: 6,
            team: 'Delhi Capitals',
            shortName: 'DC',
            played: 10,
            won: 5,
            lost: 5,
            noResult: 0,
            points: 10,
            nrr: '+0.089',
            status: 'contender'
        },
        {
            rank: 7,
            team: 'Chennai Super Kings',
            shortName: 'CSK',
            played: 10,
            won: 4,
            lost: 6,
            noResult: 0,
            points: 8,
            nrr: '-0.245',
            status: 'eliminated'
        },
        {
            rank: 8,
            team: 'Kolkata Knight Riders',
            shortName: 'KKR',
            played: 10,
            won: 4,
            lost: 6,
            noResult: 0,
            points: 8,
            nrr: '-0.334',
            status: 'eliminated'
        },
        {
            rank: 9,
            team: 'Sunrisers Hyderabad',
            shortName: 'SRH',
            played: 10,
            won: 3,
            lost: 7,
            noResult: 0,
            points: 6,
            nrr: '-0.567',
            status: 'eliminated'
        },
        {
            rank: 10,
            team: 'Punjab Kings',
            shortName: 'PBKS',
            played: 10,
            won: 2,
            lost: 8,
            noResult: 0,
            points: 4,
            nrr: '-0.889',
            status: 'eliminated'
        }
    ]
};

// ===================================
// API Functions
// ===================================

/**
 * Check if API key is configured
 */
function isAPIConfigured() {
    return API_CONFIG.RAPIDAPI_KEY !== 'YOUR_RAPIDAPI_KEY_HERE' && 
           API_CONFIG.RAPIDAPI_KEY.length > 0;
}

/**
 * Fetch data from API or return mock data
 */
async function fetchData(endpoint, useMock = true) {
    // For demo purposes, use mock data
    // In production, set useMock to false and configure API key
    if (useMock || !isAPIConfigured()) {
        console.log('Using mock data for demo');
        return getMockData(endpoint);
    }
    
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, {
            method: 'GET',
            headers: {
                'X-RapidAPI-Key': API_CONFIG.RAPIDAPI_KEY,
                'X-RapidAPI-Host': API_CONFIG.RAPIDAPI_HOST
            }
        });
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('API fetch error:', error);
        showError('Failed to fetch data from API. Using cached data.');
        return getMockData(endpoint);
    }
}

/**
 * Get mock data based on endpoint
 */
function getMockData(endpoint) {
    return new Promise((resolve) => {
        setTimeout(() => {
            if (endpoint.includes('live')) {
                resolve({ matches: MOCK_DATA.liveMatches });
            } else if (endpoint.includes('recent')) {
                resolve({ matches: MOCK_DATA.recentMatches });
            } else if (endpoint.includes('upcoming')) {
                resolve({ matches: MOCK_DATA.upcomingMatches });
            } else if (endpoint.includes('points-table')) {
                resolve({ pointsTable: MOCK_DATA.pointsTable });
            } else {
                resolve({ data: [] });
            }
        }, 500); // Simulate network delay
    });
}

/**
 * Get live matches
 */
async function getLiveMatches() {
    const data = await fetchData(API_CONFIG.ENDPOINTS.LIVE_MATCHES);
    return data.matches || [];
}

/**
 * Get recent matches
 */
async function getRecentMatches() {
    const data = await fetchData(API_CONFIG.ENDPOINTS.RECENT_MATCHES);
    return data.matches || [];
}

/**
 * Get upcoming matches
 */
async function getUpcomingMatches() {
    const data = await fetchData(API_CONFIG.ENDPOINTS.UPCOMING_MATCHES);
    return data.matches || [];
}

/**
 * Get points table
 */
async function getPointsTable() {
    const data = await fetchData(API_CONFIG.ENDPOINTS.POINTS_TABLE);
    return data.pointsTable || [];
}

/**
 * Get match details by ID
 */
async function getMatchDetails(matchId) {
    const data = await fetchData(`${API_CONFIG.ENDPOINTS.MATCH_DETAILS}${matchId}`);
    return data.match || null;
}

// ===================================
// UI Helper Functions
// ===================================

/**
 * Show loading overlay
 */
function showLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.classList.add('active');
    }
}

/**
 * Hide loading overlay
 */
function hideLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.classList.remove('active');
    }
}

/**
 * Show error toast
 */
function showError(message) {
    const toast = document.getElementById('errorToast');
    if (toast) {
        const messageElement = toast.querySelector('.toast-message');
        messageElement.textContent = message;
        toast.classList.add('active');
        
        setTimeout(() => {
            toast.classList.remove('active');
        }, 5000);
    }
}

/**
 * Format date
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
    });
}

/**
 * Calculate days until match
 */
function getDaysUntilMatch(dateString) {
    const matchDate = new Date(dateString);
    const today = new Date();
    const diffTime = matchDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    return `In ${diffDays} days`;
}

/**
 * Get countdown to match
 */
function getCountdown(dateString, timeString) {
    const matchDateTime = new Date(`${dateString} ${timeString}`);
    const now = new Date();
    const diff = matchDateTime - now;
    
    if (diff <= 0) return 'Started';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
}

// ===================================
// Theme Management
// ===================================

function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.querySelector('.theme-icon');
    
    if (!themeToggle || !themeIcon) return;
    
    const currentTheme = localStorage.getItem('theme') || 'dark';
    document.body.setAttribute('data-theme', currentTheme);
    themeIcon.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
    
    themeToggle.addEventListener('click', () => {
        const newTheme = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        themeIcon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    });
}

// ===================================
// Mobile Menu
// ===================================

function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!mobileMenuToggle || !navMenu) return;
    
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileMenuToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });
}

// ===================================
// Initialize
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileMenu();
    
    // Check if API is configured
    if (!isAPIConfigured()) {
        console.warn('API key not configured. Using mock data for demo.');
        console.info('To use real data, add your RapidAPI key in js/api.js');
    }
});