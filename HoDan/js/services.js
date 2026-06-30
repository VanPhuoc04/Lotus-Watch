document.addEventListener("DOMContentLoaded", function() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const serviceRows = document.querySelectorAll('.service-row');
    const searchInput = document.querySelector('.search-input');
    let currentFilter = 'all';
    let currentSearch = '';

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            currentFilter = filter;

            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            filterRows();
        });
    });

    // Search functionality
    searchInput.addEventListener('keyup', function() {
        currentSearch = this.value.toLowerCase();
        filterRows();
    });

    function filterRows() {
        serviceRows.forEach(row => {
            const category = row.getAttribute('data-category');
            const serviceName = row.querySelector('td:nth-child(3)').textContent.toLowerCase();
            
            const matchCategory = currentFilter === 'all' || category === currentFilter;
            const matchSearch = serviceName.includes(currentSearch);
            
            if (matchCategory && matchSearch) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    }

    // Action buttons
    document.addEventListener('click', function(e) {
        // View button
        if (e.target.closest('.btn-view')) {
            const serviceName = e.target.closest('tr').querySelector('td:nth-child(3)').textContent;
            alert(`Xem chi tiết dịch vụ: ${serviceName}`);
        }

        // Edit button
        if (e.target.closest('.btn-edit')) {
            const serviceName = e.target.closest('tr').querySelector('td:nth-child(3)').textContent;
            alert(`Sửa dịch vụ: ${serviceName}`);
        }

        // Delete button
        if (e.target.closest('.btn-delete')) {
            const serviceName = e.target.closest('tr').querySelector('td:nth-child(3)').textContent;
            if (confirm(`Bạn muốn xóa dịch vụ "${serviceName}"?`)) {
                e.target.closest('tr').remove();
                alert('Dịch vụ đã được xóa!');
            }
        }

        // Add service button
        if (e.target.classList.contains('btn-add-service')) {
            alert('Mở form thêm dịch vụ mới...');
        }
    });
});
