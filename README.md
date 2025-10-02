# Phishing Link Detector

A comprehensive web-based tool for analyzing URLs and detecting potential phishing attempts. This tool helps users identify suspicious links before clicking on them by analyzing various security indicators and patterns commonly used in phishing attacks.

## Features

- **Protocol Security Check** - Validates HTTPS usage
- **Domain Analysis** - Detects suspicious domain patterns and structures
- **Homograph Attack Detection** - Identifies look-alike domains using unicode characters
- **URL Obfuscation Detection** - Finds hidden redirects and @ symbol tricks
- **Suspicious Keyword Scanning** - Identifies common phishing terminology
- **IP Address Detection** - Flags URLs using IP addresses instead of domains
- **URL Shortener Identification** - Warns about hidden destinations
- **Risk Scoring System** - Provides comprehensive 0-100 security score
- **Visual URL Breakdown** - Color-coded display of URL components

## Demo

Simply open `index.html` in your web browser to start analyzing URLs.

## Usage

1. Enter any URL in the input field
2. Click "Analyze" or press Enter
3. View the comprehensive security report including:
   - Risk level (Safe, Low, Medium, High, Critical)
   - Security score (0-100)
   - Detailed findings and warnings
   - URL component breakdown
   - Safety recommendations

## Technology Stack

- Pure HTML5, CSS3, and JavaScript
- No external dependencies
- Client-side analysis for privacy
- Responsive design for all devices

## Security Checks Performed

### Domain Analysis
- IP address usage detection
- Domain length validation
- Subdomain count analysis
- Hyphen pattern detection
- Legitimate domain mimicry
- Homograph attack detection (Cyrillic/Unicode)

### URL Structure
- Protocol validation (HTTP vs HTTPS)
- Port number analysis
- Special character frequency
- URL length validation
- @ symbol obfuscation detection

### Content Analysis
- Suspicious keyword detection
- URL shortener identification
- Path and query parameter analysis

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use and modify as needed.

## Author

Ali Baobaid

## Disclaimer

This tool is for educational and informational purposes. It provides indicators of potential phishing but should not be the sole method of determining URL safety. Always exercise caution when clicking on unfamiliar links.
