
// if this shi don't work im screwed ToT






const modal = document.getElementById('story-modal');
const closeBtn = document.getElementById('close-modal');
const modalCover = document.getElementById('modal-cover');
const storyCards = document.querySelectorAll('.story-card');

let slideInterval = null; // Stores the slideshow timer

function stopSlideshow() {
  if (slideInterval) {
    clearInterval(slideInterval);
    slideInterval = null;
  }
}

storyCards.forEach(card => {
  card.addEventListener('click', () => {
    stopSlideshow(); // Reset any previous slideshow
    modalCover.classList.remove('fading');

    // Fallbacks to ensure it won't break
    const title = card.dataset.title || card.querySelector('.story-title')?.textContent || 'Untitled';
    const author = card.dataset.author || card.querySelector('.story-author')?.textContent || 'Unknown';
    const defaultCover = card.dataset.cover || card.querySelector('.story-cover')?.src || '';
    const status = card.dataset.status || 'Free';
    const gameLink = card.dataset.link || '';
    const synopsis = card.dataset.synopsis || 'No synopsis added yet.';
    const tags = card.dataset.tags ? card.dataset.tags.split(',') : [];

    // Parse comma-separated covers, or fall back to the single cover
    const coverList = card.dataset.covers
      ? card.dataset.covers.split(',').map(url => url.trim()).filter(Boolean)
      : [defaultCover];

    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-author').textContent = `by ${author}`;
    document.getElementById('modal-synopsis').textContent = synopsis;

    // Set initial cover image
    let currentIndex = 0;
    modalCover.src = coverList[0];
    modalCover.alt = title;

    // Start auto-transitioning if there is more than 1 image
    if (coverList.length > 1) {
      slideInterval = setInterval(() => {
        // 1. Fade out
        modalCover.classList.add('fading');

        // 2. Swap image after fade-out completes (400ms matches CSS transition)
        setTimeout(() => {
          currentIndex = (currentIndex + 1) % coverList.length;
          modalCover.src = coverList[currentIndex];

          // 3. Fade back in
          modalCover.classList.remove('fading');
        }, 400);

      }, 3000); // Changes picture every 3 seconds
    }

    // Status Badge (Free vs Paid)
    const statusEl = document.getElementById('modal-status');
    statusEl.textContent = status;
    statusEl.classList.toggle('paid', status.toLowerCase() === 'paid');

    // Link Button Section
    const linkSection = document.getElementById('modal-link-section');
    const linkBtn = document.getElementById('modal-link-btn');
    if (gameLink) {
      linkBtn.href = gameLink;
      linkSection.style.display = 'flex';
    } else {
      linkSection.style.display = 'none';
    }

    // Tags
    const tagsContainer = document.getElementById('modal-tags');
    tagsContainer.innerHTML = '';
    tags.forEach(tag => {
      const span = document.createElement('span');
      span.className = 'tag-pill';
      span.textContent = tag.trim();
      tagsContainer.appendChild(span);
    });

    modal.showModal();
  });
});

// Close when clicking the X button
closeBtn.addEventListener('click', () => {
  stopSlideshow();
  modal.close();
});

// Close when clicking outside the modal box
modal.addEventListener('click', (e) => {
  const rect = modal.getBoundingClientRect();
  const isInDialog = (
    e.clientX >= rect.left &&
    e.clientX <= rect.right &&
    e.clientY >= rect.top &&
    e.clientY <= rect.bottom
  );
  if (!isInDialog) {
    stopSlideshow();
    modal.close();
  }
});

// Also stop slideshow if closed via the Escape key
modal.addEventListener('close', stopSlideshow);

//  *SEARCH FILTER AND AUTOCOMPLETE SUGGESTIONS*

const searchInput = document.getElementById('tag-search');
const clearSearchBtn = document.getElementById('clear-search');
const suggestionsList = document.getElementById('tag-suggestions');

// 1. Automatically gather all unique tags from your story cards
const allTags = new Set();
storyCards.forEach(card => {
  if (card.dataset.tags) {
    card.dataset.tags.split(',').forEach(tag => {
      const cleanTag = tag.trim();
      if (cleanTag) allTags.add(cleanTag);
    });
  }
});
const uniqueTags = Array.from(allTags).sort();

// 2. Filter story cards based on the current query
function filterStories(query) {
  const cleanQuery = query.toLowerCase().trim();
  
  // Show or hide the X button
  clearSearchBtn.style.display = cleanQuery.length > 0 ? 'block' : 'none';

  storyCards.forEach(card => {
    const tags = (card.dataset.tags || '').toLowerCase();
    if (cleanQuery === '' || tags.includes(cleanQuery)) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

// 3. Render the autocomplete suggestions dropdown
function updateSuggestions(query) {
  const cleanQuery = query.toLowerCase().trim();
  suggestionsList.innerHTML = '';

  if (cleanQuery === '') {
    suggestionsList.style.display = 'none';
    return;
  }

  // Find tags that match what you're typing (prioritizing tags that start with the typed letters)
  const matches = uniqueTags
    .filter(tag => tag.toLowerCase().includes(cleanQuery))
    .sort((a, b) => {
      const aStarts = a.toLowerCase().startsWith(cleanQuery);
      const bStarts = b.toLowerCase().startsWith(cleanQuery);
      return bStarts - aStarts;
    });

  if (matches.length === 0) {
    suggestionsList.style.display = 'none';
    return;
  }

  matches.forEach(tag => {
    const li = document.createElement('li');
    li.textContent = tag;
    
    // Fill input, filter cards, and close dropdown on click
    li.addEventListener('click', () => {
      searchInput.value = tag;
      filterStories(tag);
      suggestionsList.style.display = 'none';
    });
    
    suggestionsList.appendChild(li);
  });

  suggestionsList.style.display = 'block';
}

// Event: Typing in the search bar
searchInput.addEventListener('input', (e) => {
  const val = e.target.value;
  filterStories(val);
  updateSuggestions(val);
});

// Event: Clicking the X button to clear
clearSearchBtn.addEventListener('click', () => {
  searchInput.value = '';
  filterStories('');
  suggestionsList.style.display = 'none';
  searchInput.focus();
});

// Event: Hide suggestions dropdown when clicking outside the search box
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-box')) {
    suggestionsList.style.display = 'none';
  }
});



