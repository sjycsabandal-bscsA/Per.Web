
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
