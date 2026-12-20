export const config = {
  owner: 'pranav-bhagath19',
  repo: 'Find-your-rewind',
  get githubUrl() {
    return `https://github.com/${this.owner}/${this.repo}`;
  },
} as const;
