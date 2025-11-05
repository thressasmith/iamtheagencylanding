/**
 * UTM parameter tracking and persistence
 */

export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
}

/**
 * Get UTM parameters from current URL and persist in sessionStorage
 */
export function getUtmParams(): UtmParams {
  if (typeof window === 'undefined') return {};

  const params = new URLSearchParams(window.location.search);
  const utmParams: UtmParams = {};

  // Check URL params first
  const utmKeys: (keyof UtmParams)[] = [
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_term',
    'utm_content',
  ];

  utmKeys.forEach((key) => {
    const value = params.get(key);
    if (value) {
      utmParams[key] = value;
    }
  });

  // If we found any UTM params, store them
  if (Object.keys(utmParams).length > 0) {
    try {
      sessionStorage.setItem('utm_params', JSON.stringify(utmParams));
    } catch (e) {
      console.warn('Failed to persist UTM params:', e);
    }
  } else {
    // Try to retrieve from sessionStorage
    try {
      const stored = sessionStorage.getItem('utm_params');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Failed to retrieve UTM params:', e);
    }
  }

  return utmParams;
}

/**
 * Append UTM parameters to a URL
 */
export function appendUtm(baseUrl: string, placement?: string): string {
  const utmParams = getUtmParams();
  const url = new URL(baseUrl);

  // Add stored UTM params
  Object.entries(utmParams).forEach(([key, value]) => {
    if (value) {
      url.searchParams.set(key, value);
    }
  });

  // Add placement as utm_content if provided and not already set
  if (placement && !utmParams.utm_content) {
    url.searchParams.set('utm_content', placement);
  }

  return url.toString();
}
