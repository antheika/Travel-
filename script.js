
/* Інформація про країни */

function showInfo(country) {

    const information = {

        'Італія':
        'Італія — країна мистецтва, історії, архітектури та смачної кухні. Найвідоміші міста — Рим, Венеція та Флоренція.',

        'Франція':
        'Франція відома Ейфелевою вежею, музеєм Лувр, красивими містами та французькою культурою.',

        'Японія':
        'Японія — країна сучасних технологій, традицій, сакури та старовинних храмів.',

        'Велика Британія':
        'Лондон — столиця Великої Британії, де можна побачити Біг-Бен, Тауерський міст і Букінгемський палац.',

        'США':
        'США відомі Нью-Йорком, Статуєю Свободи, Центральним парком та величезними хмарочосами.',

        'Нова Зеландія':
        'Нова Зеландія — дивовижна країна з високими горами, озерами, зеленими долинами та неймовірними пейзажами. Хочу відвідати Окленд і побачити красу місцевої природи.'

    };

    alert(information[country]);
}


/* Лічильник зібраних речей */

const checkboxes = document.querySelectorAll(
    '.checklist input[type="checkbox"]'
);

const progressBar = document.getElementById('progress-bar');

const progressText = document.getElementById('progress-text');


function updateProgress() {

    const total = checkboxes.length;

    const checked = document.querySelectorAll(
        '.checklist input[type="checkbox"]:checked'
    ).length;

    const percent = (checked / total) * 100;

    progressBar.style.width = percent + '%';

    if (checked === total) {

        progressText.textContent =
            '🎉 Усе зібрано! Можна вирушати в подорож!';

    } else {

        progressText.textContent =
            `Зібрано: ${checked} із ${total}`;

    }

}


/* Відстеження натискання */

checkboxes.forEach(function(checkbox) {

    checkbox.addEventListener('change', updateProgress);

});
