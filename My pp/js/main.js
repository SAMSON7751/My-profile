const profileBtn = document.getElementById('profile-btn');
const profileSocial = document.getElementById('profile-social');
const profileMenu = document.querySelector('.profile__menu');
const profileClose = document.querySelector('.profile__close');

profileBtn.addEventListener('click', () => {
    profileSocial.classList.toggle('show-social');
    profileMenu.classList.toggle('hide-menu');
    profileClose.classList.toggle('show-close');
});
