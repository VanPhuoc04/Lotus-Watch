document.addEventListener("DOMContentLoaded", function() {
    
    // Gắn event delegation lên body để bắt các click trong orders.html
    document.body.addEventListener('click', function(e) {
        
        // Sự kiện đổi Tab (Tất cả, Hoàn thành, Chờ xử lý...)
        if (e.target.classList.contains('order-tab')) {
            const tabs = e.target.closest('.orders-tabs').querySelectorAll('.order-tab');
            tabs.forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
        }
        
        // Sự kiện phân trang
        if (e.target.closest('.page-btn')) {
            const btn = e.target.closest('.page-btn');
            // Bỏ qua các nút mũi tên, chỉ xử lý nút số (có chứa chữ số)
            if (!btn.innerHTML.includes('fas')) {
                const buttons = e.target.closest('.page-numbers').querySelectorAll('.page-btn');
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            }
        }
    });
    
});