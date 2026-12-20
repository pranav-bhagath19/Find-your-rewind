const REPO_OWNER = 'pranav-bhagath19';
const REPO_NAME = 'Find-your-rewind';

export function buildSubmitIssueUrl(title: string, body: string): string {
  const params = new URLSearchParams({
    title,
    body,
    labels: 'rewind-submission',
  });
  return `https://github.com/${REPO_OWNER}/${REPO_NAME}/issues/new?${params.toString()}`;
}
