// Load katakana data
let katakanaData = [];
let currentIndex = 0;

// Vowel mapping for dynamic theming (katakana follows same vowel endings)
const vowelMap = {
    'ア': 'a', 'イ': 'i', 'ウ': 'u', 'エ': 'e', 'オ': 'o',
    'カ': 'a', 'キ': 'i', 'ク': 'u', 'ケ': 'e', 'コ': 'o',
    'サ': 'a', 'シ': 'i', 'ス': 'u', 'セ': 'e', 'ソ': 'o',
    'タ': 'a', 'チ': 'i', 'ツ': 'u', 'テ': 'e', 'ト': 'o',
    'ナ': 'a', 'ニ': 'i', 'ヌ': 'u', 'ネ': 'e', 'ノ': 'o',
    'ハ': 'a', 'ヒ': 'i', 'フ': 'u', 'ヘ': 'e', 'ホ': 'o',
    'マ': 'a', 'ミ': 'i', 'ム': 'u', 'メ': 'e', 'モ': 'o',
    'ヤ': 'a', 'ユ': 'u', 'ヨ': 'o',
    'ラ': 'a', 'リ': 'i', 'ル': 'u', 'レ': 'e', 'ロ': 'o',
    'ワ': 'a', 'ヲ': 'o', 'ン': 'n'
};

// Color themes based on vowel endings
const vowelColors = {
    'a': { primary: '#ff0055', secondary: 'rgba(255, 0, 85, 0.6)' },
    'i': { primary: '#0088ff', secondary: 'rgba(0, 136, 255, 0.6)' },
    'u': { primary: '#9d4eff', secondary: 'rgba(157, 78, 255, 0.6)' },
    'e': { primary: '#00ff88', secondary: 'rgba(0, 255, 136, 0.6)' },
    'o': { primary: '#ffaa00', secondary: 'rgba(255, 170, 0, 0.6)' },
    'n': { primary: '#00f0ff', secondary: 'rgba(0, 240, 255, 0.6)' }
};

// Fisher-Yates shuffle algorithm
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Fetch data from db.json
fetch('db.json')
    .then(response => response.json())
    .then(data => {
        // Transform data structure - keep all meanings per character
        const dataArray = Object.entries(data).map(([character, meanings]) => ({
            character: character,
            meanings: meanings
        }));

        // Randomize the order
        katakanaData = shuffleArray(dataArray);

        initializeApp();
    })
    .catch(error => {
        console.error('Error loading katakana data:', error);
        document.getElementById('katakana').textContent = 'Error loading data';
    });

function initializeApp() {
    // Create character navigation buttons
    createCharacterButtons();

    // Display first card
    displayCard(currentIndex);

    // Update total cards count
    document.getElementById('totalCards').textContent = katakanaData.length;

    // Add event listeners
    setupEventListeners();

    // Initial page load animation
    animatePageLoad();
}

function animatePageLoad() {
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';

    setTimeout(() => {
        container.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
}

function createCharacterButtons() {
    const buttonContainer = document.getElementById('characterButtons');
    const uniqueCharacters = [...new Set(katakanaData.map(item => item.character))];

    uniqueCharacters.forEach((char, index) => {
        const btn = document.createElement('button');
        btn.textContent = char;
        btn.className = 'char-btn';
        btn.onclick = () => jumpToCharacter(char);
        btn.style.animationDelay = `${index * 0.02}s`;
        buttonContainer.appendChild(btn);
    });
}

function setupEventListeners() {
    const flashCard = document.getElementById('flashCard');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    // Card flip on click
    flashCard.addEventListener('click', () => {
        flashCard.classList.toggle('flipped');
    });

    // Navigation buttons
    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            displayCard(currentIndex);
            resetCardFlip();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentIndex < katakanaData.length - 1) {
            currentIndex++;
            displayCard(currentIndex);
            resetCardFlip();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' && currentIndex > 0) {
            currentIndex--;
            displayCard(currentIndex);
            resetCardFlip();
        } else if (e.key === 'ArrowRight' && currentIndex < katakanaData.length - 1) {
            currentIndex++;
            displayCard(currentIndex);
            resetCardFlip();
        } else if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            document.getElementById('flashCard').classList.toggle('flipped');
        }
    });
}

function displayCard(index) {
    const card = katakanaData[index];
    const flashCard = document.getElementById('flashCard');

    document.getElementById('katakana').textContent = card.character;

    // Display all meanings as a list
    const meaningElement = document.getElementById('meaning');
    meaningElement.innerHTML = card.meanings.map((meaning, idx) =>
        `<div class="meaning-item" style="animation-delay: ${idx * 0.1}s">${meaning}</div>`
    ).join('');

    document.getElementById('currentIndex').textContent = index + 1;

    // Update progress bar
    const progressPercent = ((index + 1) / katakanaData.length) * 100;
    document.getElementById('progressFill').style.width = `${progressPercent}%`;

    // Apply vowel-based color theming
    const vowel = vowelMap[card.character] || 'n';
    const colors = vowelColors[vowel];

    // Update CSS custom properties for dynamic theming (no inline styles for stability)
    const root = document.documentElement;
    root.style.setProperty('--glow-color', colors.primary);

    // Update active character button
    updateActiveCharacterButton(card.character);
}

function resetCardFlip() {
    const flashCard = document.getElementById('flashCard');
    flashCard.classList.remove('flipped');
}

function jumpToCharacter(character) {
    const index = katakanaData.findIndex(item => item.character === character);
    if (index !== -1) {
        currentIndex = index;
        displayCard(currentIndex);
        resetCardFlip();
    }
}

function updateActiveCharacterButton(activeChar) {
    const buttons = document.querySelectorAll('.char-btn');
    buttons.forEach(btn => {
        if (btn.textContent === activeChar) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}
