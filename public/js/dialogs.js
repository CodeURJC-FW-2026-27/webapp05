// Shows the error with a custom message
function showErrorDialog(message) {
    const modalEl = document.getElementById('error-dialog-modal');
    const messageEl= document.getElementById('error-dialog-message');
    if (messageEl) {
        messageEl.textContent = message || 'An unexpected error occured.';
    }
    if (modalEl && window.bootstrap) {
        const modal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
        modal.show();
    } else {
        alert(message);
    }
}
//Opens the confirmation and resolves with true if accepted or false if cancelled/closed
function showConfirmDialog(message) {
    const modalEl = document.getElementById('confirm-dialog-modal');
    const messageEl = document.getElementById('confirm-dialog-message');
    const acceptBtn = document.getElementById('confirm-dialog-accept-btn');

    if(!modalEl || !messageEl || !acceptBtn || !window.bootstrap) {
        return Promise.resolve(confirm(message));
    }
    messageEl.textContent = message;
    const modal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
    
    return new Promise((resolve)  => {
        let accepted = false;

        function onAccept() {
            accepted = true;
            modal.hide();
        }
        function onHidden() {
            acceptBtn.removeEventListener('click', onAccept);
            modalEl.removeEventListener('hidden.bs.modal', onHidden);
            resolve(accepted);
        }
        acceptBtn.addEventListener('click', onAccept);
        modalEl.addEventListener('hidden.bs.modal', onHidden);
        modal.show();
    });
}