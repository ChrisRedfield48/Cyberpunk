const btn = document.getElementById('theme-toggle')
const root = document.documentElement

const saved = localStorage.getItem('theme')
if(saved === 'light'){
    root.setAttribute('data-theme', 'light')
    btn.textContent = ' Тёмная ночь'
}
btn.addEventListener('click', btnh)
function btnh(){
const isLight = root.getAttribute('data-theme') === 'light'
if(isLight){
    root.removeAttribute('data-theme')
    btn.textContent ='Сменить тему'
    localStorage.setItem('theme','dark')
} else {
root.setAttribute('data-theme', 'light')
btn.textContent = 'Тёмная ночь'
localStorage.setItem('theme', 'light')
}
}