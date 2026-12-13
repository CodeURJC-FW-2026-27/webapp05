const SCROLL_MARGIN = 200;

const grid = document.getElementById('movie-grid');
const spinner = document.getElementById('loading-spinner');

let currentPage = 1;
let isLoading = false;

function isNearBottom() {
    return window.innerHeight + window.scrollY >= document.body.offsetHeight - SCROLL_MARGIN;
}

// Waits until the images have their final size, so the page height is correct
async function waitForImages() {
    const images = [...grid.querySelectorAll('img')];
    await Promise.all(images.map(image => image.decode().catch(() => {})));
}

async function loadNextPage() {
    const totalPages = Number(grid.dataset.totalPages);
    if (isLoading || currentPage >= totalPages || !isNearBottom()) return;

    isLoading = true;
    spinner.classList.remove('d-none');
    let loaded = false;

    // Keeps the current path and filters (search or genre)
    const url = new URL(window.location.href);
    url.searchParams.set('page', currentPage + 1);
    url.searchParams.set('partial', 'true');

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
        grid.insertAdjacentHTML('beforeend', await response.text());
        currentPage++;
        await waitForImages();
        loaded = true;
    } catch (error) {
        console.error(error);
    } finally {
        isLoading = false;
        spinner.classList.add('d-none');
    }

    // On big screens one page may not be enough to fill the window
    if (loaded) loadNextPage();
}

window.addEventListener('scroll', loadNextPage);
window.addEventListener('load', loadNextPage);