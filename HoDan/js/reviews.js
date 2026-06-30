document.addEventListener("DOMContentLoaded", function() {
    
    // Gắn sự kiện lên thẻ body để bắt sự kiện của các thành phần tải bằng AJAX
    document.body.addEventListener('click', function(e) {
        
        // Bắt sự kiện khi click vào chữ "Trả lời"
        if (e.target.classList.contains('btn-reply')) {
            e.preventDefault();
            
            // Lấy tên của người đánh giá trong cùng 1 review-item
            const reviewItem = e.target.closest('.review-item');
            const reviewerName = reviewItem.querySelector('.reviewer-name').innerText;
            
            // Hiển thị hộp thoại nhập câu trả lời
            const replyText = prompt(`Nhập nội dung phản hồi cho đánh giá của ${reviewerName}:`);
            
            if (replyText) {
                alert(`✅ Đã gửi phản hồi thành công!\nNội dung: "${replyText}"`);
                // Thay thế nút "Trả lời" bằng nội dung vừa phản hồi
                e.target.parentElement.innerHTML = `<div style="background:#f9f9f9; padding:10px 15px; border-left:3px solid #e28723; border-radius:4px; font-size:13px; color:#555;"><strong>Phản hồi của bạn:</strong> ${replyText}</div>`;
            }
        }
    });
});