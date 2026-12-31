// Shows each page in English or Spanish: the browser's language, or the one chosen here
const saved = localStorage.getItem('site-language')
const setLanguage = language => { document.documentElement.lang = language }
setLanguage(saved ?? (navigator.language.startsWith('es') ? 'es' : 'en'))
addEventListener('DOMContentLoaded', () => {
  const select = document.querySelector('.languages select')
  select.value = document.documentElement.lang
  select.addEventListener('change', () => {
    localStorage.setItem('site-language', select.value)
    setLanguage(select.value)
  })
})
