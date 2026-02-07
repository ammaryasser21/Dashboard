document.addEventListener('DOMContentLoaded', () => {
    // Handle package selection - only selected package fields are required
    const packageRadios = document.querySelectorAll('input[name="selected_package"]');
    const allPackageFields = document.querySelectorAll('[data-package-field]');

    // Function to update required fields based on selected package
    function updatePackageFields() {
        const selectedPackage = document.querySelector('input[name="selected_package"]:checked');

        // Disable all package fields first and remove validation errors
        allPackageFields.forEach(field => {
            field.removeAttribute('required');
            field.disabled = true;
            field.classList.remove('is-invalid');

            // Remove error labels
            const container = field.closest('.form-field');
            const errorLabel = container?.querySelector('.validation-error-label');
            if (errorLabel) {
                errorLabel.remove();
            }
        });

        // Enable only the selected package fields
        if (selectedPackage) {
            const packageValue = selectedPackage.value;
            const selectedFields = document.querySelectorAll(`[data-package-field="${packageValue}"]`);
            selectedFields.forEach(field => {
                field.disabled = false;
                // Add required to fields that have * in their label
                const formField = field.closest('.form-field');
                const label = formField?.querySelector('label');
                if (label && label.querySelector('.danger')) {
                    field.setAttribute('required', 'required');
                }
            });
        }
    }

    // Listen to package selection changes
    packageRadios.forEach(radio => {
        radio.addEventListener('change', updatePackageFields);
    });

    // Check if any package is pre-selected
    updatePackageFields();

    // Initialize validation
    const basicValidationRules = [
        { selector: '#templateName', rules: [window.validationRules.required] },
        { selector: '#templateDesc', rules: [window.validationRules.required] },
        { selector: '#templateCategory', rules: [window.validationRules.required] },
        { selector: '#templateVersion', rules: [window.validationRules.required] },
        { selector: '#previewUrl', rules: [window.validationRules.required, window.validationRules.url] },
        { selector: '#cover-img', rules: [window.validationRules.required] },
        { selector: '#lastUpdate', rules: [window.validationRules.required] }
    ];

    initFormValidation('#templateForm', basicValidationRules, (event) => {
        // Additional validation for package fields
        const selectedPackage = document.querySelector('input[name="selected_package"]:checked');
        const pricingContainer = document.querySelector('.pricing-container');

        // Clear previous package group error
        const existingGroupError = pricingContainer.parentElement.querySelector('.group-error-label');
        if (existingGroupError) existingGroupError.remove();

        if (!selectedPackage) {
            const errorLabel = document.createElement('div');
            errorLabel.className = 'group-error-label';
            errorLabel.textContent = 'يرجى اختيار باقة واحدة على الأقل';
            errorLabel.style.color = 'var(--y-color-danger)';
            errorLabel.style.marginTop = '8px';
            errorLabel.style.fontSize = 'var(--font-xs)';
            pricingContainer.parentElement.appendChild(errorLabel);

            pricingContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return false;
        }

        // Validate device compatibility - at least one checkbox must be checked
        const deviceCheckboxes = document.querySelectorAll('#comp-desktop, #comp-tablet, #comp-mobile');
        const isAnyDeviceChecked = Array.from(deviceCheckboxes).some(cb => cb.checked);
        const deviceContainer = deviceCheckboxes[0]?.closest('.form-field');

        // Clear previous device error
        const existingDeviceError = deviceContainer?.querySelector('.group-error-label');
        if (existingDeviceError) existingDeviceError.remove();

        if (!isAnyDeviceChecked) {
            const errorLabel = document.createElement('div');
            errorLabel.className = 'group-error-label';
            errorLabel.textContent = 'يرجى اختيار جهاز واحد على الأقل';
            errorLabel.style.color = 'var(--y-color-danger)';
            errorLabel.style.marginTop = '8px';
            errorLabel.style.fontSize = 'var(--font-xs)';
            deviceContainer.appendChild(errorLabel);

            deviceContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return false;
        }

        // Validate enabled package fields
        const packageValue = selectedPackage.value;
        const selectedFields = document.querySelectorAll(`[data-package-field="${packageValue}"]`);
        let isValid = true;

        selectedFields.forEach(field => {
            // Use checkValidity() to respect type="number", min, and required attributes
            if (!field.checkValidity()) {
                field.classList.add('is-invalid');

                // Add error label if not exists
                const container = field.closest('.form-field');
                if (container && !container.querySelector('.validation-error-label')) {
                    const errorLabel = document.createElement('span');
                    errorLabel.className = 'validation-error-label';

                    // Determine specific error message
                    if (field.validity.valueMissing) {
                        errorLabel.textContent = 'هذا الحقل مطلوب';
                    } else if (field.validity.rangeUnderflow) {
                        errorLabel.textContent = `القيمة يجب أن تكون أكبر من أو تساوي ${field.min}`;
                    } else if (field.validity.badInput || field.validity.typeMismatch) {
                        errorLabel.textContent = 'قيمة غير صحيحة';
                    } else {
                        errorLabel.textContent = field.validationMessage;
                    }

                    container.appendChild(errorLabel);
                }

                isValid = false;
            } else {
                field.classList.remove('is-invalid');
                const container = field.closest('.form-field');
                const errorLabel = container?.querySelector('.validation-error-label');
                if (errorLabel) errorLabel.remove();
            }
        });

        if (!isValid) {
            // Scroll to first error in package fields
            const firstError = document.querySelector('[data-package-field].is-invalid');
            if (firstError) {
                firstError.closest('.form-field')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return false;
        }

        // Success Action
        showYStatusPopup('تم حفظ القالب بنجاح');
        setTimeout(() => window.location.href = '../templates/index.html', 1500);
    });

    // Clear validation errors when user types in package fields
    allPackageFields.forEach(field => {
        field.addEventListener('input', () => {
            if (field.checkValidity()) {
                field.classList.remove('is-invalid');
                const container = field.closest('.form-field');
                const errorLabel = container?.querySelector('.validation-error-label');
                if (errorLabel) errorLabel.remove();
            }
        });
    });

    // Clear device compatibility error when user checks a checkbox
    const deviceCheckboxes = document.querySelectorAll('#comp-desktop, #comp-tablet, #comp-mobile');
    deviceCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const deviceContainer = checkbox.closest('.form-field');
            const errorLabel = deviceContainer?.querySelector('.group-error-label');
            if (errorLabel) errorLabel.remove();
        });
    });
});