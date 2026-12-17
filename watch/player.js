const films = {
  overview: {
    title: 'QuietCart for marketplaces',
    summary: 'Claudiu introduces private checkout, then follows a merchant’s deposit into a confidential vault. At 1:04 you can select a full demo or keep watching for highlights, including payment in instalments.'
  },
  vaults: {
    title: 'Confidential vaults',
    summary: 'Follow a merchant from test USDC to confidential vault shares. See who signs each step, how the batch settles, and what a public total can reveal when there is only one depositor.'
  },
  woocommerce: {
    title: 'WooCommerce & instalments',
    summary: 'See how a store verifies payment for a Studio Pass. Then explore an instalment order backed by confidential vault shares and the credit risk the store still carries.'
  }
}

const film = document.querySelector('#film')
const choices = document.querySelector('#choices')
const caption = film.querySelector('track')
const issue = document.querySelector('#issue')
let current

function showChoices() {
  choices.hidden = !(current === 'overview' && film.currentTime >= 64 && film.currentTime < 72 && !film.error)
}

function choose(id, play = false) {
  if (!Object.hasOwn(films, id)) id = 'overview'
  if (id !== current) {
    const {title, summary} = films[id]
    film.pause()
    current = id
    choices.hidden = true
    issue.hidden = true
    document.title = title + ' · QuietCart'
    document.querySelector('#heading').textContent = title
    document.querySelector('#summary').textContent = summary
    document.querySelector('#download').href = id + '.mp4'
    document.querySelector('#captions').href = id + '.vtt'
    for (const link of document.querySelectorAll('nav a')) {
      if (link.hash === '#' + id) link.setAttribute('aria-current', 'true')
      else link.removeAttribute('aria-current')
    }
    const showCaptions = caption.track.mode === 'showing'
    film.poster = id + '.jpg'
    film.src = id + '.mp4'
    caption.src = id + '.vtt'
    film.load()
    if (showCaptions) caption.track.mode = 'showing'
  }
  if (play) {
    film.play().catch(() => { if (film.error) issue.hidden = false })
    film.focus({preventScroll: true})
    film.scrollIntoView({block: 'nearest'})
  }
}

for (const event of ['timeupdate', 'seeked', 'ended', 'loadedmetadata']) {
  film.addEventListener(event, showChoices)
}
film.addEventListener('error', () => { issue.hidden = false; showChoices() })
for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    if (location.hash !== link.hash) history.pushState(null, '', link.hash)
    choose(link.hash.slice(1), true)
  })
}
window.addEventListener('hashchange', () => choose(location.hash.slice(1)))
choose(location.hash.slice(1))
