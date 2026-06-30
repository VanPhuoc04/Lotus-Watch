// users.js
(function () {
    function getVisibleCount(rows) {
        return Array.from(rows).filter(row => row.style.display !== 'none').length;
    }

    function openUserModal(tableCard, row) {
        const modal = document.querySelector('#user-modal');
        if (!modal || !row) {
            return;
        }

        const modalAvatar = modal.querySelector('#modal-avatar');
        const modalName = modal.querySelector('#modal-name');
        const modalMeta = modal.querySelector('#modal-meta');
        const modalEmail = modal.querySelector('#modal-email');
        const modalPhone = modal.querySelector('#modal-phone');
        const modalOrders = modal.querySelector('#modal-orders');
        const modalSpend = modal.querySelector('#modal-spend');
        const modalJoined = modal.querySelector('#modal-joined');

        const name = row.dataset.name || '';
        const email = row.dataset.email || '';
        const phone = row.dataset.phone || '';
        const role = row.dataset.role || '';
        const status = row.dataset.status || '';
        const orders = row.dataset.orders || '0';
        const spend = row.dataset.spend || '0₫';
        const joined = row.dataset.joined || '';
        const avatar = row.dataset.avatar || '';
        const color = row.dataset.color || '#2e7d32';

        if (modalAvatar) {
            modalAvatar.textContent = avatar;
            modalAvatar.style.backgroundColor = color;
        }

        if (modalName) modalName.textContent = name;
        if (modalMeta) modalMeta.textContent = `${role} · ${status}`;
        if (modalEmail) modalEmail.textContent = email;
        if (modalPhone) modalPhone.textContent = phone;
        if (modalOrders) modalOrders.textContent = `${orders} đơn`;
        if (modalSpend) modalSpend.textContent = spend;
        if (modalJoined) modalJoined.textContent = joined;

        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
    }

    function closeUserModal(tableCard) {
        const modal = document.querySelector('#user-modal');
        if (!modal) {
            return;
        }

        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
    }

    function applyUserFilters(tableCard) {
        if (!tableCard) {
            return;
        }

        const searchBox = tableCard.querySelector('.search-box');
        const activeTab = tableCard.querySelector('.tabs .tab.active');
        const resultsCount = tableCard.querySelector('.results-count');
        const rows = tableCard.querySelectorAll('.data-table tbody tr');

        const query = (searchBox ? searchBox.value : '').trim().toLowerCase();
        const roleFilter = activeTab ? activeTab.textContent.trim() : 'Tất cả';

        rows.forEach(row => {
            const rowText = row.textContent.toLowerCase();
            const roleBadge = row.querySelector('.role-badge');
            const roleText = roleBadge ? roleBadge.textContent.trim() : '';

            const matchesQuery = !query || rowText.includes(query);
            const matchesRole = roleFilter === 'Tất cả' || roleText === roleFilter;

            row.style.display = matchesQuery && matchesRole ? '' : 'none';
        });

        if (resultsCount) {
            resultsCount.textContent = `${getVisibleCount(rows)} kết quả`;
        }
    }

    window.initUsersFiltering = function () {
        const tableCard = document.querySelector('.table-card');
        if (!tableCard) {
            return;
        }

        const searchBox = tableCard.querySelector('.search-box');
        const tabs = tableCard.querySelectorAll('.tab');
        const addButton = tableCard.querySelector('#btn-add-user');
        const modal = tableCard.querySelector('#user-modal');

        if (searchBox && !searchBox.dataset.filterBound) {
            searchBox.dataset.filterBound = 'true';
            searchBox.addEventListener('input', function () {
                applyUserFilters(tableCard);
            });
        }

        tabs.forEach(tab => {
            if (tab.dataset.filterBound) {
                return;
            }

            tab.dataset.filterBound = 'true';
            tab.addEventListener('click', function () {
                tabs.forEach(item => item.classList.remove('active'));
                tab.classList.add('active');
                applyUserFilters(tableCard);
            });
        });

        if (addButton && !addButton.dataset.filterBound) {
            addButton.dataset.filterBound = 'true';
            addButton.addEventListener('click', function () {
                alert('Đã nhấn nút Thêm người dùng!');
            });
        }

        if (!tableCard.dataset.viewBound) {
            tableCard.dataset.viewBound = 'true';
            tableCard.addEventListener('click', function (event) {
                const viewLink = event.target.closest('.action-view');
                if (viewLink) {
                    event.preventDefault();
                    const row = viewLink.closest('tr');
                    openUserModal(tableCard, row);
                    return;
                }

                const lockLink = event.target.closest('.action-lock');
                if (lockLink) {
                    event.preventDefault();
                    const row = lockLink.closest('tr');
                    if (!row) {
                        return;
                    }

                    const statusBadge = row.querySelector('.status-badge');
                    if (statusBadge) {
                        statusBadge.classList.remove('status-active', 'status-pending');
                        statusBadge.classList.add('status-locked');
                        statusBadge.textContent = 'Bị khoá';
                    }

                    lockLink.textContent = 'Mở khoá';
                    lockLink.classList.remove('action-lock');
                    lockLink.classList.add('action-unlock');

                    row.dataset.status = 'Bị khoá';
                    return;
                }

                const unlockLink = event.target.closest('.action-unlock');
                if (unlockLink) {
                    event.preventDefault();
                    const row = unlockLink.closest('tr');
                    if (!row) {
                        return;
                    }

                    const statusBadge = row.querySelector('.status-badge');
                    if (statusBadge) {
                        statusBadge.classList.remove('status-locked', 'status-pending');
                        statusBadge.classList.add('status-active');
                        statusBadge.textContent = 'Hoạt động';
                    }

                    unlockLink.textContent = 'Khoá';
                    unlockLink.classList.remove('action-unlock');
                    unlockLink.classList.add('action-lock');

                    row.dataset.status = 'Hoạt động';
                    return;
                }

                const approveLink = event.target.closest('.action-approve');
                if (approveLink) {
                    event.preventDefault();
                    const row = approveLink.closest('tr');
                    if (!row) {
                        return;
                    }

                    const statusBadge = row.querySelector('.status-badge');
                    if (statusBadge) {
                        statusBadge.classList.remove('status-pending');
                        statusBadge.classList.add('status-active');
                        statusBadge.textContent = 'Hoạt động';
                    }

                    approveLink.textContent = 'Khoá';
                    approveLink.classList.remove('action-approve');
                    approveLink.classList.add('action-lock');

                    row.dataset.status = 'Hoạt động';
                }
            });
        }

        if (modal && !modal.dataset.closeBound) {
            modal.dataset.closeBound = 'true';
            modal.addEventListener('click', function (event) {
                if (event.target.closest('[data-modal-close]')) {
                    closeUserModal(tableCard);
                }
            });
        }

        if (!tableCard.dataset.escapeBound) {
            tableCard.dataset.escapeBound = 'true';
            document.addEventListener('keydown', function (event) {
                if (event.key === 'Escape') {
                    closeUserModal(tableCard);
                }
            });
        }

        applyUserFilters(tableCard);
    };

    document.addEventListener('DOMContentLoaded', function () {
        window.initUsersFiltering();
    });
})();