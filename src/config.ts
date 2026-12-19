export const config = {
  owner: 'prana',
  repo: 'all-rewinds',
  get githubUrl() {
    return `https://github.com/${this.owner}/${this.repo}`;
  },
} as const;
