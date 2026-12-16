document.addEventListener('DOMContentLoaded', () => {
const deleteBtn = document.getElementById('delete-movie-btn');
if(!deleteBtn) return;

deleteBtn.addEventListener('click', deleteMovie);
});

async function deleteMovie(event) {
    const button = event.currentTarget;
    const movieId = button.dataset.movieId;
    const spinner = document.getElementById('delete-movie-spinner');
    
    const confirmed = await showConfirmDialog('Are you sure you want to delete this movie?');
    if (!confirmed) return;

    if (spinner) spinner.classList.remove ('d-none');
    button.disabled = true;

    try {
        const response = await fetch(`/movie/${movieId}/delete`, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'X-Requested-With': 'XMLHttpRequest'
            }
        });
        const result = await response.json();

        if(!response.ok || !result.ok) {
            showErrorDialog(result.message || 'The movie could not be deleted');
            return;
        }
        
        window.location = result.redirectUrl || '/';
    } catch (error) {
        showErrorDialog('Communication error with the server when deleting the movie.');
    } finally {
        if (spinner) spinner.classList.add('d-none');
        button.disabled = false;
    }
}
