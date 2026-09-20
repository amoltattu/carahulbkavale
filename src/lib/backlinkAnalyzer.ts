export interface Backlink {
  domain: string;
  url: string;
  protocol: 'HTTPS' | 'HTTP';
  category: string;
}

export interface Inconsistency {
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  message: string;
}

export interface AnalysisResult {
  total_backlinks: number;
  total_citations: number;
  nap_fields_found: {
    names: string[];
    phones: string[];
    pins: string[];
  };
  backlinks: Backlink[];
  inconsistencies: Inconsistency[];
}

export function analyze_backlinks_and_citations(raw_search_text: string): AnalysisResult {
  const inconsistencies: Inconsistency[] = [];
  
  // 1. Extract URLs and Protocols
  const urlRegex = /https?:\/\/(?:[-\w.]|(?:%[\da-fA-F]{2}))+[^\s)]*/gi;
  const urls = raw_search_text.match(urlRegex) || [];
  
  const backlinks: Backlink[] = [];
  const seenDomains = new Set<string>();
  
  urls.forEach(url => {
    try {
      const urlObj = new URL(url);
      const domain = urlObj.hostname.replace('www.', '');
      const protocol = urlObj.protocol === 'https:' ? 'HTTPS' : 'HTTP';
      
      if (!seenDomains.has(domain)) {
        seenDomains.add(domain);
        
        // Rule-based categorization
        let category = 'General Directory';
        if (domain.includes('justdial')) category = 'High-Value Local Directory';
        else if (domain.includes('linkedin')) category = 'Professional Network';
        else if (domain.includes('rahulbkavaleandco')) category = 'Primary Website';
        else if (domain.includes('ambitionbox') || domain.includes('glassdoor')) category = 'Employer Review Site';
        
        backlinks.push({ domain, url, protocol, category });
        
        // Rule: Non-HTTPS link protocols
        if (protocol === 'HTTP') {
          inconsistencies.push({
            severity: 'WARNING',
            message: `Non-HTTPS protocol found for domain: ${domain}. Secure links are preferred for SEO.`
          });
        }
      }
    } catch {
      // Ignore invalid URLs
    }
  });

  // 2. Extract NAP (Name, Address/Phone, PIN)
  // Names (Variations of the brand)
  const nameRegex = /Rahul\s*B\.?\s*Kavale\s*&?\s*Co\.?|Rahul\s*Kavale/gi;
  const names = Array.from(new Set(raw_search_text.match(nameRegex) || []));
  
  // Phones (Indian format, using lookarounds to avoid matching inside longer numbers)
  const phoneRegex = /(?<!\d)(?:\+91[\s-]?)?[6-9]\d{9}(?!\d)/g;
  const phones = Array.from(new Set(raw_search_text.match(phoneRegex) || []));
  
  // PIN codes (Indian 6 digits, starting with 1-9)
  const pinRegex = /(?<!\d)[1-9]\d{5}(?!\d)/g;
  const pins = Array.from(new Set(raw_search_text.match(pinRegex) || []));

  // 3. Rule-based SEO Inconsistencies Detection
  if (phones.length === 0) {
    inconsistencies.push({
      severity: 'CRITICAL',
      message: 'Missing contact phone numbers in the search results. NAP is incomplete.'
    });
  }
  
  const punePins = pins.filter(pin => pin.startsWith('411'));
  if (punePins.length === 0) {
    inconsistencies.push({
      severity: 'WARNING',
      message: 'Missing local Pune postal PIN codes (411xxx). This weakens local SEO signals.'
    });
  }

  if (names.length === 0) {
    inconsistencies.push({
      severity: 'CRITICAL',
      message: 'Missing canonical brand name (Rahul B. Kavale & Co.) in the search results.'
    });
  } else if (names.length > 1) {
    inconsistencies.push({
      severity: 'WARNING',
      message: `Brand name discrepancy detected. Found variations: ${names.join(', ')}. Ensure strict NAP consistency across directories.`
    });
  }

  return {
    total_backlinks: backlinks.length,
    total_citations: backlinks.length, 
    nap_fields_found: { names, phones, pins },
    backlinks,
    inconsistencies
  };
}
