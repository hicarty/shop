function setMenuOpen(toggle, open) {
  const menu = document.getElementById(toggle.getAttribute('aria-controls'))
  if (!menu) return
  toggle.setAttribute('aria-expanded', String(open))
  toggle.textContent = open ? toggle.dataset.labelOpen : toggle.dataset.labelClosed
  menu.hidden = !open
}

document.addEventListener('click', (event) => {
  const toggle = event.target.closest('[data-menu-toggle]')
  if (toggle) setMenuOpen(toggle, toggle.getAttribute('aria-expanded') !== 'true')
})

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return
  const toggle = document.querySelector('[data-menu-toggle][aria-expanded="true"]')
  if (!toggle) return
  setMenuOpen(toggle, false)
  toggle.focus()
})
