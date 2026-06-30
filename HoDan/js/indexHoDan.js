document.addEventListener("DOMContentLoaded", function() {
    // Tự động active menu sidebar dựa trên URL hiện tại
    const menuItems = document.querySelectorAll('.menu li a');
    const mainContent = document.getElementById('main-content');
    const currentUrl = window.location.href;
    
    // Lưu nội dung tổng quan ban đầu
    const overviewContent = mainContent.innerHTML;

        menuItems.forEach(item => {
            const link = item.getAttribute('href');
        
            if ((currentUrl.includes(link) && link !== '#') || 
                (currentUrl.endsWith('/') && link === 'indexHoDan.html') || 
                (currentUrl.includes('indexHoDan.html') && link === 'indexHoDan.html')) {
            
                item.parentElement.classList.add('active');
            } else {
                item.parentElement.classList.remove('active');
            }
        });

    // Button event listeners
    document.addEventListener('click', function(e) {
        // Nút Gọi khách
        if (e.target.classList.contains('btn-call')) {
            alert('Đang gọi khách...');
        }
        // Nút Xác nhận ngay
        if (e.target.classList.contains('btn-confirm')) {
            alert('Đã xác nhận 2 đơn!');
        }
    });

    if (mainContent) {
        const loadFragment = async (link, errorMessage, afterLoad) => {
            const response = await fetch(link, { cache: 'no-store' });
            if (!response.ok) {
                throw new Error(`Không thể tải nội dung từ ${link}`);
            }

            mainContent.innerHTML = await response.text();

            // Load và chạy script tương ứng với trang
            if (link.includes('orders.html')) {
                const script = document.createElement('script');
                script.src = '/HoDan/js/orders.js?t=' + Date.now();
                mainContent.appendChild(script);
            }
            
            if (link.includes('services.html')) {
                const script = document.createElement('script');
                script.src = '/HoDan/js/services.js?t=' + Date.now();
                mainContent.appendChild(script);
            }
            if (link.includes('finance.html')) {
                const script = document.createElement('script');
                script.src = '/HoDan/js/finance.js?t=' + Date.now();
                mainContent.appendChild(script);
            }
            if (link.includes('profile.html')) {
                const script = document.createElement('script');
                script.src = '/HoDan/js/profile.js?t=' + Date.now();
                mainContent.appendChild(script);
            }
            if (link.includes('reviews.html')) {
                const script = document.createElement('script');
                script.src = '/HoDan/js/reviews.js?t=' + Date.now();
                mainContent.appendChild(script);
            }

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

            if (href === 'index.html') {
                // Nút Tổng Quan - hiển thị lại nội dung ban đầu
                item.addEventListener('click', (event) => {
                    event.preventDefault();
                    setActiveMenu(href);
                    mainContent.innerHTML = overviewContent;
                });
            } else if (href) {
                // Các trang khác
                item.addEventListener('click', async (event) => {
                    event.preventDefault();
                    setActiveMenu(href);

                    try {
                        await loadFragment(href, 'Không tải được nội dung.');
                    } catch (error) {
                        mainContent.innerHTML = '<div class="content"><p>Không tải được nội dung.</p></div>';
                        console.error(error);
                    }
                });
            }
        });

        // Load trang tổng quan khi load lần đầu
        const isIndexPage = currentUrl.includes('indexHoDan.html') || currentUrl.endsWith('/HoDan/') || currentUrl.endsWith('/HoDan');
        if (isIndexPage) {
            const overviewLink = document.querySelector('.menu li a[href="index.html"]');
            if (overviewLink) {
                overviewLink.parentElement.classList.add('active');
            }
        }
    }
});