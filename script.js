document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const contentSections = document.querySelectorAll('.content-section');
    const imageUpload = document.getElementById('imageUpload');
    const imagePreview = document.getElementById('image-preview');
    const previewContainer = document.getElementById('preview-container');
    const detectButton = document.getElementById('detect-button');
    const resultsDiv = document.getElementById('results');
    const resultText = document.getElementById('result-text');
    const loadingSpinner = document.getElementById('loading-spinner');
    const uploadPrompt = document.getElementById('upload-prompt');

    // Function to handle tab switching
    const showSection = (sectionId) => {
        // Hide all sections
        contentSections.forEach(section => {
            section.classList.add('hidden');
        });
        
        // Show the requested section with a fade-in effect
        const activeSection = document.getElementById(sectionId + '-content');
        if (activeSection) {
            activeSection.classList.remove('hidden');
            // Optional: Scroll to the top of the active section content if needed
            window.scrollTo(0, 0); 
        }

        // Highlight the active navigation link
        navLinks.forEach(navLink => {
            const isActive = navLink.getAttribute('data-tab') === sectionId;
            
            // Standard link highlighting
            navLink.classList.remove('border-green-700', 'font-bold');
            navLink.classList.add('border-transparent', 'font-semibold');

            if (isActive) {
                navLink.classList.add('border-green-700', 'font-bold');
                navLink.classList.remove('border-transparent', 'font-semibold');
            }
            
            // Special case for the 'Start Detection' button to ensure it always looks like a button
            if (navLink.classList.contains('bg-green-500')) {
                navLink.classList.remove('border-green-700', 'font-bold');
                navLink.classList.add('font-bold');
            }
        });
    };

    // Add click listeners to navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const tabId = link.getAttribute('data-tab');
            showSection(tabId);
        });
    });

    // --- Detector Logic ---

    // Handle image selection and preview
    imageUpload.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                imagePreview.src = e.target.result;
                previewContainer.classList.remove('hidden');
                detectButton.classList.remove('hidden');
                uploadPrompt.classList.add('hidden');
                resultsDiv.classList.add('hidden'); // Hide previous results
            }
            reader.readAsDataURL(file);
        } else {
            previewContainer.classList.add('hidden');
            detectButton.classList.add('hidden');
            uploadPrompt.classList.remove('hidden');
        }
    });

    // Handle the detection button click
    detectButton.addEventListener('click', () => {
        // Using a custom modal/message box instead of alert()
        if (!imageUpload.files[0]) {
            // In a real app, this would trigger a modal display
            console.error('Validation Error: Please select an image first!'); 
            return;
        }

        resultsDiv.classList.remove('hidden');
        resultText.innerHTML = ''; // Clear previous text
        loadingSpinner.classList.remove('hidden');

        // Simulate an API call with a delay
        setTimeout(() => {
            loadingSpinner.classList.add('hidden');
            
            // Simulated results, bolding the key diagnosis
            const simulatedResults = [
                "Great news! No significant pests or diseases were detected. Your plant looks healthy! ✅",
                "Detection: <strong class='text-red-600'>Powdery Mildew</strong>. This is a common fungal disease. We recommend treating with a natural fungicide or neem oil. 🍄",
                "Detection: <strong class='text-red-600'>Spider Mites</strong>. These tiny pests can cause yellowing and fine webbing. Isolate the plant and spray thoroughly with insecticidal soap. 🕷️",
                "Detection: <strong class='text-red-600'>Leaf Spot Disease</strong>. Often caused by bacteria or fungi. Remove affected leaves and ensure good air circulation. 🍂",
                "Detection: <strong class='text-red-600'>Nutrient Deficiency</strong>. Your plant shows signs of chlorosis. It may be lacking iron or nitrogen. 🌿",
                "Uncertain detection. The image quality might be low, or the symptoms are ambiguous. Please try uploading a clearer image from a different angle. ❓"
            ];
            
            const randomResult = simulatedResults[Math.floor(Math.random() * simulatedResults.length)];
            resultText.innerHTML = randomResult;
        }, 3000); // 3-second delay
    });

    // --- Initial Setup ---
    
    // Select the current active link (Home by default) and apply styles
    const initialLink = document.querySelector('[data-tab="home"]');
    if (initialLink) {
        showSection('home');
    }
});