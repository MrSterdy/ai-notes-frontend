import antfu from '@antfu/eslint-config'

export default antfu({
  formatters: true,
  ignores: ['src/shared/api/generated/**'],
  vue: true,
})
