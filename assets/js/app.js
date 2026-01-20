/**
 * BBAHub - Shared JavaScript Utilities
 * 
 * This file contains shared functionality for all pages.
 * Currently includes placeholder for future features.
 */

// ========================================
// SUBJECT DATA CONFIGURATION
// ========================================
// 
// COMMENT: Add subject configurations here to manage
// one-day-before notes availability across all pages
//
// Structure:
// {
//   subjectId: {
//       name: "Subject Name",
//       hasOneDayNotes: boolean,
//       notesUrl: "https://example.com/notes.pdf"
//   }
// }

const subjectDatabase = {
    english: {
        name: "English",
        hasOneDayNotes: true,
        notesUrl: "https://example.com/english-one-day-notes.pdf"
    },
    sanskrit: {
        name: "Sanskrit",
        hasOneDayNotes: false,
        notesUrl: "https://example.com/sanskrit-one-day-notes.pdf"
    }
    // COMMENT: Add more subjects here as they are created
    // management: { ... },
    // accounting: { ... },
};

// ========================================
// UTILITY FUNCTIONS
// ========================================

/**
 * Check if current time is between 9 PM - 10 PM
 * Used for auto-enabling notes if timestamp check is needed
 * @returns {boolean}
 */
function isNoteUploadTime() {
    const now = new Date();
    const hour = now.getHours();
    return hour === 21; // 9 PM in 24-hour format
}

/**
 * Format timestamp for display
 * @param {string} time - Time string like "10:48 PM"
 * @returns {string} - Formatted time
 */
function formatTime(time) {
    return time.trim();
}

/**
 * Log page view for analytics (placeholder)
 * @param {string} pageName - Name of the page
 */
function logPageView(pageName) {
    console.log(`[BBAHub] User visited: ${pageName}`);
    // COMMENT: Connect to analytics service here if needed
}

// ========================================
// PAGE INITIALIZATION
// ========================================

/**
 * Initialize page on load
 * Run analytics, check scroll position, etc.
 */
document.addEventListener('DOMContentLoaded', function() {
    // Log page view
    const pageName = document.title;
    logPageView(pageName);
    
    // COMMENT: Add more initialization logic here as needed
    // - Check for localStorage to restore scroll position
    // - Initialize tracking
    // - Run A/B tests
});

/**
 * Smooth scroll for anchor links
 * Already handled by CSS, but kept for reference
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// ========================================
// EXPORT FOR MODULE SYSTEMS
// ========================================
// If using modules in future:
// export { subjectDatabase, isNoteUploadTime, formatTime, logPageView };
