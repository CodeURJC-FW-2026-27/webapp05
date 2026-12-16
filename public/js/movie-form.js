document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('movie-form');
    if (!form) return;

    form.addEventListener('submit', saveMovieAjax);
});

async function saveMovieAjax(event) {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    const submitBtn = document.getElementById('movie-submit-btn');
    const spinner = document.getElementById('movie-form-spinner');
    const formData = new FormData(form);

    if (spinner) spinner.classList.remove('d-none');
    if (submitBtn) submitBtn.disabled = true;

    try {
        const response = await fetch(form.action, {
            method: form.method || 'POST',
            headers: {
                'Accept': 'application/json',
                'X-Requested-With': 'XMLHttpRequest'
    },
    body: formData
  });
  const result = await response.json();
  if (!response.ok || !result.ok) {
    showErrorDialog(result.message || 'Error while saving the movie.');
    return;
  }

  window.location = result.redirectUrl || '/';

  } catch(error) {
    showErrorDialog('Communication error with the server while saving the movie');
  } finally {
    if (spinner) spinner.classList.add('d-none');
    if (submitBtn) submitBtn.disabled = false;
       }
    }