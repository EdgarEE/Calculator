const numbers = document.querySelector('.numbers');
const display = document.querySelector('.display');

numbers.addEventListener('click', (e) => {
    if (e.target.classList.contains('number')) {
        display.textContent += e.target.textContent;
    } else if (e.target.classList.contains('operator')) {
        display.textContent += ` ${e.target.textContent} `;
    } else if (e.target.classList.contains('equals')) {
        try {
            display.textContent = eval(display.textContent);
        } catch {
            display.textContent = 'Error';
        }
    } else if (e.target.classList.contains('clear')) {
        display.textContent = '';
    }
});