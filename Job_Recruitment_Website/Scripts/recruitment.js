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
        '        <h5 id="djobsModalTitle" class="dj-modal-title mb-2">Xác nhận thao tác</h5>' +
        '        <p id="djobsModalMessage" class="dj-modal-message mb-4"></p>' +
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
    // 2. SIDEBAR FILTER ACCORDION & ANIMATED PAGINATION (5 items / page)
    // =========================================================================
    var prefersReducedMotionGlobal = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var accordionBtns = document.querySelectorAll('.dj-filter-toggle');
    accordionBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var group = btn.closest('.dj-filter-group');
            if (!group) return;
            var isOpen = group.getAttribute('data-filter-accordion') !== 'closed';
            var nextState = isOpen ? 'closed' : 'open';
            group.setAttribute('data-filter-accordion', nextState);
            btn.setAttribute('aria-expanded', nextState === 'open' ? 'true' : 'false');
        });
    });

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

        var dotsHtml = '';
        for (var p = 1; p <= totalPages; p++) {
            dotsHtml += '<button type="button" class="dj-pager-dot" data-page="' + p + '" aria-label="Trang ' + p + '"></button>';
        }

        var navBar = document.createElement('div');
        navBar.className = 'dj-pager-bar';
        navBar.innerHTML = '' +
            '<div class="dj-pager-meta">' +
            '  <div class="dj-pager-dots" role="tablist" aria-label="Chọn trang">' + dotsHtml + '</div>' +
            '  <span class="dj-pager-indicator">1/' + totalPages + '</span>' +
            '</div>' +
            '<div class="dj-pager-actions">' +
            '  <button type="button" class="dj-pager-btn aside-prev-btn" aria-label="Trang trước">' +
            '    <i class="bi bi-chevron-left"></i>' +
            '  </button>' +
            '  <button type="button" class="dj-pager-btn aside-next-btn" aria-label="Trang sau">' +
            '    <i class="bi bi-chevron-right"></i>' +
            '  </button>' +
            '</div>';

        var mountTarget = group.querySelector('.dj-filter-body-inner') || group;
        mountTarget.appendChild(navBar);

        var indicator = navBar.querySelector('.dj-pager-indicator');
        var dotBtns = Array.from(navBar.querySelectorAll('.dj-pager-dot'));
        var prevBtn = navBar.querySelector('.aside-prev-btn');
        var nextBtn = navBar.querySelector('.aside-next-btn');

        function renderPage(direction) {
            var start = (currentPage - 1) * pageSize;
            var end = start + pageSize;
            var visibleIdx = 0;

            items.forEach(function (item, idx) {
                item.classList.remove('dj-page-enter-next', 'dj-page-enter-prev');
                item.style.removeProperty('--dj-item-delay');

                if (idx >= start && idx < end) {
                    item.style.display = 'flex';
                    if (direction && !prefersReducedMotionGlobal) {
                        var animClass = direction === 'prev' ? 'dj-page-enter-prev' : 'dj-page-enter-next';
                        item.style.setProperty('--dj-item-delay', (visibleIdx * 28) + 'ms');
                        void item.offsetWidth;
                        item.classList.add(animClass);
                        (function (el, cls) {
                            setTimeout(function () {
                                el.classList.remove(cls);
                                el.style.removeProperty('--dj-item-delay');
                            }, 380);
                        })(item, animClass);
                    }
                    visibleIdx++;
                } else {
                    item.style.display = 'none';
                }
            });

            indicator.innerText = currentPage + '/' + totalPages;
            dotBtns.forEach(function (dot) {
                var dotPage = parseInt(dot.getAttribute('data-page'), 10);
                var isActive = dotPage === currentPage;
                dot.classList.toggle('is-active', isActive);
                dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });
            prevBtn.disabled = currentPage <= 1;
            nextBtn.disabled = currentPage >= totalPages;
        }

        dotBtns.forEach(function (dot) {
            dot.addEventListener('click', function () {
                var targetPage = parseInt(dot.getAttribute('data-page'), 10);
                if (targetPage === currentPage) return;
                var dir = targetPage > currentPage ? 'next' : 'prev';
                currentPage = targetPage;
                renderPage(dir);
            });
        });

        prevBtn.addEventListener('click', function () {
            if (currentPage > 1) {
                currentPage--;
                renderPage('prev');
            }
        });

        nextBtn.addEventListener('click', function () {
            if (currentPage < totalPages) {
                currentPage++;
                renderPage('next');
            }
        });

        renderPage(null);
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
                previewImg.style.cssText = 'max-height: 88px; margin-top: 10px; border-radius: 8px; border: 1px solid #D8DCE0; padding: 4px; display: block;';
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

    // =========================================================================
    // 11. PROGRESSIVE MOTION & POLISH (Respects prefers-reduced-motion)
    // =========================================================================
    var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 11a. Sticky header scroll elevation
    var siteHeader = document.querySelector('.dj-header');
    if (siteHeader) {
        var syncHeaderScroll = function () {
            siteHeader.classList.toggle('is-scrolled', window.pageYOffset > 8);
        };
        syncHeaderScroll();
        window.addEventListener('scroll', syncHeaderScroll, { passive: true });
    }

    // 11b. Scroll-triggered staggered reveal for cards, tables & KPIs
    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        var revealTargets = Array.from(document.querySelectorAll(
            '.dj-job-card, .dj-company-card, .dj-category-card, .dj-kpi-card, .dj-table-card, .dj-detail-grid > .dj-card, .dj-detail-grid > aside.dj-card'
        ));

        if (revealTargets.length > 0) {
            var revealEl = function (el) {
                if (el.classList.contains('is-revealed')) return;
                el.classList.add('is-revealed');
                // Remove reveal helper after transition finishes so hover stays instant (0ms delay)
                setTimeout(function () {
                    el.classList.remove('dj-reveal-ready', 'is-revealed');
                    el.style.removeProperty('--dj-stagger');
                }, 700);
            };

            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        revealEl(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.05, rootMargin: '0px 0px -24px 0px' });

            revealTargets.forEach(function (el, idx) {
                el.style.setProperty('--dj-stagger', (Math.min(idx % 6, 5) * 40) + 'ms');
                el.classList.add('dj-reveal-ready');
                observer.observe(el);
            });

            // Safety fallback: ensure nothing stays hidden if already in/above viewport
            setTimeout(function () {
                var vh = window.innerHeight || document.documentElement.clientHeight;
                revealTargets.forEach(function (el) {
                    if (!el.classList.contains('dj-reveal-ready')) return;
                    var rect = el.getBoundingClientRect();
                    if (rect.top < vh + 80) {
                        revealEl(el);
                        observer.unobserve(el);
                    }
                });
            }, 900);
        }
    }

    // 11c. KPI number count-up (ease-out cubic over 520ms)
    if (!prefersReducedMotion) {
        var kpiEls = document.querySelectorAll('.dj-kpi-value');
        kpiEls.forEach(function (el) {
            var raw = (el.textContent || '').trim();
            if (!/^\d+$/.test(raw)) return;
            var target = parseInt(raw, 10);
            if (!target || target <= 0 || target > 1000000) return;

            var duration = 520;
            var start = null;
            el.textContent = '0';

            var tick = function (now) {
                if (start === null) start = now;
                var progress = Math.min((now - start) / duration, 1);
                var eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.round(eased * target).toString();
                if (progress < 1) {
                    requestAnimationFrame(tick);
                } else {
                    el.textContent = raw;
                }
            };
            requestAnimationFrame(tick);
        });
    }

    // 11d. Shake feedback on first invalid field when submitting a form
    if (!prefersReducedMotion) {
        document.addEventListener('submit', function (e) {
            var form = e.target;
            if (!form || !form.querySelector) return;
            setTimeout(function () {
                var invalidEl = form.querySelector('.dj-input.is-invalid, .dj-dropzone.is-invalid, .is-invalid');
                if (!invalidEl) return;
                invalidEl.classList.remove('dj-shake');
                void invalidEl.offsetWidth;
                invalidEl.classList.add('dj-shake');
                setTimeout(function () {
                    invalidEl.classList.remove('dj-shake');
                }, 420);
            }, 10);
        });
    }
});
