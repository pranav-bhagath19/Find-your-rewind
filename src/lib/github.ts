const REPO_OWNER = 'prana';
const REPO_NAME = 'all-rewinds';

export function buildSubmitIssueUrl(title: string, body: string): string {
  const params = new URLSearchParams({
    title,
    body,
    labels: 'rewind-submission',
  });
  return `https://github.com/${REPO_OWNER}/${REPO_NAME}/issues/new?${params.toString()}`;
}
