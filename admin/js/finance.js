(function () {
    let financeChartInstance = null;
    let financeObserver = null;
    let financeClickBound = false;

    function renderFinanceChart() {
        const canvas = document.getElementById('financeBarChart');

        if (canvas && !financeChartInstance) {
            const ctx = canvas.getContext('2d');
            financeChartInstance = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8'],
                    datasets: [{
                        label: 'Doanh thu',
                        data: [45, 55, 50, 65, 75, 70, 85, 95],
                        backgroundColor: '#2e7d32',
                        borderRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                callback: function (value) {
                                    return value + 'k';
                                }
                            }
                        }
                    }
                }
            });
        }

        if (!canvas && financeChartInstance) {
            financeChartInstance.destroy();
            financeChartInstance = null;
        }
    }

    function bindFinanceActions() {
        if (financeClickBound) {
            return;
        }

        financeClickBound = true;
        document.body.addEventListener('click', function (e) {
            if (e.target.closest('[data-finance-close]')) {
                const modal = document.getElementById('finance-modal');
                if (modal) {
                    modal.classList.remove('is-open');
                    modal.setAttribute('aria-hidden', 'true');
                }
                return;
            }

            if (e.target.closest('.pay-now')) {
                e.preventDefault();
                const modal = document.getElementById('finance-modal');
                if (modal) {
                    modal.classList.add('is-open');
                    modal.setAttribute('aria-hidden', 'false');
                }

                const confirmButton = document.getElementById('finance-modal-submit');
                if (confirmButton && !confirmButton.dataset.bound) {
                    confirmButton.dataset.bound = 'true';
                    confirmButton.addEventListener('click', function () {
                        alert('Đã gửi yêu cầu thanh toán thành công!');
                    });
                }
            }
        });
    }

    window.initFinancePage = function () {
        renderFinanceChart();
        bindFinanceActions();

        if (!financeObserver) {
            financeObserver = new MutationObserver(function () {
                renderFinanceChart();
            });

            financeObserver.observe(document.body, { childList: true, subtree: true });
        }
    };

    document.addEventListener('DOMContentLoaded', function () {
        window.initFinancePage();
    });
})();