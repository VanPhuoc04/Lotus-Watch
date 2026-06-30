document.addEventListener("DOMContentLoaded", function() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const orderRows = document.querySelectorAll('.order-row');
    let currentFilter = 'all';

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            currentFilter = filter;

            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Filter rows
            orderRows.forEach(row => {
                const status = row.getAttribute('data-status');
                if (filter === 'all' || status === filter) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    });

    // Action buttons
    document.addEventListener('click', function(e) {
        // Confirm button
        if (e.target.classList.contains('btn-confirm')) {
            const row = e.target.closest('.order-row');
            if (confirm('Bạn muốn xác nhận đơn này?')) {
                row.setAttribute('data-status', 'confirmed');
                const badge = row.querySelector('.badge');
                badge.textContent = 'Đã xác nhận';
                badge.className = 'badge badge-success';
                
                const actions = row.querySelector('td:last-child');
                actions.innerHTML = `
                    <button class="btn-action btn-complete">Hoàn thành</button>
                    <button class="btn-action btn-view">Gọi</button>
                `;
                alert('Đơn đã được xác nhận!');
            }
        }

        // Complete button
        if (e.target.classList.contains('btn-complete')) {
            const row = e.target.closest('.order-row');
            if (confirm('Bạn muốn đánh dấu đơn này là hoàn thành?')) {
                row.setAttribute('data-status', 'completed');
                const badge = row.querySelector('.badge');
                badge.textContent = 'Hoàn thành';
                badge.className = 'badge badge-success';
                
                const actions = row.querySelector('td:last-child');
                actions.innerHTML = `<button class="btn-action btn-view">Xem</button>`;
                alert('Đơn đã hoàn thành!');
            }
        }

        // Reject button
        if (e.target.classList.contains('btn-reject')) {
            const row = e.target.closest('.order-row');
            if (confirm('Bạn muốn từ chối đơn này?')) {
                row.setAttribute('data-status', 'cancelled');
                const badge = row.querySelector('.badge');
                badge.textContent = 'Đã hủy';
                badge.className = 'badge badge-danger';
                
                const actions = row.querySelector('td:last-child');
                actions.innerHTML = `<button class="btn-action btn-view">Xem</button>`;
                alert('Đơn đã bị hủy!');
            }
        }

        // View button
        if (e.target.classList.contains('btn-view')) {
            alert('Xem chi tiết đơn...');
        }
    });
});
