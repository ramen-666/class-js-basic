
const themeTitle = document.getElementById(`theme-title`);
const themeDesc = document.getElementById(`theme-desc`)
const documentBody = document.getElementById(`document.body`)
const btnDark = document.getElementById(`btn-dark`)
const btnLight = document.getElementById(`btn-light`)
const btnApple = document.getElementById(`btn-apple`)
btnDark.addEventListener('click', () => {

    document.body.style.backgroundColor = '#000';
    document.body.style.color = '#fff';
})
btnLight.addEventListener('click', () => {

    document.body.style.backgroundColor = '#fff';
    document.body.style.color = '#000';
})
btnApple.addEventListener('click', () => {

    document.body.style.backgroundColor = '#ff0000';
    document.body.style.color = '#006e09';
})
