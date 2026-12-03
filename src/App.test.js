test('NewsApp frontend configuration sanity check', () => {
  const pkg = require('../package.json');
  expect(pkg.name).toBe('newsapp');
  expect(pkg.dependencies.react).toBeDefined();
});