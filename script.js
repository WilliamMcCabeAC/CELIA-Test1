// ============================================
// European Business Visitor Comparison Tool
// Main Application Logic
// ============================================

class VisitorRegimeComparator {
    constructor() {
        this.storageKey = 'selectedCountries';
        this.selectedCountries = this.loadSelection();
        this.criteriaOrder = this.defineCriteriaOrder();
        this.init();
    }

    /**
     * Define the order in which criteria appear in the table
     * Customize this array to reorder criteria as needed
     */
    defineCriteriaOrder() {
        return [
            'Maximum Stay Duration',
            'Visa Required',
            'Entry Requirements',
            'Permitted Activities',
            'Prohibited Activities',
            'Proof of Financial Means',
            'Health Insurance Required',
            'Background Check Required',
            'Fast-Track Processing',
            'Fast-Track Processing Duration',
            'Spouse/Family Access',
            'Remote Work Permitted',
            'Additional Notes'
        ];
    }

    /**
     * Initialize the application
     */
    init() {
        this.renderCountryCheckboxes();
        this.setupEventListeners();
        this.updateComparison();
    }

    /**
     * Render country checkboxes in the selection panel
     */
    renderCountryCheckboxes() {
        const container = document.getElementById('countryCheckboxes');
        const countries = Object.keys(regimesData).sort();

        container.innerHTML = countries.map(country => `
            <div class="checkbox-group">
                <input 
                    type="checkbox" 
                    id="country-${country}" 
                    value="${country}"
                    ${this.selectedCountries.includes(country) ? 'checked' : ''}
                    class="country-checkbox"
                >
                <label for="country-${country}">${country}</label>
            </div>
        `).join('');
    }

    /**
     * Setup event listeners for user interactions
     */
    setupEventListeners() {
        // Country checkboxes
        document.querySelectorAll('.country-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => this.handleCountryToggle(e));
        });

        // Select All button
        document.getElementById('selectAllBtn').addEventListener('click', () => {
            this.selectAllCountries();
        });

        // Clear All button
        document.getElementById('clearAllBtn').addEventListener('click', () => {
            this.clearAllCountries();
        });
    }

    /**
     * Handle country checkbox toggle
     */
    handleCountryToggle(event) {
        const country = event.target.value;
        
        if (event.target.checked) {
            if (!this.selectedCountries.includes(country)) {
                this.selectedCountries.push(country);
            }
        } else {
            this.selectedCountries = this.selectedCountries.filter(c => c !== country);
        }

        this.saveSelection();
        this.updateComparison();
    }

    /**
     * Select all countries
     */
    selectAllCountries() {
        this.selectedCountries = Object.keys(regimesData).sort();
        this.saveSelection();
        this.renderCountryCheckboxes();
        this.updateComparison();
    }

    /**
     * Clear all country selections
     */
    clearAllCountries() {
        this.selectedCountries = [];
        this.saveSelection();
        this.renderCountryCheckboxes();
        this.updateComparison();
    }

    /**
     * Update the comparison table based on selected countries
     */
    updateComparison() {
        const table = document.getElementById('comparisonTable');
        const noSelection = document.getElementById('noSelection');

        if (this.selectedCountries.length === 0) {
            table.classList.remove('active');
            noSelection.style.display = 'block';
            return;
        }

        table.classList.add('active');
        noSelection.style.display = 'none';

        this.renderComparisonTable();
    }

    /**
     * Render the comparison table
     */
    renderComparisonTable() {
        const header = document.getElementById('tableHeader');
        const body = document.getElementById('tableBody');

        // Build header
        header.innerHTML = '<th>Regime Criteria</th>' + 
            this.selectedCountries.map(country => 
                `<th>${country}</th>`
            ).join('');

        // Get all criteria from selected countries
        const allCriteria = this.getAllCriteria();

        // Build body rows
        body.innerHTML = allCriteria.map(criterion => `
            <tr>
                <td>${criterion}</td>
                ${this.selectedCountries.map(country => `
                    <td>${this.formatCellData(regimesData[country][criterion])}</td>
                `).join('')}
            </tr>
        `).join('');
    }

    /**
     * Get all criteria in the defined order, including any new ones not in the order
     */
    getAllCriteria() {
        const criteriaSet = new Set();

        // Collect all criteria from selected countries
        this.selectedCountries.forEach(country => {
            Object.keys(regimesData[country]).forEach(criterion => {
                criteriaSet.add(criterion);
            });
        });

        // Sort by defined order, then add any new criteria at the end
        const sortedCriteria = [];
        
        this.criteriaOrder.forEach(criterion => {
            if (criteriaSet.has(criterion)) {
                sortedCriteria.push(criterion);
                criteriaSet.delete(criterion);
            }
        });

        // Add remaining criteria in alphabetical order
        sortedCriteria.push(...Array.from(criteriaSet).sort());

        return sortedCriteria;
    }

    /**
     * Format cell data based on type
     */
    formatCellData(data) {
        if (data === undefined || data === null) {
            return '<em style="color: var(--color-text-secondary);">Not specified</em>';
        }

        if (typeof data === 'boolean') {
            return `<span class="cell-${data}">${data ? 'Yes' : 'No'}</span>`;
        }

        if (Array.isArray(data)) {
            return `<ul class="cell-list">${data.map(item => 
                `<li>${this.escapeHtml(String(item))}</li>`
            ).join('')}</ul>`;
        }

        if (typeof data === 'object') {
            return this.formatObjectData(data);
        }

        return this.escapeHtml(String(data));
    }

    /**
     * Format object data for display
     */
    formatObjectData(obj) {
        const entries = Object.entries(obj)
            .map(([key, value]) => `
                <div class="cell-object-entry">
                    <div class="cell-object-key">${this.escapeHtml(key)}:</div>
                    <div class="cell-object-value">${this.escapeHtml(String(value))}</div>
                </div>
            `)
            .join('');
        return `<div class="cell-object">${entries}</div>`;
    }

    /**
     * Escape HTML special characters
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    /**
     * Save selected countries to localStorage
     */
    saveSelection() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.selectedCountries));
    }

    /**
     * Load selected countries from localStorage
     */
    loadSelection() {
        const stored = localStorage.getItem(this.storageKey);
        return stored ? JSON.parse(stored) : [];
    }
}

// Initialize the application when the DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new VisitorRegimeComparator();
});