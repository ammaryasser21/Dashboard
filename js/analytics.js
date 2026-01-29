document.addEventListener('DOMContentLoaded', function () {




    let THEME = {};

    function updateThemeColors() {

        const rootStyles = getComputedStyle(document.body);

        THEME = {
            colors: {
                primary: rootStyles.getPropertyValue('--y-color-primary').trim(),
                danger: rootStyles.getPropertyValue('--y-color-danger').trim(),
                success: rootStyles.getPropertyValue('--y-color-success').trim(),
                text: rootStyles.getPropertyValue('--y-color-txt').trim(),
                grid: rootStyles.getPropertyValue('--y-color-border-white').trim(),
                bar: rootStyles.getPropertyValue('--y-color-primary').trim(),
                border: rootStyles.getPropertyValue('--y-color-bg').trim(),
                bg: rootStyles.getPropertyValue('--y-color-bg').trim(),
                tooltipBg: document.body.classList.contains('dark') ? '#6b7280' : '#6b7280'
            },
            fonts: {
                family: "'Cairo', sans-serif",
                size: 12
            }
        };


        Chart.defaults.font.family = THEME.fonts.family;
        Chart.defaults.color = THEME.colors.text;
        Chart.defaults.scale.grid.color = THEME.colors.grid;
        Chart.defaults.scale.grid.borderDash = [6, 6];
        Chart.defaults.scale.grid.drawBorder = false;
        Chart.defaults.plugins.tooltip.titleFont = { family: THEME.fonts.family, size: 13 };
        Chart.defaults.plugins.tooltip.bodyFont = { family: THEME.fonts.family, size: 12 };
        Chart.defaults.plugins.tooltip.backgroundColor = THEME.colors.tooltipBg;
        Chart.defaults.plugins.tooltip.padding = 12;
        Chart.defaults.plugins.tooltip.cornerRadius = 8;
        Chart.defaults.plugins.tooltip.displayColors = false;
        Chart.defaults.plugins.tooltip.rtl = true;
        Chart.defaults.plugins.legend.rtl = true;
        Chart.defaults.plugins.legend.labels.usePointStyle = true;
        Chart.defaults.plugins.legend.labels.boxWidth = 8;
    }


    updateThemeColors();




    function getScaleOptions() {
        return {
            y: {
                position: 'right',
                beginAtZero: true,
                grid: {
                    color: THEME.colors.grid,
                    borderDash: [6, 6],
                    drawBorder: false,
                    tickLength: 0
                },
                ticks: {
                    padding: 5,
                    font: { size: 10, family: 'sans-serif' },
                    color: THEME.colors.text,
                    callback: function (value) {
                        if (value >= 1000) return (value / 1000) + 'K';
                        return value;
                    }
                },
                border: { display: false }
            },
            x: {
                reverse: true,
                grid: {
                    display: false,
                    drawBorder: false
                },
                ticks: {
                    align: 'inner',
                    padding: 10,
                    font: { size: 15, family: THEME.fonts.family },
                    color: THEME.colors.text
                }
            }
        };
    }

    const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];




    const productsCtx = document.getElementById('productsOrdersChart');
    if (productsCtx) {
        new Chart(productsCtx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [
                    {
                        label: 'طلبات مكتملة',
                        data: [65, 59, 80, 81, 56, 55, 40, 70, 60, 50, 75, 85],
                        borderColor: THEME.colors.primary,
                        backgroundColor: THEME.colors.primary,
                        tension: 0.4,
                        borderWidth: 2.5,
                        pointRadius: 0,
                        pointHoverRadius: 6,
                        fill: false
                    },
                    {
                        label: 'طلبات ملغاة',
                        data: [20, 15, 30, 25, 10, 15, 10, 20, 15, 10, 25, 20],
                        borderColor: THEME.colors.danger,
                        backgroundColor: THEME.colors.danger,
                        tension: 0.4,
                        borderWidth: 2.5,
                        pointRadius: 0,
                        pointHoverRadius: 6,
                        fill: false
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                layout: {
                    padding: {
                        left: 20,
                        right: 20,
                        top: 0,
                        bottom: 0
                    }
                },
                scales: getScaleOptions(),
                interaction: { mode: 'index', intersect: false },
                plugins: {
                    legend: { display: false }
                }
            }
        });
    }




    const performanceCtx = document.getElementById('ordersPerformanceChart');
    if (performanceCtx) {
        new Chart(performanceCtx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [
                    {
                        label: 'طلبات',
                        data: [100, 120, 150, 170, 180, 170, 190, 200, 210, 220, 230, 240],
                        borderColor: THEME.colors.primary,
                        tension: 0.4,
                        borderWidth: 3,
                        pointRadius: 0,
                        fill: false
                    },
                    {
                        label: 'ملغاة',
                        data: [10, 20, 15, 30, 20, 10, 25, 15, 20, 30, 25, 10],
                        borderColor: THEME.colors.danger,
                        tension: 0.4,
                        borderWidth: 3,
                        pointRadius: 0,
                        fill: false
                    }
                ]
            },
            options: {
                responsive: false,
                maintainAspectRatio: false,
                layout: {
                    padding: {
                        left: 0,
                        right: 0,
                        top: 0,
                        bottom: 0
                    }
                },
                scales: getScaleOptions(),
                interaction: { mode: 'index', intersect: false },
                plugins: {
                    legend: { display: true, position: 'top', rtl: true, labels: { usePointStyle: true, pointStyle: 'circle', padding: 15, font: { family: THEME.fonts.family, size: 12 }, color: THEME.colors.bg } }
                }
            }
        });
    }




    const salesBarCtx = document.getElementById('monthlySalesChart');
    if (salesBarCtx) {
        const barScales = getScaleOptions();
        barScales.x.grid.display = false;

        new Chart(salesBarCtx, {
            type: 'bar',
            data: {
                labels: months,
                datasets: [{
                    label: 'المبيعات',
                    data: [400000, 600000, 350000, 550000, 300000, 700000, 450000, 600000, 500000, 750000, 850000, 650000],
                    backgroundColor: THEME.colors.bar,
                    borderRadius: 4,
                    barThickness: 20
                }]
            },
            options: {
                responsive: false,
                maintainAspectRatio: false,
                scales: barScales,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: function (context) { return context.parsed.y.toLocaleString() + ' ر.س'; }
                        }
                    }
                }
            }
        });
    }




    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [{
                    label: 'المبيعات',
                    data: [600000, 550000, 950000, 750000, 900000, 850000, 1050000, 850000, 950000, 500000, 750000, 1000000],
                    borderColor: THEME.colors.primary,
                    backgroundColor: THEME.colors.primary,
                    borderWidth: 2.5,
                    tension: 0.4,
                    pointRadius: 0,
                    fill: false
                }]
            },
            options: {
                responsive: false,
                maintainAspectRatio: false,
                layout: {
                    padding: {
                        left: 0,
                        right: 0,
                        top: 0,
                        bottom: 0
                    }
                },
                scales: getScaleOptions(),
                interaction: { mode: 'index', intersect: false },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: function (context) { return context.parsed.y.toLocaleString() + ' ر.س'; }
                        }
                    }
                }
            }
        });
    }




    document.querySelectorAll('.stat-card-simple, .stat-card').forEach(card => {
        card.addEventListener('click', function () {
            const container = this.closest('.stats-grid') || this.closest('.stats-grid-simple');
            if (container) {
                container.querySelectorAll('.active').forEach(c => c.classList.remove('active'));
                this.classList.add('active');
            }

            const newTitle = this.getAttribute('data-chart-title');
            if (newTitle) {
                const chartTitleElement = document.querySelector('.chart-title') || document.querySelector('.chart-card .card-title');
                if (chartTitleElement) {
                    chartTitleElement.textContent = newTitle;
                }
            }
        });
    });




    const selectAllTags = document.getElementById('selectAllTags');
    if (selectAllTags) {
        const table = selectAllTags.closest('table');
        const rowCheckboxes = table.querySelectorAll('tbody input[type="checkbox"].custom-checkbox');

        selectAllTags.addEventListener('change', function () {
            rowCheckboxes.forEach(checkbox => {
                checkbox.checked = this.checked;
            });
        });

        rowCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function () {
                const checkedCount = Array.from(rowCheckboxes).filter(cb => cb.checked).length;
                if (checkedCount === 0) {
                    selectAllTags.checked = false;
                    selectAllTags.indeterminate = false;
                } else if (checkedCount === rowCheckboxes.length) {
                    selectAllTags.checked = true;
                    selectAllTags.indeterminate = false;
                } else {
                    selectAllTags.checked = false;
                    selectAllTags.indeterminate = true;
                }
            });
        });
    }




    const dashboardSalesCtx = document.getElementById('dashboardSalesChart');
    if (dashboardSalesCtx) {
        new Chart(dashboardSalesCtx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [
                    {
                        label: 'الإيرادات',
                        data: [400, 600, 450, 700, 500, 800, 600, 750, 650, 850, 900, 1000],
                        borderColor: THEME.colors.success,
                        tension: 0.4,
                        borderWidth: 3,
                        pointRadius: 0,
                        fill: false
                    },
                    {
                        label: 'المصروفات',
                        data: [200, 300, 250, 350, 300, 400, 350, 400, 380, 420, 400, 500],
                        borderColor: THEME.colors.danger,
                        tension: 0.4,
                        borderWidth: 3,
                        pointRadius: 0,
                        fill: false
                    }
                ]
            },
            options: {
                responsive: false,
                maintainAspectRatio: false,
                layout: {
                    padding: {
                        left: 0,
                        right: 0,
                        top: 0,
                        bottom: 0
                    }
                },
                scales: getScaleOptions(),
                interaction: { mode: 'index', intersect: false },
                plugins: {
                    legend: { display: true, position: 'top', rtl: true, labels: { usePointStyle: true, pointStyle: 'circle', padding: 15, font: { family: THEME.fonts.family, size: 12 }, color: THEME.colors.bg } },
                    tooltip: {
                        callbacks: {
                            label: function (context) { return context.dataset.label + ': ' + context.parsed.y.toLocaleString() + ' ر.س'; }
                        }
                    }
                }
            }
        });
    }

    const borderColor = THEME.colors.bg; // or THEME.colors.cardBg / surface



    // Revenue by Category Doughnut Chart
    const revenueByCategoryCtx = document.getElementById('revenueByCategoryChart');
    if (revenueByCategoryCtx) {
        new Chart(revenueByCategoryCtx, {
            type: 'doughnut',
            data: {
                labels: ['الإلكترونيات', 'الملابس', 'الرياضة', 'الأثاث', 'الكتب'],
                datasets: [{
                    data: [100000, 50000, 20000, 20000, 10000],
                    backgroundColor: [
                        '#6366f1',
                        '#f97316',
                        '#22c55e',
                        '#ec4899',
                        '#6b7280'
                    ],
                    borderWidth: 4,
                    hoverOffset: 4,
                    borderColor: borderColor
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                layout: {
                    padding: 0
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'bottom',
                        rtl: true,
                        labels: {
                            usePointStyle: true,
                            pointStyle: 'circle',
                            pointBorderColor: THEME.colors.bg,
                            pointBorderWidth: 4,
                            padding: 15,
                            font: {
                                family: THEME.fonts.family,
                                size: 12
                            },
                            color: THEME.colors.text,
                            generateLabels: function(chart) {
                                const data = chart.data;
                                if (data.labels.length && data.datasets.length) {
                                    return data.labels.map((label, i) => {
                                        const value = data.datasets[0].data[i];
                                        const formattedValue = value >= 1000 ? (value / 1000) + ' ألف' : value;
                                        return {
                                            text: label + ' - ' + formattedValue,
                                            fillStyle: data.datasets[0].backgroundColor[i],
                                            fontColor: THEME.colors.text,
                                            strokeStyle: THEME.colors.grid,
                                            hidden: false,
                                            index: i
                                        };
                                    });
                                }
                                return [];
                            }
                        }
                    },
                    tooltip: {
                        enabled: true,
                        rtl: true,
                        backgroundColor: THEME.colors.tooltipBg,
                        padding: 12,
                        cornerRadius: 8,
                        displayColors: true,
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.parsed || 0;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return label + ': ' + value.toLocaleString() + ' ر.س (' + percentage + '%)';
                            }
                        }
                    },
                    centerText: {
                        id: 'centerText',
                        beforeDraw: function(chart) {
                            const ctx = chart.ctx;
                            const centerX = chart.chartArea.left + (chart.chartArea.right - chart.chartArea.left) / 2;
                            const centerY = chart.chartArea.top + (chart.chartArea.bottom - chart.chartArea.top) / 2;
                            
                            ctx.save();
                            ctx.font = 'bold 20px ' + THEME.fonts.family;
                            ctx.fillStyle = THEME.colors.text;
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'middle';
                            ctx.fillText('﷼ 200,000', centerX, centerY - 10);
                            
                            ctx.font = '12px ' + THEME.fonts.family;
                            ctx.fillStyle = THEME.colors.text;
                            ctx.fillText('إجمالي الإيرادات', centerX, centerY + 15);
                            ctx.restore();
                        }
                    }
                }
            }
        });
    }




    const observer = new MutationObserver(function (mutations) {
        mutations.forEach(function (mutation) {
            if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                updateThemeColors();

                Object.values(Chart.instances).forEach(chart => {
                    if (chart.options.scales.x && chart.options.scales.x.ticks) {
                        chart.options.scales.x.ticks.color = THEME.colors.text;
                    }
                    if (chart.options.scales.y && chart.options.scales.y.ticks) {
                        chart.options.scales.y.ticks.color = THEME.colors.text;
                    }

                    if (chart.options.scales.y && chart.options.scales.y.grid) {
                        chart.options.scales.y.grid.color = THEME.colors.grid;
                    }

                    if (chart.canvas.id === 'dashboardSalesChart') {
                        chart.data.datasets[0].borderColor = THEME.colors.success;
                        chart.data.datasets[1].borderColor = THEME.colors.danger;
                    }

                    // Update doughnut chart legend colors
                    if (chart.canvas.id === 'revenueByCategoryChart') {
                        if (chart.options.plugins && chart.options.plugins.legend && chart.options.plugins.legend.labels) {
                            chart.options.plugins.legend.labels.color = THEME.colors.text;
                        }
                    }

                    chart.update();
                });
            }
        });
    });

    observer.observe(document.body, {
        attributes: true
    });

});
