//your code here!

const list = document.querySelector('.list');

// Initial number of list items
let itemCount = 10;

// Function to add list items
function addListItems(count) {
    for (let i = 0; i < count; i++) {
        const item = document.createElement('div');
        item.classList.add('list-item');
        item.textContent = `Item ${itemCount + i + 1}`;
        list.appendChild(item);
    }
    itemCount += count;
}

// Add initial list items
addListItems(10);

// Function to check if the user has reached the end of the list
function checkScroll() {
    const scrollPosition = list.scrollTop + list.offsetHeight;
    const listHeight = list.scrollHeight;
    if (scrollPosition >= listHeight * 0.9) {
        addListItems(2);
    }
}

// Add event listener to the list for scroll
list.addEventListener('scroll', checkScroll);

