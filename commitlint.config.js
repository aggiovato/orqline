// Conventional Commits, header only, at most 100 characters (CLAUDE.md).
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'header-max-length': [2, 'always', 100],
    'body-empty': [2, 'always'],
    'footer-empty': [2, 'always'],
  },
};
