function toggleModal(modalId) {
    let modal;

    if (modalId) {
        modal = document.getElementById(modalId);
    } else {

        const modalIds = ['addCategoryModal', 'brandModal', 'tagModal', 'attributeModal', 'userModal', 'bannerModal', 'couponModal', 'articleModal', 'productModal', 'orderModal', 'inventoryModal', 'pageModal'];
        for (const id of modalIds) {
            const found = document.getElementById(id);
            if (found) {
                modal = found;
                break;
            }
        }
    }

    if (modal) {
        modal.classList.toggle('active');
        modal.style.opacity = '';
        modal.style.pointerEvents = '';
    } else {
        console.warn('No modal found' + (modalId ? ' with ID "' + modalId + '"' : ''));
    }
}


document.addEventListener('DOMContentLoaded', function () {
    const passwordToggles = document.querySelectorAll('.toggle-password');

    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', function () {
            const inputWrapper = this.closest('.input-wrapper');
            const passwordInput = inputWrapper.querySelector('input');

            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                this.classList.remove('fa-eye-slash');
                this.classList.add('fa-eye');
            } else {
                passwordInput.type = 'password';
                this.classList.remove('fa-eye');
                this.classList.add('fa-eye-slash');
            }
        });
    });
});
