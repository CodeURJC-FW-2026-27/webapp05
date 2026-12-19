document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('movie-form');
    if (!form) return;

    form.addEventListener('submit', saveMovieAjax);
    setupImageField(form);
    // Real-time title validation (waits 300 ms after the user stops typing)
    let titleTimer;
    form.movieTitle.addEventListener('input', () => {
        clearTimeout(titleTimer);
        titleTimer = setTimeout(() => validateTitle(form), 300);
    });
});

async function saveMovieAjax(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const fieldsOk = validateMovieForm(form);
    const titleOk = await validateTitle(form);
    if (!fieldsOk || !titleOk) return;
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
async function validateTitle(form) {
    const field = form.movieTitle;
    const title = field.value.trim();
    let message = '';

    if (!title) {
        message = 'Title is mandatory (max 100 characters)';
    } else if (title.length > 100) {
        message = 'Title is too long (max 100 characters)';
    } else if (!/^\p{Lu}/u.test(title)) {
        message = 'Title must start with a capital letter';
    } else {
        try {
            const params = new URLSearchParams({ title, id: form.dataset.movieId });
            const response = await fetch(`/movie/check-title?${params}`);
            const { exists } = await response.json();
            // The user kept typing while waiting: this answer is outdated
            if (field.value.trim() !== title) return false;
            if (exists) message = 'A movie with this title already exists';
        } catch (error) {
            console.error(error); // the server validates again on submit
        }
    }

    field.classList.toggle('is-invalid', Boolean(message));
    field.closest('.mb-3').querySelector('.invalid-feedback').textContent = message;
    return !message;
}
//Checks whether every character in a string is a digit(0-9)
function areOnlyDigits(str) {
  if(!str) return false;
  return str.split('').every((char) => '0123456789'.includes(char));
}
//Checks whether a date string matches  YYYY-MM-DD
function hasValidateFormat(dateStr) {
  const parts = dateStr.split('-');
  return parts.length === 3 &&
  parts[0].length === 4 &&
  parts[1].length === 2 &&
  parts[2].length === 2 &&
parts.every((part) => areOnlyDigits(part));
}
// Validates movie fields and displays Bootstrap error messages underneath
function validateMovieForm(form) {
    form.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
    form.querySelectorAll('.invalid-feedback').forEach((el) => { el.textContent = ''; });

    const rules = [
      
      {
        name: 'movieYear',
        msg: 'Introduce a valid date between 1888 and 2100 ',
        valid: (val) => {
          const y = Number(val.slice(0, 4));
          return hasValidateFormat(val) && !Number.isNaN(Date.parse(val)) && y >= 1888 && y <= 2100;
        }
      },
     {
        name: 'ageRating',
        msg: 'Select an age rating',
        valid: (val) => Boolean(val)
      },
      {
        name: 'genre',
        msg: 'Select a genre',
        valid: (val) => Boolean(val)
      },
      {
        name: 'synopsis',
        msg: 'The synopsis must have between 10 and 1000 characters',
        valid: (val) => val.length >= 10 && val.length <= 1000
      },
      {
        name: 'duration',
        msg: 'The duration must be a number between 1 and 600',
        valid: (val) => Number.isInteger(Number(val)) && Number(val) >= 1 && Number(val) <= 600
      },
      {
        name: 'director',
        msg: 'Director is mandatory(max 100 characters)',
        valid: (val) => val.length > 0 && val.length <= 100
      },
      {
        name: 'cast',
        msg: 'Cast is mandatory(max 500 characters)',
        valid: (val) => val.length > 0 && val.length <= 500
      },
    ];

    let isValid = true;
    for (const rule of rules) {
      const field = form[rule.name];
      const value = (field?.value || '').trim();
      if (!rule.valid(value)) {
        field?.classList.add('is-invalid');
        const feedback = field?.closest('.mb-3')?.querySelector('.invalid-feedback');
        if (feedback) feedback.textContent = rule.msg;
        isValid = false;
      }
    }
    return isValid;
  }
  function setupImageField(form) {
    const input = form.frontpage;
    const dropZone = document.getElementById('image-drop-zone');
    const previewBox = document.getElementById('image-preview-box');
    const preview = document.getElementById('image-preview');

    function showImage(file) {
        if (!file || !file.type.startsWith('image/')) return;
        if (preview.src.startsWith('blob:')) URL.revokeObjectURL(preview.src);
        preview.src = URL.createObjectURL(file);
        previewBox.classList.remove('d-none');
        form.removeImage.value = 'false';
    }

    input.addEventListener('change', () => showImage(input.files[0]));

    document.getElementById('remove-image-btn').addEventListener('click', () => {
        input.value = '';
        preview.removeAttribute('src');
        previewBox.classList.add('d-none');
        form.removeImage.value = 'true'; // tells the server to delete the stored image
    });

    ['dragenter', 'dragover'].forEach((eventName) => {
        dropZone.addEventListener(eventName, (event) => {
            event.preventDefault();
            dropZone.classList.add('drop-zone-active');
        });
    });
    ['dragleave', 'drop'].forEach((eventName) => {
        dropZone.addEventListener(eventName, (event) => {
            event.preventDefault();
            dropZone.classList.remove('drop-zone-active');
        });
    });
    dropZone.addEventListener('drop', (event) => {
        const file = event.dataTransfer.files[0];
        if (!file || !file.type.startsWith('image/')) return;
        input.files = event.dataTransfer.files; // so the file is sent with the form
        showImage(file);
    });

    // Dropping a file outside the zone must not open it in the browser
    window.addEventListener('dragover', (event) => event.preventDefault());
    window.addEventListener('drop', (event) => event.preventDefault());
}