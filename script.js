//your code here
document.addEventListener('DOMContentLoaded', () => {
    // 1. Define image classes and get DOM elements
    const imgClasses = ['img1', 'img2', 'img3', 'img4', 'img5'];
    const imageContainer = document.getElementById('image-container');
    const resetBtn = document.getElementById('reset');
    const verifyBtn = document.getElementById('verify');
    const resultPara = document.getElementById('para');
    const h3Text = document.getElementById('h');

    let selectedTiles = []; // Stores the elements of the two selected tiles
    let imageElements = []; // Stores all 6 generated image elements

    // Helper function to shuffle an array (Fisher-Yates algorithm)
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    // Function to initialize or reset the state
    function initializeGame() {
        // State 1: Initial State
        selectedTiles = [];
        imageElements = [];
        imageContainer.innerHTML = '';
        resultPara.textContent = '';
        resetBtn.style.display = 'none';
        verifyBtn.style.display = 'none';
        h3Text.textContent = "Please click on the identical tiles to verify that you are not a robot.";

        // a. Randomly choose one image to duplicate
        const duplicateClass = imgClasses[Math.floor(Math.random() * imgClasses.length)];
        
        // b. Create the initial list of 6 classes (5 unique + 1 duplicate)
        const allClasses = [...imgClasses, duplicateClass];
        
        // c. Shuffle the classes
        shuffleArray(allClasses);

        // d. Generate and append 6 image elements
        allClasses.forEach((className, index) => {
            const img = document.createElement('img');
            img.classList.add(className);
            img.dataset.index = index; // Store original position for tracking
            img.addEventListener('click', handleTileClick);
            imageContainer.appendChild(img);
            imageElements.push(img);
        });
    }

    // Handle image click events
    function handleTileClick(event) {
        const clickedTile = event.target;
        
        // Prevent clicking more tiles if 2 are already selected
        if (selectedTiles.length === 2) {
            return;
        }

        // Prevent double-clicking the same tile
        const isAlreadySelected = selectedTiles.includes(clickedTile);
        if (isAlreadySelected) {
            // Allow unselecting if it's already selected
            clickedTile.classList.remove('selected');
            selectedTiles = selectedTiles.filter(tile => tile !== clickedTile);
            
            // Re-evaluate button visibility after unselecting
            updateButtons();
            return;
        }

        // Select the tile
        clickedTile.classList.add('selected');
        selectedTiles.push(clickedTile);

        // State 2 / State 3 Check
        updateButtons();
    }
    
    // Function to manage button visibility (State 2 & 3)
    function updateButtons() {
        if (selectedTiles.length > 0) {
            resetBtn.style.display = 'inline-block'; // State 2: Reset appears
        } else {
            resetBtn.style.display = 'none'; // State 1: Reset disappears
        }

        if (selectedTiles.length === 2) {
            verifyBtn.style.display = 'inline-block'; // State 3: Verify appears
        } else {
            verifyBtn.style.display = 'none';
        }
    }


    // Handle Reset button click
    resetBtn.addEventListener('click', () => {
        // Clear all selections
        imageElements.forEach(img => img.classList.remove('selected'));
        initializeGame(); // Reset to State 1
    });

    // Handle Verify button click
    verifyBtn.addEventListener('click', () => {
        // State 4: Verification
        
        verifyBtn.style.display = 'none'; // Verify button disappears
        resetBtn.style.display = 'none'; // Optional: Hide Reset after verification attempt
        
        // Check if the selected tiles are identical
        const [tile1, tile2] = selectedTiles;
        
        // Check if the tiles have the same class name (which dictates the image content)
        const isIdentical = tile1.className === tile2.className;

        // Display result message
        if (isIdentical) {
            resultPara.textContent = "You are a human. Congratulations!";
        } else {
            resultPara.textContent = "We can't verify you as a human. You selected the non-identical tiles.";
        }
        
        // Disable further clicks until reset
        imageElements.forEach(img => img.removeEventListener('click', handleTileClick));

        // Allow user to reset after seeing the result
        resetBtn.style.display = 'inline-block';
        resetBtn.addEventListener('click', () => {
            // Re-attach the listeners upon reset
            imageElements.forEach(img => img.addEventListener('click', handleTileClick));
            initializeGame();
        }, { once: true });
    });

    // Start the game when the page loads
    initializeGame();
});