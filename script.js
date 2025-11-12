let food1s = document.getElementById('food1');
let food2s = document.getElementById('food2');
let foods = document.getElementById('food');
const image_back = document.getElementById('Mango');
const fruit = document.getElementById('fruit');
const fruit_away = document.getElementById('fruit-away');
const info_container = document.getElementById('yes');


let food_data = {
    orange: `<p>Immune boosting and vitamin C provider!</p>`,
    apple: '<p>Rich in fibers and Antioxidants!</p>',
    kiwi: '<p>A single kiwi provides more than 100% of your daily vitamin C requirement!</p>',
    strawberry: '<p>Extremely high in vitamin C and manganese for very few calories!</p>',
    grape: '<p>Refreshing and hydrating!</p>',
    banana: '<p>A powerhouse for potassium!</p>',
    mango: '<p>Excellent source for vitamin A!</p>'
}

let sentence_fruit = {
    orange: `An orange is a type of berry called a hesperidium`,
    apple: `One Apple a day keeps the doctor away!`,
    kiwi: `The original name for the fruit was the "Chinese gooseberry."`,
    strawberry: `strawberries can also be white, pale yellow, and even pale pink.`,
    grape: `There are over 100 different grape varieties!`,
    banana: `The inside of the banana peel can be used for sooth an itch`,
    mango: `Mango is a symbol of love in hinduism`
}

document.addEventListener('DOMContentLoaded',()=>{
    document.querySelectorAll('.fruit').forEach((fruit) => {
        if (fruit.dataset.food) {
            fruit.style.backgroundImage = `url(${fruit.dataset.food}.jpg)`;
        }
    })
})

document.addEventListener('click',(e)=>{
    e.preventDefault();
    if(e.target.dataset.food=='orange'){
        info_container.innerHTML = food_data.orange;
    } else if (e.target.dataset.food=='apple'){
        info_container.innerHTML = food_data.apple;
    }else if (e.target.dataset.food=='strawberry'){
        info_container.innerHTML = food_data.strawberry;
    }else if (e.target.dataset.food=='kiwi'){
        info_container.innerHTML = food_data.kiwi;
    }else if (e.target.dataset.food=='grape'){
        info_container.innerHTML = food_data.grape;
    }else if (e.target.dataset.food=='banana'){
        info_container.innerHTML = food_data.banana;
    }else if (e.target.dataset.food=='mango'){
        info_container.innerHTML = food_data.mango;
    }
    if (e.target.dataset.food) {
        image_back.style.backgroundImage = `url(${e.target.dataset.food}.jpg)`;
        fruit.textContent = `${e.target.dataset.food[0].toUpperCase()}${e.target.dataset.food.slice(1)}`;
        fruit_away.textContent = `${sentence_fruit[e.target.dataset.food]}`;
    }
})