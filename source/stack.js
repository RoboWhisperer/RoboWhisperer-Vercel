const brands = require('simple-icons')

module.exports = function buildStack(stack, items, icon) {
  const marks = ['siDiscord','siDiscord','siJavascript','siPython','siHtml5','siCss','siCplusplus','bot','users','unplug','siGithub','globe']
  const logos = marks.map(mark => brands[mark]
    ? `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${brands[mark].path}"/></svg>`
    : icon(mark))
  const tech = items.map(item => item.textContent)
  const order = [0,2,3,4,5,6,10,1,7,8,9,11]
  const rail = order.map(i=>`<li>${logos[i]}${tech[i]}</li>`).join('')
  stack.id = 'stack'
  stack.innerHTML = `
    <div class="ticker" role="group" aria-label="Tech stack">
      <div class="strip"><ul>${rail}</ul></div>
    </div>`
}
