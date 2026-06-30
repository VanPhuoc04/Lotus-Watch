document.addEventListener("DOMContentLoaded", function() {
    const modal = document.getElementById('couponModal');
    const closeBtn = document.querySelector('.close-modal');
    const cancelBtn = document.querySelector('.btn-cancel');
    const saveBtn = document.querySelector('.btn-save');
    let currentCoupon = null;

    // Mở modal khi click vào coupon-card
    document.body.addEventListener('click', function(e) {
        const couponCard = e.target.closest('.coupon-card');
        
        // Nếu click vào delete icon thì không mở modal
        if (e.target.classList.contains('delete-icon')) {
            if(confirm("Bạn có chắc muốn xóa mã giảm giá này?")) {
                e.target.closest('.coupon-card').remove();
            }
            return;
        }

        // Nếu click vào coupon card và không phải delete icon thì mở modal
        if (couponCard) {
            currentCoupon = couponCard;
            openCouponModal(couponCard);
        }

        // Nút Tạo mã mới
        if (e.target.closest('.btn-add-coupon')) {
            alert("Mở form tạo mã giảm giá mới...");
        }
    });

    function openCouponModal(card) {
        const code = card.querySelector('.coupon-code').textContent;
        const desc = card.querySelector('.coupon-desc').textContent;
        const value = card.querySelector('.coupon-value').textContent;
        const min = card.querySelector('.coupon-min').textContent.replace('Tối thiểu ', '');
        const used = card.querySelector('.coupon-footer').children[0].textContent;
        const expiry = card.querySelector('.coupon-footer').children[1].textContent.replace('HSD: ', '');

        document.getElementById('couponCode').value = code;
        document.getElementById('couponDesc').value = desc;
        document.getElementById('couponValue').value = value;
        document.getElementById('couponMin').value = min;
        document.getElementById('couponUsed').value = used;
        document.getElementById('couponExpiry').value = formatDateForInput(expiry);

        modal.classList.add('active');
    }

    function formatDateForInput(dateStr) {
        // Chuyển "31/08/2026" thành "2026-08-31"
        const parts = dateStr.trim().split('/');
        if (parts.length === 3) {
            return `${parts[2]}-${parts[1]}-${parts[0]}`;
        }
        return '';
    }

    function closeModal() {
        modal.classList.remove('active');
        currentCoupon = null;
    }

    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    saveBtn.addEventListener('click', function() {
        if (currentCoupon) {
            const newDesc = document.getElementById('couponDesc').value;
            const newValue = document.getElementById('couponValue').value;
            const newMin = document.getElementById('couponMin').value;

            currentCoupon.querySelector('.coupon-desc').textContent = newDesc;
            currentCoupon.querySelector('.coupon-value').textContent = newValue;
            currentCoupon.querySelector('.coupon-min').textContent = 'Tối thiểu ' + newMin;

            alert("Cập nhật mã giảm giá thành công!");
            closeModal();
        }
    });
});