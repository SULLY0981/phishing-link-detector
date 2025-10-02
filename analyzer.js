/**
 * URL Analysis Engine
 * Performs comprehensive security analysis on URLs to detect phishing attempts
 */

class URLAnalyzer {
    constructor() {
        this.legitimateDomains = [
            'google.com', 'facebook.com', 'microsoft.com', 'apple.com', 'amazon.com',
            'paypal.com', 'netflix.com', 'linkedin.com', 'twitter.com', 'instagram.com',
            'github.com', 'stackoverflow.com', 'reddit.com', 'youtube.com', 'wikipedia.org',
            'ebay.com', 'walmart.com', 'adobe.com', 'dropbox.com', 'yahoo.com'
        ];

        this.suspiciousKeywords = [
            'verify', 'account', 'suspend', 'security', 'update', 'confirm', 'login',
            'signin', 'banking', 'secure', 'alert', 'urgent', 'blocked', 'locked',
            'unusual', 'activity', 'click', 'claim', 'prize', 'winner', 'free',
            'password', 'reset', 'expires', 'limited', 'offer', 'validate'
        ];

        this.urlShorteners = [
            'bit.ly', 'tinyurl.com', 'goo.gl', 't.co', 'ow.ly', 'is.gd', 'buff.ly',
            'adf.ly', 'bl.ink', 'lnkd.in', 'tiny.cc', 'cutt.ly', 'rebrand.ly'
        ];
    }

    analyze(url) {
        const findings = [];
        let riskScore = 0;
        const details = {};

        // Protocol check
        const protocolResult = this.checkProtocol(url);
        if (protocolResult.finding) {
            findings.push(protocolResult.finding);
            riskScore += protocolResult.severity;
        }
        details.protocol = protocolResult.protocol;

        // Domain analysis
        const domainResult = this.analyzeDomain(url);
        findings.push(...domainResult.findings);
        riskScore += domainResult.score;
        Object.assign(details, domainResult.details);

        // URL shortener check
        const shortenerResult = this.checkShortener(url);
        if (shortenerResult.finding) {
            findings.push(shortenerResult.finding);
            riskScore += shortenerResult.severity;
        }
        details.shortener = shortenerResult.isShortener ? 'Yes' : 'No';

        // Path and content analysis
        const contentResult = this.analyzeContent(url);
        findings.push(...contentResult.findings);
        riskScore += contentResult.score;
        details.suspiciousKeywords = contentResult.keywordCount;

        // Port check
        const portResult = this.checkPort(url);
        if (portResult.finding) {
            findings.push(portResult.finding);
            riskScore += portResult.severity;
        }
        details.port = portResult.port;

        // URL length check
        const lengthResult = this.checkLength(url);
        if (lengthResult.finding) {
            findings.push(lengthResult.finding);
            riskScore += lengthResult.severity;
        }
        details.urlLength = url.href.length;

        // If no issues found
        if (findings.length === 0) {
            findings.push({
                type: 'safe',
                message: 'No obvious phishing indicators detected',
                severity: 0
            });
        }

        // Calculate risk level
        const riskLevel = this.calculateRiskLevel(riskScore);

        return {
            findings,
            riskScore: Math.min(riskScore, 100),
            riskLevel,
            details
        };
    }

    checkProtocol(url) {
        if (url.protocol === 'http:') {
            return {
                finding: {
                    type: 'warning',
                    message: 'URL uses HTTP instead of HTTPS (not encrypted)',
                    severity: 15
                },
                severity: 15,
                protocol: 'HTTP (Insecure)'
            };
        }
        return {
            finding: null,
            severity: 0,
            protocol: 'HTTPS (Secure)'
        };
    }

    analyzeDomain(url) {
        const findings = [];
        let score = 0;
        const details = {};
        const domain = url.hostname;

        details.domain = domain;

        // Check for IP address
        if (/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(domain)) {
            findings.push({
                type: 'danger',
                message: 'URL uses IP address instead of domain name (highly suspicious)',
                severity: 30
            });
            score += 30;
        }

        // Domain length check
        if (domain.length > 50) {
            findings.push({
                type: 'warning',
                message: 'Unusually long domain name',
                severity: 10
            });
            score += 10;
        }

        // Subdomain count
        const subdomains = domain.split('.');
        details.subdomains = Math.max(0, subdomains.length - 2);
        
        if (subdomains.length > 4) {
            findings.push({
                type: 'warning',
                message: `Excessive subdomains detected (${subdomains.length} levels)`,
                severity: 15
            });
            score += 15;
        }

        // Consecutive hyphens
        if (/[\-]{2,}/.test(domain)) {
            findings.push({
                type: 'warning',
                message: 'Domain contains multiple consecutive hyphens',
                severity: 10
            });
            score += 10;
        }

        // Homograph attack detection
        if (/[а-яА-Я]/.test(domain) || /[\u0400-\u04FF]/.test(domain)) {
            findings.push({
                type: 'danger',
                message: 'Domain contains Cyrillic characters (possible homograph attack)',
                severity: 25
            });
            score += 25;
        }

        // Check for domain mimicry
        for (const legitDomain of this.legitimateDomains) {
            if (domain.includes(legitDomain) && domain !== legitDomain && 
                !domain.endsWith('.' + legitDomain)) {
                findings.push({
                    type: 'danger',
                    message: `Domain appears to mimic "${legitDomain}" but is different`,
                    severity: 30
                });
                score += 30;
                break;
            }
        }

        return { findings, score, details };
    }

    checkShortener(url) {
        const domain = url.hostname;
        for (const shortener of this.urlShorteners) {
            if (domain.includes(shortener)) {
                return {
                    finding: {
                        type: 'warning',
                        message: 'URL shortener detected - actual destination is hidden',
                        severity: 20
                    },
                    severity: 20,
                    isShortener: true
                };
            }
        }
        return {
            finding: null,
            severity: 0,
            isShortener: false
        };
    }

    analyzeContent(url) {
        const findings = [];
        let score = 0;
        const fullURL = url.href.toLowerCase();

        // Check for suspicious keywords
        const foundKeywords = this.suspiciousKeywords.filter(keyword => 
            fullURL.includes(keyword)
        );

        if (foundKeywords.length > 0) {
            findings.push({
                type: 'warning',
                message: `Suspicious keywords found: ${foundKeywords.slice(0, 5).join(', ')}`,
                severity: 10 * foundKeywords.length
            });
            score += 10 * foundKeywords.length;
        }

        // Check for @ symbol
        if (url.href.includes('@')) {
            findings.push({
                type: 'danger',
                message: 'URL contains @ symbol (may hide real destination)',
                severity: 25
            });
            score += 25;
        }

        // Check for excessive special characters
        const specialCharCount = (url.href.match(/[%&=?]/g) || []).length;
        if (specialCharCount > 10) {
            findings.push({
                type: 'warning',
                message: `High number of special characters (${specialCharCount})`,
                severity: 15
            });
            score += 15;
        }

        return {
            findings,
            score,
            keywordCount: foundKeywords.length
        };
    }

    checkPort(url) {
        if (url.port && url.port !== '80' && url.port !== '443') {
            return {
                finding: {
                    type: 'warning',
                    message: `Non-standard port detected: ${url.port}`,
                    severity: 10
                },
                severity: 10,
                port: url.port
            };
        }
        return {
            finding: null,
            severity: 0,
            port: 'Standard'
        };
    }

    checkLength(url) {
        if (url.href.length > 200) {
            return {
                finding: {
                    type: 'warning',
                    message: 'Unusually long URL',
                    severity: 10
                },
                severity: 10
            };
        }
        return {
            finding: null,
            severity: 0
        };
    }

    calculateRiskLevel(score) {
        if (score === 0) return 'safe';
        if (score < 25) return 'low';
        if (score < 50) return 'medium';
        if (score < 75) return 'high';
        return 'critical';
    }
}
