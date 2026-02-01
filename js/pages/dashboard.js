(function () {
  var subscriptionsChart = null;
  var paymentsBarChart = null;

  function getTheme() {
    var root = getComputedStyle(document.body);
    return {
      success: root.getPropertyValue('--y-color-success').trim(),
      primary: root.getPropertyValue('--y-color-primary').trim(),
      muted: root.getPropertyValue('--y-color-muted').trim(),
      danger: root.getPropertyValue('--y-color-danger').trim(),
      text: root.getPropertyValue('--y-color-txt').trim(),
      bg: root.getPropertyValue('--y-color-bg').trim(),
      white: root.getPropertyValue('--y-color-white').trim(),
      cardBg: root.getPropertyValue('--y-color-card-bg').trim(),
      border: root.getPropertyValue('--y-color-border-white').trim(),
      fontFamily: "'Cairo', sans-serif"
    };
  }

  function applyThemeToSubscriptionsChart() {
    if (!subscriptionsChart) return;
    var theme = getTheme();
    var borderColor = theme.cardBg || theme.white || theme.bg;
    var ds = subscriptionsChart.data.datasets[0];
    ds.backgroundColor = [theme.success, theme.muted, theme.danger];
    ds.borderColor = borderColor;
    if (subscriptionsChart.options.plugins.legend && subscriptionsChart.options.plugins.legend.labels) {
      subscriptionsChart.options.plugins.legend.labels.color = theme.text;
    }
    if (subscriptionsChart.options.plugins.tooltip) {
      subscriptionsChart.options.plugins.tooltip.backgroundColor = theme.muted || theme.border;
    }
    subscriptionsChart.update();
  }

  function applyThemeToPaymentsChart() {
    if (!paymentsBarChart) return;
    var theme = getTheme();
    var ds = paymentsBarChart.data.datasets[0];
    ds.backgroundColor = theme.primary || theme.success;
    ds.borderColor = theme.primary || theme.success;
    if (paymentsBarChart.options.scales && paymentsBarChart.options.scales.x) {
      paymentsBarChart.options.scales.x.ticks.color = theme.text;
      if (paymentsBarChart.options.scales.x.grid) paymentsBarChart.options.scales.x.grid.color = theme.border;
    }
    if (paymentsBarChart.options.scales && paymentsBarChart.options.scales.y) {
      paymentsBarChart.options.scales.y.ticks.color = theme.text;
      if (paymentsBarChart.options.scales.y.grid) paymentsBarChart.options.scales.y.grid.color = theme.border;
    }
    if (paymentsBarChart.options.plugins.legend && paymentsBarChart.options.plugins.legend.labels) {
      paymentsBarChart.options.plugins.legend.labels.color = theme.text;
    }
    if (paymentsBarChart.options.plugins.tooltip) {
      paymentsBarChart.options.plugins.tooltip.backgroundColor = theme.muted || theme.border;
    }
    paymentsBarChart.update();
  }

  function initSubscriptionsPieChart() {
    var canvas = document.getElementById('subscriptions-pie-chart');
    if (!canvas || typeof Chart === 'undefined') return;

    var theme = getTheme();
    var borderColor = theme.cardBg || theme.white || theme.bg;

    subscriptionsChart = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: ['نشط', 'غير نشط', 'منتهى'],
        datasets: [{
          data: [892, 200, 156],
          backgroundColor: [theme.success, theme.muted, theme.danger],
          borderWidth: 2,
          hoverOffset: 6,
          borderColor: borderColor
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 1.4,
        cutout: '60%',
        layout: {
          padding: { top: 8, bottom: 8 }
        },
        plugins: {
          legend: {
            display: true,
            position: 'bottom',
            rtl: true,
            labels: {
              usePointStyle: true,
              pointStyle: 'circle',
              padding: 12,
              font: { family: theme.fontFamily, size: 13 },
              color: theme.text,
              generateLabels: function (chart) {
                var data = chart.data;
                var t = getTheme(); 
                if (!data.labels.length || !data.datasets.length) return [];
                return data.labels.map(function (label, i) {
                  var value = data.datasets[0].data[i];
                  return {
                    text: label + ' — ' + value.toLocaleString('ar-SA'),
                    fillStyle: data.datasets[0].backgroundColor[i],
                    fontColor: t.text,
                    strokeStyle: t.cardBg || t.bg,
                    hidden: false,
                    index: i
                  };
                });
              }
            }
          },
          tooltip: {
            enabled: true,
            rtl: true,
            backgroundColor: theme.muted || theme.border,
            padding: 10,
            cornerRadius: 8,
            displayColors: true,
            callbacks: {
              label: function (context) {
                var value = context.parsed || 0;
                var total = context.dataset.data.reduce(function (a, b) { return a + b; }, 0);
                var pct = total ? ((value / total) * 100).toFixed(1) : 0;
                return context.label + ': ' + value.toLocaleString('ar-SA') + ' (' + pct + '%)';
              }
            }
          }
        }
      }
    });

    var body = document.body;
    var observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (m) {
        if (m.attributeName === 'class') {
            setTimeout(function () {
              applyThemeToSubscriptionsChart();
              applyThemeToPaymentsChart();
            }, 50);
        }
      });
    });
    observer.observe(body, { attributes: true, attributeFilter: ['class'] });
  }

  function initPaymentsBarChart() {
    var canvas = document.getElementById('payments-bar-chart');
    if (!canvas || typeof Chart === 'undefined') return;

    var theme = getTheme();
    var barColor = theme.primary || theme.success;

    paymentsBarChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: ['مدفوع', 'مدفوع غير', 'متاخر'],
        datasets: [{
          label: '2025',
          data: [75, 10, 15],
          backgroundColor: barColor,
          borderColor: barColor,
          borderWidth: 0,
          barPercentage: 0.6,
          categoryPercentage: 0.8
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 1.2,
        layout: { padding: { top: 8, right: 8, bottom: 8, left: 8 } },
        scales: {
          x: {
            min: 0,
            max: 100,
            position: 'top',
            grid: { color: theme.border },
            ticks: {
              color: theme.text,
              font: { family: theme.fontFamily, size: 11 },
              stepSize: 20
            },
            border: { display: false }
          },
          y: {
            grid: { display: false },
            ticks: {
              color: theme.text,
              font: { family: theme.fontFamily, size: 13 }
            },
            border: { display: false }
          }
        },
        plugins: {
          legend: {
            display: true,
            position: 'bottom',
            rtl: true,
            labels: {
              usePointStyle: true,
              pointStyle: 'rect',
              padding: 12,
              font: { family: theme.fontFamily, size: 12 },
              color: theme.text
            }
          },
          tooltip: {
            enabled: true,
            rtl: true,
            backgroundColor: theme.muted || theme.border,
            padding: 10,
            cornerRadius: 8,
            displayColors: true,
            callbacks: {
              label: function (context) {
                return context.label + ': ' + context.parsed.x;
              }
            }
          },
          datalabels: false
        }
      },
      plugins: [{
        id: 'barValueLabel',
        afterDatasetsDraw: function (chart) {
          var ctx = chart.ctx;
          var theme = getTheme();
          chart.data.datasets.forEach(function (dataset, i) {
            var meta = chart.getDatasetMeta(i);
            meta.data.forEach(function (bar, j) {
              var value = dataset.data[j];
              ctx.save();
              ctx.fillStyle = theme.text;
              ctx.font = '600 12px ' + theme.fontFamily;
              ctx.textAlign = bar.x > 50 ? 'end' : 'start';
              ctx.textBaseline = 'middle';
              var x = bar.x > 50 ? bar.x - 8 : bar.x + 8;
              ctx.fillText(String(value), x, bar.y);
              ctx.restore();
            });
          });
        }
      }]
    });
  }

  function init() {
    initSubscriptionsPieChart();
    initPaymentsBarChart();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();