export function createButton() {
    const button = document.createElement('button');
    button.textContent = 'Удали меня';
    button.addEventListener('click', () => {
        button.remove();
    });
    document.body.appendChild(button);
}

export function createArrList(arr) {
    const ul = document.createElement('ul');
    arr.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        li.addEventListener('mouseover', () => {
            li.title = item;
        });
        ul.appendChild(li);
    });
    document.body.appendChild(ul);
}

export function createLink() {
    let clickCount = 0;
    const link = document.createElement('a');
    link.href = 'https://tensor.ru/';
    link.textContent = 'tensor';

    link.addEventListener('click', (e) => {
        clickCount++;
        if (clickCount === 1) {
            e.preventDefault();
            link.textContent += ' ' + link.href;
        }
    });

    document.body.appendChild(link);
}

export function createList() {
    const ul = document.createElement('ul');
    const button = document.createElement('button');
    button.textContent = 'Добавить пункт';

    function addExclamation(e) {
        const li = e.target;
        if (li.tagName === 'LI') {
            li.textContent += '!';
        }
    }

    function addItem() {
        const li = document.createElement('li');
        li.textContent = 'Пункт';
        li.addEventListener('click', addExclamation);
        ul.appendChild(li);
    }

    const firstLi = document.createElement('li');
    firstLi.textContent = 'Пункт';
    firstLi.addEventListener('click', addExclamation);
    ul.appendChild(firstLi);

    button.addEventListener('click', addItem);

    document.body.appendChild(ul);
    document.body.appendChild(button);
}
