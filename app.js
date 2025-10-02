/**
 * Main Application Controller
 * Handles user interactions and displays analysis results
 */

const analyzer = new URLAnalyzer();

function analyzeURL() {
    const urlInput = document.getElementById('urlInput').value.trim();
    
    if (!urlInput) {
        alert('Please enter a URL to analyze');
        return;
    }

    let url;
    try {
        const urlToTest = urlInput.startsWith('http') ? urlInput : 'http://' + urlInput;
        url = new URL(urlToTest);
    } catch (e) {
        alert('Invalid URL format. Please enter a valid URL.');
        return;
    }

    const analysis = analyzer.analyze(url);
    displayResults(analysis, url);
}

function displayResults(analysis, url) {
    const resultsDiv = document.getElementById('results');
    resultsDiv.style.display = 'block';

    displayRiskBadge(analysis);
    displayScoreBar(analysis);
    displayURLBreakdown(url, analysis);
    displayFindings(analysis);
    displayDetailedAnalysis(analysis);
}

function displayRiskBadge(analysis) {
    const riskBadge = document.getElementById('riskBadge');
    const riskLabels = {
        'safe': 'Safe',
        'low': 'Low Risk',
        'medium': 'Medium Risk',
        'high': 'High Risk',
        'critical': 'Critical Risk'
    };
    
    riskBadge.innerHTML = `<span class="risk-badge risk-${analysis.riskLevel}">
        ${riskLabels[analysis.riskLevel]} - Score: ${analysis.riskScore}/100
    </span>`;
}

function displayScoreBar(analysis) {
    const scoreBar = document.getElementById('scoreBar');
    const scoreColors = {
        'safe': '#4caf50',
        'low': '#8bc34a',
        'medium': '#ff9800',
        'high': '#f44336',
        'critical': '#d32f2f'
    };
    
    scoreBar.style.width = analysis.riskScore + '%';
    scoreBar.style.background = scoreColors[analysis.riskLevel];
    scoreBar.textContent = analysis.riskScore + '/100';
}

function displayURLBreakdown(url, analysis) {
    const urlBreakdown = document.getElementById('urlBreakdown');
    const parts = [];
    
    parts.push(`<span class="protocol">${url.protocol}//</span>`);
    
    const domainClass = analysis.riskLevel === 'critical' || analysis.riskLevel === 'high' 
        ? 'suspicious' : 'domain';
    parts.push(`<span class="${domainClass}">${url.hostname}</span>`);
    
    if (url.port && url.port !== '80' && url.port !== '443') {
        parts.push(`<span class="suspicious">:${url.port}</span>`);
    }
    
    if (url.pathname && url.pathname !== '/') {
        parts.push(`<span class="path">${url.pathname}</span>`);
    }
    
    if (url.search) {
        parts.push(`<span class="path">${url.search}</span>`);
    }
    
    if (url.hash) {
        parts.push(`<span class="path">${url.hash}</span>`);
    }
    
    urlBreakdown.innerHTML = parts.join('');
}

function displayFindings(analysis) {
    const findingsDiv = document.getElementById('findings');
    const icons = {
        'danger': '🚨',
        'warning': '⚠️',
        'safe': '✅'
    };
    
    findingsDiv.innerHTML = analysis.findings
        .map(finding => `
            <div class="analysis-item ${finding.type}">
                <span class="icon">${icons[finding.type]}</span>
                <span>${finding.message}</span>
            </div>
        `).join('');
}

function displayDetailedAnalysis(analysis) {
    const detailedAnalysis = document.getElementById('detailedAnalysis');
    const details = analysis.details;
    
    detailedAnalysis.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
            <div><strong>Protocol:</strong> ${details.protocol}</div>
            <div><strong>Domain:</strong> ${details.domain}</div>
            <div><strong>Subdomains:</strong> ${details.subdomains}</div>
            <div><strong>Port:</strong> ${details.port}</div>
            <div><strong>URL Length:</strong> ${details.urlLength} characters</div>
            <div><strong>URL Shortener:</strong> ${details.shortener}</div>
            <div><strong>Suspicious Keywords:</strong> ${details.suspiciousKeywords}</div>
        </div>
    `;
}

// Event listeners
document.getElementById('urlInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        analyzeURL();
    }
});

// Optional: Add some example URLs for testing
document.addEventListener('DOMContentLoaded', function() {
    const urlInput = document.getElementById('urlInput');
    
    // Set placeholder with example
    urlInput.placeholder = 'Enter URL to analyze (e.g., https://example.com)';
});
