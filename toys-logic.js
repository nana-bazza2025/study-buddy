
// --- Toys Feature Logic ---
document.addEventListener('DOMContentLoaded', () => {
    const toyAnimalBtns = document.querySelectorAll('.toy-animal-btn');
    const toyCustomization = document.getElementById('toy-customization');
    const activeToyDisplay = document.getElementById('active-toy-display');
    const toySizeSlider = document.getElementById('toy-size-slider');
    const toySizeDisplay = document.getElementById('toy-size-display');
    const activateToyBtn = document.getElementById('activate-toy-btn');
    const toyCharacter = document.getElementById('toy-character');
    const toyGreeting = document.getElementById('toy-greeting');

    const animalEmojis = {
        duck: '🦆',
        cat: '🐱',
        dog: '🐶',
        bunny: '🐰',
        bear: '🐻',
        owl: '🦉'
    };

    const animalGreetings = {
        duck: "Quack quack! 🦆 Hello, {name}! I've been waiting for you! Explain to me as your friend or as a five-year-old - I'm all ears (well, feathers)!",
        cat: "Meow! 🐱 Hey there, {name}! I've been waiting for you! Tell me everything like I'm your curious cat friend or a five-year-old kitten!",
        dog: "Woof woof! 🐶 Hi {name}! I've been waiting for you! Explain it to me as your loyal friend or as a five-year-old puppy - I'm so excited to learn!",
        bunny: "Hop hop! 🐰 Hello {name}! I've been waiting for you! Share your knowledge with me as your fluffy friend or as a five-year-old bunny!",
        bear: "Roar! 🐻 Hey {name}! I've been waiting for you! Teach me as your cuddly friend or as a five-year-old bear cub!",
        owl: "Hoot hoot! 🦉 Greetings {name}! I've been waiting for you! Enlighten me as your wise friend or as a five-year-old owlet!"
    };

    let selectedAnimal = null;
    let selectedSize = 200;

    // Animal selection
    toyAnimalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            selectedAnimal = btn.dataset.animal;

            // Visual feedback
            toyAnimalBtns.forEach(b => b.style.transform = 'scale(1)');
            btn.style.transform = 'scale(1.1)';
            btn.style.boxShadow = '0 8px 20px rgba(0,0,0,0.2)';

            // Show customization
            toyCustomization.style.display = 'block';
            activeToyDisplay.style.display = 'none';

            // Scroll to customization
            toyCustomization.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    });

    // Size slider
    if (toySizeSlider) {
        toySizeSlider.addEventListener('input', (e) => {
            selectedSize = e.target.value;
            toySizeDisplay.textContent = selectedSize;
        });
    }

    // Activate button
    if (activateToyBtn) {
        activateToyBtn.addEventListener('click', () => {
            if (!selectedAnimal) {
                alert('Please select an animal first!');
                return;
            }

            // Get user name from profile
            const profile = JSON.parse(localStorage.getItem('sb_profile')) || {};
            const userName = profile.name || 'Friend';

            // Unlock badge
            if (typeof unlockBadge === 'function') {
                unlockBadge('badge-buddy');
            }

            // Set character
            toyCharacter.textContent = animalEmojis[selectedAnimal];
            toyCharacter.style.fontSize = selectedSize + 'px';
            toyCharacter.style.filter = `drop-shadow(0 10px 20px rgba(0,0,0,0.3))`;

            // Set greeting with user's name
            const greeting = animalGreetings[selectedAnimal].replace('{name}', userName);
            toyGreeting.textContent = greeting;

            // Show active display
            toyCustomization.style.display = 'none';
            activeToyDisplay.style.display = 'block';

            // Scroll to display
            activeToyDisplay.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    // Reset function
    window.resetToy = function () {
        toyCustomization.style.display = 'none';
        activeToyDisplay.style.display = 'none';
        toyAnimalBtns.forEach(b => {
            b.style.transform = 'scale(1)';
            b.style.boxShadow = 'none';
        });
        selectedAnimal = null;
        selectedSize = 200;
        if (toySizeSlider) toySizeSlider.value = 200;
        if (toySizeDisplay) toySizeDisplay.textContent = '200';
    };
});
