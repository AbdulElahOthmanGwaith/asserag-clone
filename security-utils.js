(function attachSecurityUtils(root, factory) {
    const utils = factory();
    if (typeof module === 'object' && module.exports) {
        module.exports = utils;
    }
    if (root) {
        root.SecurityUtils = utils;
    }
})(typeof window !== 'undefined' ? window : globalThis, function createSecurityUtils() {
    function escapeHtml(value) {
        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function safeHttpUrl(value) {
        try {
            const base = typeof location !== 'undefined' ? location.href : 'https://example.invalid/';
            const url = new URL(String(value ?? ''), base);
            return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
        } catch {
            return '';
        }
    }

    return { escapeHtml, safeHttpUrl };
});
