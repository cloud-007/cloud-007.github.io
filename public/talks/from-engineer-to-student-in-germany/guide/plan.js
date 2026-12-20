import { guide, goToSection, keepCourse, preparePlan, updateGuide, put, saves, saved, download } from '../guide.js'

document.querySelector('.audience').innerHTML = guide()
document.addEventListener('change', event => updateGuide(event.target))
document.addEventListener('input', ({ target }) => {
  keepCourse(target)
  if (target.id === 'goal') put('goal', target.value)
})
document.addEventListener('click', event => {
  const button = event.target.closest('[data-action]')
  if (!button) return
  const { action, value } = button.dataset
  if (action === 'chapter' || action === 'step') goToSection(value)
  if (action === 'remove') {
    put('saved', saves().filter(id => id !== value))
    document.querySelector('#saved').innerHTML = saved()
  }
  if (action === 'print-plan') window.print()
  if (action === 'download') download()
})
addEventListener('beforeprint', preparePlan)
addEventListener('afterprint', () => document.getElementById('paper')?.remove())
addEventListener('pageshow', () => {
  document.querySelector('#saved').innerHTML = saved()
})
