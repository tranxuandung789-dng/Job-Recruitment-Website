/**
 * D-JOBS Recruitment Agency — Layout, Modal & Progressive UI Script
 * File: ~/Scripts/recruitment.js
 */

document.addEventListener("DOMContentLoaded", function () {
    // =========================================================================
    // 1. CUSTOM NEUTRAL CONFIRM / INFO MODAL (Replaces native alert/confirm)
    // =========================================================================
    var modalHtml = '' +
        '<div class="modal fade" id="djobsCustomModal" tabindex="-1" aria-labelledby="djobsModalTitle" aria-hidden="true">' +
        '  <div class="modal-dialog modal-dialog-centered" style="max-width: 420px;">' +
        '    <div class="modal-content dj-modal-content">' +
        '      <div class="modal-body p-4 text-center">' +
        '        <div id="djobsModalIcon" class="dj-modal-icon">' +
        '          <i class="bi bi-question-lg"></i>' +
        '        </div>' +
        '        <h5 id="djobsModalTitle" class="fw-semibold mb-2" style="color: var(--text-primary); font-size: 17px;">Xác nhận thao tác</h5>' +
        '        <p id="djobsModalMessage" class="mb-4" style="color: var(--text-secondary); font-size: 14px; line-height: 1.6; white-space: pre-line; overflow-wrap: anywhere;"></p>' +
        '        <div class="d-flex justify-content-center gap-2">' +
        '          <button type="button" id="djobsModalCancel" class="btn-dj btn-dj-secondary btn-dj-sm" data-bs-dismiss="modal">Hủy bỏ</button>' +
        '          <button type="button" id="djobsModalConfirm" class="btn-dj btn-dj-primary btn-dj-sm">Đồng ý</button>' +
        '        </div>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '</div>';
    document.body.insertAdjacentHTML('beforeend', modalHtml);

    var modalEl = document.getElementById('djobsCustomModal');
    var bsModal = typeof bootstrap !== 'undefined' ? new bootstrap.Modal(modalEl) : null;
    var iconEl = document.getElementById('djobsModalIcon');
    var titleEl = document.getElementById('djobsModalTitle');
    var msgEl = document.getElementById('djobsModalMessage');
    var cancelBtn = document.getElementById('djobsModalCancel');
    var confirmBtn = document.getElementById('djobsModalConfirm');

    function resetConfirmBtn(isDanger) {
        confirmBtn.className = isDanger
            ? 'btn-dj btn-dj-danger-solid btn-dj-sm'
            : 'btn-dj btn-dj-primary btn-dj-sm';
    }

    function showConfirmModal(options) {
        if (!bsModal) {
            if (confirm(options.message)) options.onConfirm();
            return;
        }
        titleEl.innerText = options.title || "Xác nhận";
        msgEl.innerText = options.message || "Bạn có chắc chắn muốn thực hiện thao tác này?";
        cancelBtn.style.display = "inline-flex";
        confirmBtn.innerText = options.confirmText || "Đồng ý";

        iconEl.classList.remove('is-danger', 'is-info');
        if (options.type === "danger") {
            iconEl.classList.add('is-danger');
            iconEl.innerHTML = '<i class="bi bi-exclamation-triangle"></i>';
            resetConfirmBtn(true);
        } else {
            iconEl.innerHTML = '<i class="bi bi-question-lg"></i>';
            resetConfirmBtn(false);
        }

        confirmBtn.onclick = function () {
            bsModal.hide();
            if (typeof options.onConfirm === "function") options.onConfirm();
        };

        bsModal.show();
    }

    function showInfoModal(title, message, isWarning) {
        if (!bsModal) {
            alert(message);
            return;
        }
        titleEl.innerText = title || "Thông báo";
        msgEl.innerText = message || "";
        cancelBtn.style.display = "none";
        confirmBtn.innerText = "Đã hiểu";
        resetConfirmBtn(false);

        iconEl.classList.remove('is-danger', 'is-info');
        if (isWarning) {
            iconEl.classList.add('is-danger');
            iconEl.innerHTML = '<i class="bi bi-exclamation-circle"></i>';
        } else {
            iconEl.classList.add('is-info');
            iconEl.innerHTML = '<i class="bi bi-envelope-open"></i>';
        }

        confirmBtn.onclick = function () {
            bsModal.hide();
        };

        bsModal.show();
    }

    // =========================================================================
    // 2. SIDEBAR FILTER PAGINATION (5 items / page, neutral controls)
    // =========================================================================
    var pagerGroups = document.querySelectorAll('[data-aside-pager]');
    pagerGroups.forEach(function (group) {
        var pageSize = parseInt(group.getAttribute('data-page-size') || '5', 10);
        var items = Array.from(group.querySelectorAll('.aside-paged-item'));
        if (items.length <= pageSize) return;

        var totalPages = Math.ceil(items.length / pageSize);
        var currentPage = 1;

        var activeIndex = items.findIndex(function (el) {
            return el.classList.contains('is-active') || el.classList.contains('active');
        });
        if (activeIndex >= 0) {
            currentPage = Math.floor(activeIndex / pageSize) + 1;
        }

        var navBar = document.createElement('div');
        navBar.className = 'dj-pager-bar';
        navBar.innerHTML = '' +
            '<span class="dj-pager-indicator">1/' + totalPages + '</span>' +
            '<div class="dj-pager-actions">' +
            '  <button type="button" class="dj-pager-btn aside-prev-btn" aria-label="Trang trước">' +
            '    <i class="bi bi-chevron-left"></i>' +
            '  </button>' +
            '  <button type="button" class="dj-pager-btn aside-next-btn" aria-label="Trang sau">' +
            '    <i class="bi bi-chevron-right"></i>' +
            '  </button>' +
            '</div>';
        group.appendChild(navBar);

        var indicator = navBar.querySelector('.dj-pager-indicator');
        var prevBtn = navBar.querySelector('.aside-prev-btn');
        var nextBtn = navBar.querySelector('.aside-next-btn');

        function renderPage() {
            var start = (currentPage - 1) * pageSize;
            var end = start + pageSize;

            items.forEach(function (item, idx) {
                item.style.display = (idx >= start && idx < end) ? 'flex' : 'none';
            });

            indicator.innerText = currentPage + '/' + totalPages;
            prevBtn.disabled = currentPage <= 1;
            nextBtn.disabled = currentPage >= totalPages;
        }

        prevBtn.addEventListener('click', function () {
            if (currentPage > 1) {
                currentPage--;
                renderPage();
            }
        });

        nextBtn.addEventListener('click', function () {
            if (currentPage < totalPages) {
                currentPage++;
                renderPage();
            }
        });

        renderPage();
    });

    // =========================================================================
    // 3. MOBILE FILTER SIDEBAR TOGGLE (Jobs/Index browse mode)
    // =========================================================================
    var filterToggleBtns = document.querySelectorAll('[data-filter-toggle]');
    filterToggleBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var targetId = btn.getAttribute('data-filter-toggle') || 'djFilterPanel';
            var panel = document.getElementById(targetId);
            if (!panel) return;
            var isOpen = panel.classList.toggle('is-open');
            btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
    });

    // =========================================================================
    // 4. PASSWORD VISIBILITY TOGGLE (Login & Register)
    // =========================================================================
    var pwdToggleBtns = document.querySelectorAll('[data-toggle-password]');
    pwdToggleBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var targetId = btn.getAttribute('data-toggle-password');
            var input = targetId ? document.getElementById(targetId) : null;
            if (!input) return;

            var isPassword = input.type === 'password';
            input.type = isPassword ? 'text' : 'password';
            btn.setAttribute('aria-pressed', isPassword ? 'true' : 'false');
            btn.setAttribute('aria-label', isPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu');

            var icon = btn.querySelector('i');
            if (icon) {
                icon.className = isPassword ? 'bi bi-eye-slash' : 'bi bi-eye';
            }
        });
    });

    // =========================================================================
    // 5. AUTO-DISMISS NON-ERROR SUCCESS ALERTS AFTER 4.5s (Errors stay persistent)
    // =========================================================================
    var successAlerts = document.querySelectorAll('.alert-success, .dj-alert-success');
    successAlerts.forEach(function (alertBox) {
        setTimeout(function () {
            if (!alertBox || !document.body.contains(alertBox)) return;

            if (alertBox.classList.contains('alert-dismissible') && typeof bootstrap !== 'undefined') {
                var bsAlert = bootstrap.Alert.getOrCreateInstance(alertBox);
                bsAlert.close();
            } else {
                alertBox.style.transition = 'opacity 0.35s ease';
                alertBox.style.opacity = '0';
                setTimeout(function () {
                    if (alertBox.parentNode) alertBox.parentNode.removeChild(alertBox);
                }, 350);
            }
        }, 4500);
    });

    // =========================================================================
    // 6. SUBTLE BACK-TO-TOP BUTTON
    // =========================================================================
    var backToTopBtn = document.createElement('button');
    backToTopBtn.type = 'button';
    backToTopBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';
    backToTopBtn.className = 'dj-back-to-top';
    backToTopBtn.setAttribute('title', 'Lên đầu trang');
    backToTopBtn.setAttribute('aria-label', 'Lên đầu trang');
    document.body.appendChild(backToTopBtn);

    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 360) {
            backToTopBtn.classList.add('is-visible');
        } else {
            backToTopBtn.classList.remove('is-visible');
        }
    }, { passive: true });

    backToTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // =========================================================================
    // 7. CONFIRMATION MODALS & ACTION GUARDS
    // =========================================================================
    var logoutLinks = document.querySelectorAll('a[href*="Logout"]');
    logoutLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            var targetUrl = this.href;
            showConfirmModal({
                title: "Đăng xuất tài khoản",
                message: "Bạn có chắc chắn muốn đăng xuất khỏi hệ thống D-JOBS không?",
                confirmText: "Đăng xuất",
                type: "default",
                onConfirm: function () {
                    window.location.href = targetUrl;
                }
            });
        });
    });

    var closeJobBtns = document.querySelectorAll('.btn-close-job');
    closeJobBtns.forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            var form = this.closest('form');
            showConfirmModal({
                title: "Đóng tin tuyển dụng",
                message: "Bạn có chắc chắn muốn tạm đóng tin tuyển dụng này không? (Bạn vẫn có thể mở lại bất cứ lúc nào).",
                confirmText: "Đóng tin",
                type: "danger",
                onConfirm: function () {
                    if (form) form.submit();
                }
            });
        });
    });

    var deleteJobBtns = document.querySelectorAll('.btn-delete-job');
    deleteJobBtns.forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            var form = this.closest('form');
            var title = this.getAttribute('data-title');
            showConfirmModal({
                title: "Xóa tin tuyển dụng",
                message: title
                    ? 'Bạn có chắc chắn muốn xóa vĩnh viễn tin "' + title + '" không?\nThao tác này không thể hoàn tác.'
                    : "Bạn có chắc chắn muốn xóa vĩnh viễn tin tuyển dụng này không?\nThao tác này không thể hoàn tác.",
                confirmText: "Xóa vĩnh viễn",
                type: "danger",
                onConfirm: function () {
                    if (form) form.submit();
                }
            });
        });
    });

    var deleteCompanyBtns = document.querySelectorAll('.btn-delete-company');
    deleteCompanyBtns.forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            var form = this.closest('form');
            var name = this.getAttribute('data-name');
            showConfirmModal({
                title: "Xóa hồ sơ công ty",
                message: name
                    ? 'Bạn có chắc chắn muốn xóa vĩnh viễn công ty "' + name + '" không?\nThao tác này không thể hoàn tác.'
                    : "Bạn có chắc chắn muốn xóa vĩnh viễn hồ sơ công ty này không?\nThao tác này không thể hoàn tác.",
                confirmText: "Xóa công ty",
                type: "danger",
                onConfirm: function () {
                    if (form) form.submit();
                }
            });
        });
    });

    var statusForms = document.querySelectorAll('form[action*="UpdateStatus"]');
    statusForms.forEach(function (form) {
        form.addEventListener('submit', function (e) {
            if (form.dataset.confirmed === "true") return;
            var statusInput = form.querySelector('input[name="newStatus"]');
            if (statusInput && statusInput.value === 'Rejected') {
                e.preventDefault();
                showConfirmModal({
                    title: "Từ chối hồ sơ ứng viên",
                    message: "Bạn có chắc chắn muốn TỪ CHỐI hồ sơ ứng viên này không?",
                    confirmText: "Từ chối hồ sơ",
                    type: "danger",
                    onConfirm: function () {
                        form.dataset.confirmed = "true";
                        form.submit();
                    }
                });
            }
        });
    });

    var toggleUserForms = document.querySelectorAll('form[action*="ToggleUserStatus"]');
    toggleUserForms.forEach(function (form) {
        form.addEventListener('submit', function (e) {
            if (form.dataset.confirmed === "true") return;
            e.preventDefault();
            var btn = form.querySelector('button[type="submit"]');
            var actionText = btn ? btn.innerText.trim() : 'Thay đổi';
            var isLock = actionText.toLowerCase().indexOf('khóa') !== -1 && actionText.toLowerCase().indexOf('mở') === -1;

            showConfirmModal({
                title: actionText + " tài khoản",
                message: "Bạn có chắc chắn muốn " + actionText.toLowerCase() + " tài khoản người dùng này không?",
                confirmText: actionText,
                type: isLock ? "danger" : "default",
                onConfirm: function () {
                    form.dataset.confirmed = "true";
                    form.submit();
                }
            });
        });
    });

    var letterBtns = document.querySelectorAll('button[data-letter]');
    letterBtns.forEach(function (btn) {
        btn.removeAttribute('onclick');
        btn.addEventListener('click', function () {
            var letter = this.getAttribute('data-letter');
            showInfoModal("Thư giới thiệu ứng viên", letter, false);
        });
    });

    // Block "Ứng tuyển" if logged in as Employer/Recruiter or Admin (reads body data-user-role first)
    var bodyRole = (document.body.getAttribute('data-user-role') || '').trim();
    var fallbackAuthSpan = document.querySelector('.auth-buttons span');
    var fallbackAuthText = fallbackAuthSpan ? fallbackAuthSpan.innerText : '';
    var isEmployerUser = bodyRole === 'Recruiter' || bodyRole === 'Employer' ||
                         fallbackAuthText.indexOf('(Employer)') !== -1 || fallbackAuthText.indexOf('(Recruiter)') !== -1;
    var isAdminUser = bodyRole === 'Admin' || fallbackAuthText.indexOf('(Admin)') !== -1;

    if (isEmployerUser || isAdminUser) {
        var applyBtns = document.querySelectorAll('.btn-apply, a[href*="Applications/Apply"]');
        applyBtns.forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                if (isEmployerUser) {
                    showInfoModal(
                        "Chức năng dành cho Ứng viên",
                        "Tài khoản Nhà tuyển dụng (Employer) không thể nộp hồ sơ ứng tuyển.\nVui lòng đăng nhập bằng tài khoản Ứng viên (Candidate) để ứng tuyển công việc này!",
                        true
                    );
                } else {
                    showInfoModal(
                        "Chức năng dành cho Ứng viên",
                        "Tài khoản Quản trị viên (Admin) không thể nộp hồ sơ ứng tuyển.\nVui lòng sử dụng tài khoản Ứng viên (Candidate)!",
                        true
                    );
                }
            });
        });
    }

    // =========================================================================
    // 8. BOOTSTRAP TOOLTIPS
    // =========================================================================
    if (typeof bootstrap !== 'undefined') {
        var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function (tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }

    // =========================================================================
    // 9. FILE UPLOAD VALIDATION (CV PDF <= 5MB & Company Logo JPG/PNG)
    // =========================================================================
    var cvInput = document.querySelector('input[type="file"][name="cvFile"]');
    if (cvInput) {
        cvInput.addEventListener('change', function () {
            var file = this.files[0];
            if (!file) return;

            var fileName = file.name.toLowerCase();
            var maxSize = 5 * 1024 * 1024;

            if (!fileName.endsWith('.pdf')) {
                showInfoModal("Định dạng không hợp lệ", "Hệ thống chỉ chấp nhận file CV định dạng PDF (.pdf)!", true);
                this.value = '';
                this.classList.add('is-invalid');
                return;
            }
            if (file.size > maxSize) {
                showInfoModal("File quá lớn", "Dung lượng file CV không được vượt quá 5MB!", true);
                this.value = '';
                this.classList.add('is-invalid');
                return;
            }
            this.classList.remove('is-invalid');
        });
    }

    var logoInput = document.querySelector('input[type="file"][name="logoFile"]');
    if (logoInput) {
        logoInput.addEventListener('change', function () {
            var file = this.files[0];
            if (!file) return;

            var validExts = ['.jpg', '.jpeg', '.png'];
            var fileName = file.name.toLowerCase();
            var isValid = validExts.some(function (ext) { return fileName.endsWith(ext); });

            if (!isValid) {
                showInfoModal("Định dạng ảnh không hợp lệ", "Vui lòng chọn file ảnh Logo định dạng .jpg, .jpeg hoặc .png!", true);
                this.value = '';
                this.classList.add('is-invalid');
                return;
            }

            this.classList.remove('is-invalid');
            var previewImg = document.getElementById('logo-preview-img');
            if (!previewImg) {
                previewImg = document.createElement('img');
                previewImg.id = 'logo-preview-img';
                previewImg.style.cssText = 'max-height: 88px; margin-top: 10px; border-radius: 8px; border: 1px solid #E2E8F0; padding: 4px; display: block;';
                logoInput.parentNode.appendChild(previewImg);
            }
            previewImg.src = URL.createObjectURL(file);
        });
    }

    // =========================================================================
    // 10. CLIENT-SIDE REQUIRED FIELD GUARD
    // =========================================================================
    var forms = document.querySelectorAll('form');
    forms.forEach(function (form) {
        var requiredInputs = form.querySelectorAll('[required]');
        requiredInputs.forEach(function (input) {
            input.addEventListener('input', function () {
                if (this.value.trim()) {
                    this.classList.remove('is-invalid');
                }
            });
        });

        form.addEventListener('submit', function (e) {
            var isValid = true;

            requiredInputs.forEach(function (input) {
                var isEmpty = input.type === 'file'
                    ? (!input.files || input.files.length === 0)
                    : !input.value.trim();

                if (isEmpty) {
                    isValid = false;
                    input.classList.add('is-invalid');
                } else {
                    input.classList.remove('is-invalid');
                }
            });

            if (!isValid) {
                e.preventDefault();
                var firstInvalid = form.querySelector('.is-invalid');
                if (firstInvalid) {
                    firstInvalid.focus();
                    firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        });
    });
});
