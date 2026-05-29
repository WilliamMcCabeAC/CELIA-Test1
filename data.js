// ============================================
// Business Visitor Regimes Data
// Edit this file to add/update country information
// ============================================

const regimesData = {
    'Germany': {
        'Maximum Stay Duration': '90 days in 180 days (Schengen)',
        'Visa Required': false,
        'Entry Requirements': [
            'Valid passport (at least 6 months validity)',
            'Proof of accommodation',
            'Return/onward travel documentation',
            'Proof of financial means'
        ],
        'Permitted Activities': [
            'Business meetings',
            'Conferences and seminars',
            'Trade fairs',
            'Negotiations',
            'Client visits',
            'Consulting work'
        ],
        'Prohibited Activities': [
            'Employment',
            'Self-employment',
            'Paid work',
            'Freelance services'
        ],
        'Proof of Financial Means': true,
        'Health Insurance Required': false,
        'Background Check Required': false,
        'Fast-Track Processing': false,
        'Spouse/Family Access': 'Separate visa process',
        'Remote Work Permitted': false,
        'Additional Notes': 'Part of Schengen Area. No border checks within Schengen zone.'
    },

    'France': {
        'Maximum Stay Duration': '90 days in 180 days (Schengen)',
        'Visa Required': false,
        'Entry Requirements': [
            'Valid passport',
            'Travel insurance (recommended)',
            'Proof of accommodation',
            'Proof of financial means'
        ],
        'Permitted Activities': [
            'Business meetings',
            'Conferences',
            'Training',
            'Market research'
        ],
        'Prohibited Activities': [
            'Employment',
            'Business establishment',
            'Paid activities'
        ],
        'Proof of Financial Means': true,
        'Health Insurance Required': false,
        'Background Check Required': false,
        'Fast-Track Processing': false,
        'Spouse/Family Access': 'Can accompany but limited right to work',
        'Remote Work Permitted': false,
        'Additional Notes': 'EU/EFTA citizens have different requirements'
    },

    'United Kingdom': {
        'Maximum Stay Duration': '6 months standard visitor',
        'Visa Required': false,
        'Entry Requirements': [
            'Valid passport (at least 6 months validity)',
            'Proof of financial means',
            'Return ticket',
            'Accommodation documentation'
        ],
        'Permitted Activities': [
            'Business meetings',
            'Conferences',
            'Negotiations',
            'Professional meetings'
        ],
        'Prohibited Activities': [
            'Employment',
            'Self-employment',
            'Paid work',
            'Receiving payment for services'
        ],
        'Proof of Financial Means': true,
        'Health Insurance Required': false,
        'Background Check Required': false,
        'Fast-Track Processing': false,
        'Spouse/Family Access': 'Separate visa process',
        'Remote Work Permitted': false,
        'Additional Notes': 'Post-Brexit regulations apply to non-UK citizens'
    },

    'Italy': {
        'Maximum Stay Duration': '90 days in 180 days (Schengen)',
        'Visa Required': false,
        'Entry Requirements': [
            'Valid passport or EU ID card',
            'Proof of accommodation',
            'Proof of financial means',
            'Travel insurance (recommended)'
        ],
        'Permitted Activities': [
            'Business meetings',
            'Trade exhibitions',
            'Professional conferences',
            'Client consultations'
        ],
        'Prohibited Activities': [
            'Employment',
            'Business registration',
            'Paid services'
        ],
        'Proof of Financial Means': true,
        'Health Insurance Required': false,
        'Background Check Required': false,
        'Fast-Track Processing': false,
        'Spouse/Family Access': 'Family members can accompany',
        'Remote Work Permitted': false,
        'Additional Notes': 'Schengen member. Register with local authorities if staying over 8 days'
    },

    'Spain': {
        'Maximum Stay Duration': '90 days in 180 days (Schengen)',
        'Visa Required': false,
        'Entry Requirements': [
            'Valid passport (minimum 6 months)',
            'Travel insurance',
            'Proof of accommodation',
            'Proof of financial means (€26/day minimum)'
        ],
        'Permitted Activities': [
            'Business meetings',
            'Trade fairs',
            'Conferences',
            'Professional consultations'
        ],
        'Prohibited Activities': [
            'Employment',
            'Self-employment',
            'Paid work',
            'Commercial activities'
        ],
        'Proof of Financial Means': true,
        'Health Insurance Required': true,
        'Background Check Required': false,
        'Fast-Track Processing': false,
        'Spouse/Family Access': 'Can accompany as tourist',
        'Remote Work Permitted': false,
        'Additional Notes': 'Must register with CNI if staying longer than 3 months'
    },

    'Netherlands': {
        'Maximum Stay Duration': '90 days in 180 days (Schengen)',
        'Visa Required': false,
        'Entry Requirements': [
            'Valid passport',
            'Proof of accommodation',
            'Proof of financial means',
            'Return transportation ticket'
        ],
        'Permitted Activities': [
            'Business meetings',
            'Professional conferences',
            'Training sessions',
            'Client visits'
        ],
        'Prohibited Activities': [
            'Employment',
            'Self-employment',
            'Providing paid services',
            'Business establishment'
        ],
        'Proof of Financial Means': true,
        'Health Insurance Required': false,
        'Background Check Required': false,
        'Fast-Track Processing': false,
        'Spouse/Family Access': 'Spouse can accompany',
        'Remote Work Permitted': false,
        'Additional Notes': 'Part of Schengen Area'
    },

    'Switzerland': {
        'Maximum Stay Duration': '90 days in 180 days',
        'Visa Required': false,
        'Entry Requirements': [
            'Valid passport',
            'Travel insurance',
            'Proof of accommodation',
            'Proof of financial means (CHF 100/day)'
        ],
        'Permitted Activities': [
            'Business meetings',
            'Conferences',
            'Training',
            'Consulting'
        ],
        'Prohibited Activities': [
            'Employment',
            'Self-employment',
            'Paid work'
        ],
        'Proof of Financial Means': true,
        'Health Insurance Required': true,
        'Background Check Required': false,
        'Fast-Track Processing': false,
        'Spouse/Family Access': 'Family members can visit',
        'Remote Work Permitted': false,
        'Additional Notes': 'Not EU/Schengen but has bilateral agreements'
    }
};