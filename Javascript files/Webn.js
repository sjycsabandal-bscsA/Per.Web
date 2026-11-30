
  const modal = document.getElementById('story-modal');
  const closeBtn = document.getElementById('close-modal');
  const storyCards = document.querySelectorAll('.story-card');

  storyCards.forEach(card => {
    card.addEventListener('click', () => {
      // Fallbacks to ensure it won't break.
      const title = card.dataset.title || card.querySelector('.story-title')?.textContent || 'Untitled';
      const author = card.dataset.author || card.querySelector('.story-author')?.textContent || 'Unknown';
      const cover = card.dataset.cover || card.querySelector('.story-cover')?.src || '';
      const status = card.dataset.status || 'Completed';
      const parts = card.dataset.parts || '';
      const synopsis = card.dataset.synopsis || 'No synopsis added yet.';
      const tags = card.dataset.tags ? card.dataset.tags.split(',') : [];

      document.getElementById('modal-title').textContent = title;
      document.getElementById('modal-author').textContent = `by ${author}`;
      document.getElementById('modal-cover').src = cover;
      document.getElementById('modal-cover').alt = title;
      document.getElementById('modal-parts').textContent = parts;
      document.getElementById('modal-synopsis').textContent = synopsis;

      const statusEl = document.getElementById('modal-status');
      statusEl.textContent = status;
      statusEl.classList.toggle('ongoing', status.toLowerCase() === 'ongoing');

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
  closeBtn.addEventListener('click', () => modal.close());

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
      modal.close();
    }
  });

