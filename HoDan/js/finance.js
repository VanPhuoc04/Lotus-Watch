document.addEventListener("DOMContentLoaded", function() {
    // Bắt sự kiện click chung trên body (Event Delegation) 
    // để hoạt động trơn tru với nội dung đổ bằng AJAX
    document.body.addEventListener('click', function(e) {
        
        // Sự kiện chuyển tab trong trang Ví & Doanh thu
        if (e.target.classList.contains('filter-tab')) {
            // Lấy ra nhóm tab hiện tại
            const tabContainer = e.target.closest('.filter-tabs');
            const allTabs = tabContainer.querySelectorAll('.filter-tab');
            
            // Xoá class active của toàn bộ tab
            allTabs.forEach(tab => tab.classList.remove('active'));
            
            // Gắn class active cho tab vừa click
            e.target.classList.add('active');
        }
    });
});