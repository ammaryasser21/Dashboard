document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.zone-checkbox').forEach(box => {
        box.addEventListener('change', (e) => {
            const statusBadge = e.target.closest('.zone-item').querySelector('.zone-status');
            if (e.target.checked) {
                statusBadge.classList.remove('inactive');
                statusBadge.classList.add('active');
                statusBadge.textContent = 'مفعل';
            } else {
                statusBadge.classList.remove('active');
                statusBadge.classList.add('inactive');
                statusBadge.textContent = 'غير مفعل';
            }
        });
    });
    
    const settingsForm = document.querySelector('#settingsForm');
    const saveBtn = document.getElementById('saveGeneralSettingsBtn');
    const cancelBtn = document.getElementById('cancelGeneralSettingsBtn');
    
    if (settingsForm) {
        const rules = [
            {
                selector: '#siteName',
                rules: [validationRules.required]
            },
            {
                selector: '#siteUrl',
                rules: [validationRules.required, validationRules.url]
            },
            {
                selector: '#siteEmail',
                rules: [validationRules.required, validationRules.email]
            }
        ];

        // Initialize form validation (for form submission if needed)
        if (window.initFormValidation && window.validationRules) {
            initFormValidation('#settingsForm', rules, (event) => {
                if (window.showYStatusPopup) {
                    showYStatusPopup('تم حفظ الإعدادات بنجاح');
                }
            });
        }

        // Handle Save Button Click
        if (saveBtn) {
            saveBtn.addEventListener('click', () => {
                const siteName = document.getElementById('siteName')?.value?.trim();
                const siteUrl = document.getElementById('siteUrl')?.value?.trim();
                const siteEmail = document.getElementById('siteEmail')?.value?.trim();
                
                // Validate fields
                let isValid = true;
                let errorMessage = '';
                
                if (!siteName) {
                    isValid = false;
                    errorMessage = 'يرجى إدخال اسم الموقع';
                } else if (!siteUrl) {
                    isValid = false;
                    errorMessage = 'يرجى إدخال عنوان الموقع';
                } else {
                    try {
                        new URL(siteUrl);
                    } catch {
                        isValid = false;
                        errorMessage = 'عنوان الموقع غير صحيح';
                    }
                }
                
                if (isValid && !siteEmail) {
                    isValid = false;
                    errorMessage = 'يرجى إدخال البريد الإلكتروني';
                } else if (isValid && siteEmail) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(siteEmail)) {
                        isValid = false;
                        errorMessage = 'البريد الإلكتروني غير صحيح';
                    }
                }
                
                if (window.showYStatusPopup) {
                    if (isValid) {
                        showYStatusPopup('تم حفظ الإعدادات بنجاح');
                    } else {
                        showYStatusPopup(errorMessage);
                    }
                }
            });
        }
    }

    // Handle Cancel Button Toast
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            if (window.showYStatusPopup) {
                showYStatusPopup('تم إلغاء التغييرات');
            }
        });
    }

    // Icon preview functionality
    const iconInput = document.getElementById('iconInput');
    const iconPreview = document.getElementById('iconPreview');
    const iconFileName = document.getElementById('iconFileName');
    
    if (iconInput && iconPreview && iconFileName) {
        iconInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                // Update file name display
                iconFileName.textContent = file.name.length > 20 
                    ? file.name.substring(0, 20) + '...' 
                    : file.name;
                
                // Preview the selected image
                const reader = new FileReader();
                reader.onload = (event) => {
                    iconPreview.src = event.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }
});
