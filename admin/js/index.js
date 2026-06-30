document.addEventListener("DOMContentLoaded", function() {
    // Tự động active menu sidebar dựa trên URL hiện tại
    const currentLocation = location.pathname.split('/').pop();
    const menuItems = document.querySelectorAll('.menu li a');
    const mainContent = document.getElementById('main-content');

    const currentUrl = window.location.href;

    menuItems.forEach(item => {
        const link = item.getAttribute('href');
        
        // Sửa lại if else: Kiểm tra xem URL có chứa tên file đó không
        if ((currentUrl.includes(link) && link !== '#') || 
            (currentUrl.endsWith('/') && link === 'index.html') || 
            (currentUrl.includes('index.html') && link === 'index.html')) {
            
            item.parentElement.classList.add('active');
        } else {
            item.parentElement.classList.remove('active');
        }
    });

    if (mainContent) {
        const loadFragment = async (link, errorMessage, afterLoad) => {
            const response = await fetch(link, { cache: 'no-store' });
            if (!response.ok) {
                throw new Error(`Không thể tải nội dung từ ${link}`);
            }

            mainContent.innerHTML = await response.text();

            if (typeof afterLoad === 'function') {
                afterLoad();
            }
        };

        const setActiveMenu = (currentLink) => {
            menuItems.forEach(linkItem => {
                linkItem.parentElement.classList.toggle('active', linkItem.getAttribute('href') === currentLink);
            });
        };

        menuItems.forEach(item => {
            const href = item.getAttribute('href');

            if (href === 'users.html') {
                item.addEventListener('click', async (event) => {
                    event.preventDefault();
                    setActiveMenu(href);

                    try {
                        await loadFragment(href, 'Không tải được nội dung quản lý người dùng.', () => {
                            if (typeof window.initUsersFiltering === 'function') {
                                window.initUsersFiltering();
                            }
                        });
                    } catch (error) {
                        mainContent.innerHTML = '<div class="content"><p>Không tải được nội dung quản lý người dùng.</p></div>';
                        console.error(error);
                    }
                });
            }

            if (href === 'orders.html') {
                item.addEventListener('click', async (event) => {
                    event.preventDefault();
                    setActiveMenu(href);

                    try {
                        await loadFragment(href, 'Không tải được nội dung quản lý đơn hàng.');
                    } catch (error) {
                        mainContent.innerHTML = '<div class="content"><p>Không tải được nội dung quản lý đơn hàng.</p></div>';
                        console.error(error);
                    }
                });
            }
            if (href === 'finance.html') {
                item.addEventListener('click', async (event) => {
                    event.preventDefault();
                    setActiveMenu(href);

                    try {
                        await loadFragment(href, 'Không tải được nội dung quản lý tài chính.', () => {
                            if (typeof window.initFinancePage === 'function') {
                                window.initFinancePage();
                            }

                            if (typeof window.initFinanceCharts === 'function') {
                                window.initFinanceCharts();
                            }
                        });
                    } catch (error) {
                        mainContent.innerHTML = '<div class="content"><p>Không tải được nội dung quản lý người dùng.</p></div>';
                        console.error(error);
                    }
                });
            }
            if (href === 'approval.html') {
                item.addEventListener('click', async (event) => {
                    event.preventDefault();
                    setActiveMenu(href);

                    try {
                        await loadFragment(href, 'Không tải được nội dung Kiểm Duyệt Dịch Vụ.');
                    } catch (error) {
                        mainContent.innerHTML = '<div class="content"><p>Không tải được nội dung Kiểm Duyệt Dịch Vụ.</p></div>';
                        console.error(error);
                    }
                });
            }
            if (href === 'coupons.html') {
                item.addEventListener('click', async (event) => {
                    event.preventDefault();
                    setActiveMenu(href);

                    try {
                        await loadFragment(href, 'Không tải được nội dung Quản Lý Mã Giảm Giá.');
                    } catch (error) {
                        mainContent.innerHTML = '<div class="content"><p>Không tải được nội dung Quản Lý Mã Giảm Giá.</p></div>';
                        console.error(error);
                    }
                });
            }
        });
    }

    const revenueCanvas = document.getElementById('revenueChart');
    if (revenueCanvas) {
        const ctxRev = revenueCanvas.getContext('2d');
        new Chart(ctxRev, {
            type: 'line',
            data: {
                labels: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8'],
                datasets: [{
                    label: 'Doanh thu',
                    data: [30, 45, 40, 55, 60, 58, 75, 80],
                    borderColor: '#4caf50',
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }

    const bookingCanvas = document.getElementById('bookingChart');
    if (bookingCanvas) {
        const ctxBook = bookingCanvas.getContext('2d');
        new Chart(ctxBook, {
            type: 'doughnut',
            data: {
                labels: ['Hoàn thành', 'Chờ xử lý', 'Đã huỷ'],
                datasets: [{
                    data: [847, 291, 146],
                    backgroundColor: ['#4caf50', '#ffb300', '#e53935']
                }]
            }
        });
    }
});