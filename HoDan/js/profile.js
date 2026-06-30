document.addEventListener("DOMContentLoaded", function() {
    
    // Bắt sự kiện trên body cho SPA
    document.body.addEventListener('click', function(e) {
        
        // Nhấn nút "Chỉnh sửa thông tin"
        if (e.target.closest('#btn-edit')) {
            const formInputs = document.querySelectorAll('.form-input');
            const formActions = document.getElementById('form-actions');
            
            // Mở khóa các ô input (bỏ thuộc tính readonly)
            formInputs.forEach(input => {
                input.removeAttribute('readonly');
                input.style.backgroundColor = "#fff";
                input.style.border = "1px solid #ddd";
            });
            
            // Hiện nút Lưu và Hủy
            if(formActions) formActions.style.display = "flex";
            
            // Focus vào ô đầu tiên
            if(formInputs.length > 0) formInputs[0].focus();
        }

        // Nhấn nút "Hủy"
        if (e.target.closest('#btn-cancel')) {
            const formInputs = document.querySelectorAll('.form-input');
            const formActions = document.getElementById('form-actions');
            
            // Khóa lại các ô input
            formInputs.forEach(input => {
                input.setAttribute('readonly', true);
                input.style.backgroundColor = "#f9f9fa";
                input.style.border = "1px solid transparent";
            });
            
            // Ẩn nút Lưu và Hủy
            if(formActions) formActions.style.display = "none";
        }

        // Nhấn nút "Lưu thay đổi"
        if (e.target.closest('#btn-save')) {
            alert("✅ Đã lưu thay đổi thông tin doanh nghiệp thành công!");
            // Gọi lại nút hủy để khóa form lại
            document.getElementById('btn-cancel').click();
        }
    });
});