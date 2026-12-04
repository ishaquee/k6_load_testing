import http from 'k6/http';
import { jiraUrl, projectId, issueTypeId } from '../config.js';

export function createJiraTicket(summary, description) {
  const username = __ENV.JIRA_USERNAME;
  const apiKey = __ENV.JIRA_API_TOKEN;

  if (!username || !apiKey) {
    throw new Error('Set JIRA_USERNAME and JIRA_API_TOKEN to enable Jira ticket creation.');
  }

  const base64Credentials = encodeBase64(`${username}:${apiKey}`);
  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    Authorization: `Basic ${base64Credentials}`,
  };

  const data = JSON.stringify({
    fields: {
      project: { id: projectId },
      issuetype: { id: issueTypeId },
      summary,
      description: {
        type: 'doc',
        version: 1,
        content: [
          {
            type: 'paragraph',
            content: [{ type: 'text', text: description }],
          },
        ],
      },
    },
  });

  return http.post(jiraUrl, data, { headers });
}

function encodeBase64(input) {
  const keyStr = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
  let output = '';
  let i = 0;

  while (i < input.length) {
    const chr1 = input.charCodeAt(i++);
    const chr2 = input.charCodeAt(i++);
    const chr3 = input.charCodeAt(i++);
    const enc1 = chr1 >> 2;
    const enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
    let enc3 = ((chr2 & 15) << 2) | (chr3 >> 6);
    let enc4 = chr3 & 63;

    if (Number.isNaN(chr2)) {
      enc3 = enc4 = 64;
    } else if (Number.isNaN(chr3)) {
      enc4 = 64;
    }

    output += keyStr.charAt(enc1) + keyStr.charAt(enc2) + keyStr.charAt(enc3) + keyStr.charAt(enc4);
  }

  return output;
}
