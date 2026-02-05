import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TrafficSourceTrackerService {

  private parameters = [
    { key: 'utm_source', label: 'ga_source', required: true },
    { key: 'utm_medium', label: 'ga_medium', required: false },
    { key: 'utm_campaign', label: 'ga_campaign', required: false },
    { key: 'utm_content', label: 'ga_content', required: false },
    { key: 'utm_term', label: 'ga_keyword', required: false }
  ];

  getSourceMedium(): Record<string, string> {
    const cookieObj: Record<string, string> = {
      ga_gclid: this.getParameterByName('gclid')
    };

    let ignoreUtmParameters = false;

    for (const param of this.parameters) {
      const value = this.getParameterByName(param.key);
      if (param.required && value === '') {
        ignoreUtmParameters = true;
        for (const p of this.parameters) {
          cookieObj[p.label] = '';
        }
        break;
      }
      cookieObj[param.label] = value;
    }

    if (cookieObj['ga_gclid'] && !cookieObj['ga_source']) {
      cookieObj['ga_source'] = 'google';
    } else if (ignoreUtmParameters) {
      cookieObj['ga_source'] = document.referrer || '(direct)';
    }

    cookieObj['ga_keyword'] = cookieObj['ga_keyword'] || '';
    cookieObj['ga_medium'] = this.getMedium(cookieObj);
    cookieObj['ga_landing_page'] = window.location.href;
    cookieObj['ga_source'] = this.getHostname(cookieObj['ga_source']);

    return cookieObj;
  }

  private getParameterByName(name: string): string {
    const regex = new RegExp(`[?&]${name}=([^&#]*)`, 'i');
    const results = regex.exec(window.location.href);
    return results ? decodeURIComponent(results[1].replace(/\+/g, ' ')) : '';
  }

  private getMedium(cookieObj: Record<string, string>): string {
    if (cookieObj['ga_medium']) return cookieObj['ga_medium'];
    if (cookieObj['ga_gclid']) return 'cpc';
    if (!cookieObj['ga_source']) return '';
    if (cookieObj['ga_source'] === '(direct)') return '(none)';
    if (cookieObj['ga_keyword']) return 'organic';
    return 'referral';
  }

  private getHostname(url: string): string {
    try {
      const parsedUrl = new URL(url.startsWith('http') ? url : `http://${url}`);
      return parsedUrl.hostname;
    } catch {
      return '';
    }
  }
}
