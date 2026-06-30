document.addEventListener("DOMContentLoaded", function() {
    
    // Gắn sự kiện lên thẻ body để luôn bắt được các thẻ a dù có tải bằng AJAX
    document.body.addEventListener('click', function(e) {
        
        // Sự kiện khi nhấn "Duyệt"
        if (e.target.closest('.approve-btn')) {
            e.preventDefault();
            // Lấy tên Homestay cùng hàng để hiển thị thông báo
            const homestayName = e.target.closest('tr').querySelector('.homestay-name').innerText.replace(/\n/g, ' ');
            alert(`✅ Đã phê duyệt dịch vụ: ${homestayName}`);
        }

        // Sự kiện khi nhấn "Từ chối"
        if (e.target.closest('.reject-btn')) {
            e.preventDefault();
            const homestayName = e.target.closest('tr').querySelector('.homestay-name').innerText.replace(/\n/g, ' ');
            
            // Dùng hàm confirm để hỏi lại trước khi từ chối
            if(confirm(`⚠️ Bạn có chắc chắn muốn TỪ CHỐI dịch vụ: ${homestayName} không?`)) {
                alert(`❌ Đã từ chối dịch vụ: ${homestayName}`);
            }
        }
    });
    
});