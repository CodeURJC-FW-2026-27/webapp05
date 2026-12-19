document.addEventListener("DOMContentLoaded", () => {
    const reviewsSection = document.getElementById("reviews-section");
    if (!reviewsSection) return;

    const movieId = reviewsSection.dataset.movieId;
    const reviewsList = document.getElementById("reviews-list");
    const createForm = document.getElementById("create-review-form");
    const spinner = document.getElementById("reviews-spinner");
    const errorModalEl = document.getElementById("review-error-modal");
    const errorMessageEl = document.getElementById("review-error-message");
    const errorModal = errorModalEl && window.bootstrap
        ? new window.bootstrap.Modal(errorModalEl)
        : null;

    function setLoading(isLoading) {
        if (spinner) {
            spinner.classList.toggle("d-none", !isLoading);
        }
        reviewsSection.querySelectorAll("button").forEach((btn) => {
            btn.disabled = isLoading;
        });
    }

    function showErrorModal(message) {
        if (errorModal && errorMessageEl) {
            errorMessageEl.textContent = message;
            errorModal.show();
        }
    }

    function setFieldError(field, message) {
        const feedback = field.parentElement.querySelector(".invalid-feedback");
        if (message) {
            field.classList.remove("is-valid");
            field.classList.add("is-invalid");
            if (feedback) feedback.textContent = message;
            return false;
        }
        field.classList.remove("is-invalid");
        field.classList.add("is-valid");
        if (feedback) feedback.textContent = "";
        return true;
    }

    function clearFormValidation(form) {
        form.querySelectorAll(".form-control, .form-select").forEach((field) => {
            field.classList.remove("is-valid", "is-invalid");
            const feedback = field.parentElement.querySelector(".invalid-feedback");
            if (feedback) feedback.textContent = "";
        });
    }

    function validateReviewForm(form) {
        const authorField = form.querySelector('[name="author"]');
        const titleField = form.querySelector('[name="title"]');
        const ratingField = form.querySelector('[name="rating"]');
        const textField = form.querySelector('[name="text"]');

        let isValid = true;

        if (authorField) {
            const authorVal = authorField.value.trim();
            const ok = setFieldError(
                authorField,
                authorVal ? "" : "El nombre es obligatorio."
            );
            if (!ok) isValid = false;
        }

        if (titleField) {
            const titleVal = titleField.value.trim();
            let msg = "";
            if (!titleVal) {
                msg = "El título es obligatorio.";
            } else if (titleVal.length > 100) {
                msg = "El título no puede superar los 100 caracteres.";
            }
            if (!setFieldError(titleField, msg)) isValid = false;
        }

        if (ratingField) {
            const ratingNum = Number(ratingField.value);
            const validRating = Number.isInteger(ratingNum) && ratingNum >= 1 && ratingNum <= 5;
            const ok = setFieldError(
                ratingField,
                validRating ? "" : "Selecciona una puntuación del 1 al 5."
            );
            if (!ok) isValid = false;
        }

        if (textField) {
            const textVal = textField.value.trim();
            let msg = "";
            if (textVal.length < 10) {
                msg = "La reseña debe tener al menos 10 caracteres.";
            } else if (textVal.length > 500) {
                msg = "La reseña no puede superar los 500 caracteres.";
            }
            if (!setFieldError(textField, msg)) isValid = false;
        }

        return isValid;
    }
    async function validateReviewTitleUnique(form, reviewId = "") {
        const titleField = form.querySelector('[name="title"]');
        const title = titleField.value.trim();
        // Empty or too long titles were already reported by validateReviewForm
        if (!title || title.length > 100) return true;

        try {
            const params = new URLSearchParams({ title, id: reviewId });
            const response = await fetch(`/movie/${movieId}/review/check-title?${params}`);
            const { exists } = await response.json();
            return setFieldError(titleField, exists ? "A review with this title already exists." : "");
        } catch (error) {
            console.error(error); // the server validates again when saving
            return true;
        }
    }
    async function sendAjaxRequest(url, method, payload = null) {
        const options = {
            method,
            headers: {
                "Accept": "application/json",
                "X-Requested-With": "XMLHttpRequest"
            }
        };
        if (payload !== null) {
            options.headers["Content-Type"] = "application/json";
            options.body = JSON.stringify(payload);
        }
        const response = await fetch(url, options);
        const data = await response.json();
        if (!response.ok || !data.ok) {
            throw new Error(data.message || "Ha ocurrido un error en la operación.");
        }
        return data;
    }

    function removeEmptyPlaceholder() {
        const emptyMsg = document.getElementById("no-reviews-msg");
        if (emptyMsg) emptyMsg.remove();
    }

    function ensureEmptyPlaceholder() {
        if (!reviewsList.querySelector(".review-item") && !document.getElementById("no-reviews-msg")) {
            const div = document.createElement("div");
            div.id = "no-reviews-msg";
            div.className = "list-group-item p-3 text-muted";
            div.textContent = "No reviews yet. No seas el último en opinar, ¡sé el primero!";
            reviewsList.appendChild(div);
        }
    }

    function renderReviewItem(review) {
        const reviewId = review._id;
        const stars = review.stars || "★".repeat(Number(review.rating) || 0);
        const item = document.createElement("div");
        item.className = "list-group-item d-flex justify-content-between align-items-start p-3 review-item";
        item.dataset.reviewId = reviewId;
        item.dataset.rating = String(review.rating);

        item.innerHTML = `
            <div class="ms-2 me-auto review-content">
                <div class="fw-bold">
                    <span class="review-title"></span>
                    <span class="text-warning ms-1 review-stars"></span>
                </div>
                <div class="text-muted small mb-1">by <span class="review-author"></span></div>
                <div class="review-text"></div>
            </div>
            <div class="d-flex gap-1 review-actions">
                <button type="button" class="btn btn-sm btn-outline-secondary btn-edit-review">Edit</button>
                <button type="button" class="btn btn-sm btn-outline-danger btn-delete-review">Delete</button>
            </div>
        `;

        fillReviewItemValues(item, { ...review, stars });
        return item;
    }

    function fillReviewItemValues(item, review) {
        item.dataset.rating = String(review.rating);
        item.querySelector(".review-title").textContent = review.title;
        item.querySelector(".review-stars").textContent = review.stars || "★".repeat(Number(review.rating) || 0);
        item.querySelector(".review-author").textContent = review.author;
        item.querySelector(".review-text").textContent = review.text;
    }

    function switchToEditMode(item) {
        if (item.querySelector(".edit-review-form")) return;

        const reviewId = item.dataset.reviewId;
        const currentAuthor = item.querySelector(".review-author").textContent.trim();
        const currentTitle = item.querySelector(".review-title").textContent.trim();
        const currentRating = Number(item.dataset.rating) || 1;
        const currentText = item.querySelector(".review-text").textContent.trim();

        item.dataset.originalHtml = item.innerHTML;
        item.classList.remove("d-flex", "justify-content-between", "align-items-start");

        const ratingOptionsHtml = [1, 2, 3, 4, 5].map((val) => {
            const selectedAttr = val === currentRating ? "selected" : "";
            const label = `${val} star${val > 1 ? "s" : ""}`;
            return `<option value="${val}" ${selectedAttr}>${label}</option>`;
        }).join("");

        item.innerHTML = `
            <form class="edit-review-form" data-review-id="${reviewId}" novalidate>
                <div class="mb-2">
                    <label class="form-label">Your Name</label>
                    <input type="text" class="form-control form-control-sm" name="author" required />
                    <div class="invalid-feedback"></div>
                </div>
                <div class="mb-2">
                    <label class="form-label">Review Title</label>
                    <input type="text" class="form-control form-control-sm" name="title" maxlength="100" required />
                    <div class="invalid-feedback"></div>
                </div>
                <div class="mb-2">
                    <label class="form-label">Your Rating</label>
                    <select class="form-select form-select-sm" name="rating" required>
                        ${ratingOptionsHtml}
                    </select>
                    <div class="invalid-feedback"></div>
                </div>
                <div class="mb-3">
                    <label class="form-label">Your Review</label>
                    <textarea class="form-control form-control-sm" name="text" rows="3" minlength="10" maxlength="500" required></textarea>
                    <div class="invalid-feedback"></div>
                </div>
                <div class="d-flex gap-2">
                    <button type="submit" class="btn btn-sm btn-primary">Save</button>
                    <button type="button" class="btn btn-sm btn-secondary btn-cancel-edit">Cancel</button>
                </div>
            </form>
        `;

        const form = item.querySelector(".edit-review-form");
        form.querySelector('[name="author"]').value = currentAuthor;
        form.querySelector('[name="title"]').value = currentTitle;
        form.querySelector('[name="text"]').value = currentText;
    }

    function restoreViewMode(item) {
        if (!item.dataset.originalHtml) return;
        item.innerHTML = item.dataset.originalHtml;
        delete item.dataset.originalHtml;
        item.classList.add("d-flex", "justify-content-between", "align-items-start");
    }

    if (createForm) {
        createForm.addEventListener("submit", async (event) => {
            event.preventDefault();
            const fieldsOk = validateReviewForm(createForm);
            const titleOk = await validateReviewTitleUnique(createForm);
            if (!fieldsOk || !titleOk) return;

            const formData = new FormData(createForm);
            const payload = {
                author: (formData.get("author") || "").trim(),
                title: (formData.get("title") || "").trim(),
                rating: Number(formData.get("rating")),
                text: (formData.get("text") || "").trim()
            };

            setLoading(true);
            try {
                const data = await sendAjaxRequest(`/movie/${movieId}/review`, "POST", payload);
                removeEmptyPlaceholder();
                reviewsList.appendChild(renderReviewItem(data.review));
                createForm.reset();
                clearFormValidation(createForm);
            } catch (err) {
                showErrorModal(err.message);
            } finally {
                setLoading(false);
            }
        });
    }

    if (reviewsList) {
        reviewsList.addEventListener("click", async (event) => {
            const editBtn = event.target.closest(".btn-edit-review");
            const deleteBtn = event.target.closest(".btn-delete-review");
            const cancelBtn = event.target.closest(".btn-cancel-edit");
            const item = event.target.closest(".review-item");

            if (!item) return;

            if (editBtn) {
                switchToEditMode(item);
                return;
            }

            if (cancelBtn) {
                restoreViewMode(item);
                return;
            }

            if (deleteBtn) {
                const reviewId = item.dataset.reviewId;
                setLoading(true);
                try {
                    await sendAjaxRequest(`/movie/${movieId}/review/${reviewId}/delete`, "POST");
                    item.remove();
                    ensureEmptyPlaceholder();
                } catch (err) {
                    showErrorModal(err.message);
                } finally {
                    setLoading(false);
                }
            }
        });

        reviewsList.addEventListener("submit", async (event) => {
            const editForm = event.target.closest(".edit-review-form");
            if (!editForm) return;
            event.preventDefault();

            const fieldsOk = validateReviewForm(editForm);
            const titleOk = await validateReviewTitleUnique(editForm, editForm.dataset.reviewId);
            if (!fieldsOk || !titleOk) return;

            const item = editForm.closest(".review-item");
            const reviewId = item.dataset.reviewId;
            const formData = new FormData(editForm);
            const payload = {
                author: (formData.get("author") || "").trim(),
                title: (formData.get("title") || "").trim(),
                rating: Number(formData.get("rating")),
                text: (formData.get("text") || "").trim()
            };

            setLoading(true);
            try {
                const data = await sendAjaxRequest(`/movie/${movieId}/review/${reviewId}`, "POST", payload);
                restoreViewMode(item);
                fillReviewItemValues(item, data.review);
            } catch (err) {
                showErrorModal(err.message);
            } finally {
                setLoading(false);
            }
        });
    }
});