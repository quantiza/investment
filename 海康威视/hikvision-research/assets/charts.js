/* 海康威视系统性研究 - 图表脚本（ECharts SVG renderer） */
(function () {
  'use strict';

  var INK = '#1a2420';
  var MUTED = '#5e6d64';
  var RULE = '#dde3de';
  var ACCENT = '#1d5f8a';   /* 海康蓝 */
  var ACCENT2 = '#c0392b';  /* 警示红 */
  var GOLD = '#c89b3c';
  var GREEN = '#3f7d5c';
  var FONT = 'WorkSans, PingFang SC, Hiragino Sans GB, Microsoft YaHei, sans-serif';

  function baseAxis() {
    return {
      axisLine: { lineStyle: { color: MUTED } },
      axisLabel: { color: MUTED, fontSize: 11, fontFamily: FONT },
      splitLine: { lineStyle: { color: RULE, type: 'dashed' } }
    };
  }

  function mkTooltip(unit) {
    return {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      textStyle: { fontSize: 12, fontFamily: FONT },
      valueFormatter: function (v) {
        return (v === null || v === undefined || v === '-') ? '-' : v + (unit || '');
      }
    };
  }

  var registry = {
    /* 图1 营收与归母净利（双轴） */
    'chart-fin': function () {
      return {
        tooltip: mkTooltip(''),
        legend: { top: 0, textStyle: { color: INK, fontSize: 12, fontFamily: FONT } },
        grid: { left: 62, right: 64, top: 46, bottom: 34 },
        xAxis: Object.assign(baseAxis(), { type: 'category', data: ['2023', '2024', '2025', '2026E'] }),
        yAxis: [
          Object.assign(baseAxis(), { type: 'value', name: '营收(亿元)', nameTextStyle: { color: MUTED, fontSize: 11 }, min: 800, max: 1100 }),
          Object.assign(baseAxis(), { type: 'value', name: '归母净利(亿元)', nameTextStyle: { color: MUTED, fontSize: 11 }, splitLine: { show: false }, min: 80, max: 200 })
        ],
        series: [
          { name: '营业收入(亿元)', type: 'bar', data: [893.41, 924.96, 925.08, 1020.00], barWidth: '34%',
            itemStyle: { color: ACCENT },
            label: { show: true, position: 'top', fontSize: 10, color: INK, fontFamily: FONT } },
          { name: '归母净利润(亿元)', type: 'line', yAxisIndex: 1, data: [141.08, 119.77, 141.95, 179.58],
            symbol: 'circle', symbolSize: 8, lineStyle: { color: ACCENT2, width: 2.5 }, itemStyle: { color: ACCENT2 },
            label: { show: true, position: 'bottom', fontSize: 10, color: ACCENT2, fontFamily: FONT } }
        ]
      };
    },

    /* 图2 2025年收入结构 */
    'chart-seg': function () {
      return {
        tooltip: mkTooltip(' 亿元'),
        legend: { show: false },
        grid: { left: 130, right: 74, top: 20, bottom: 30 },
        xAxis: Object.assign(baseAxis(), { type: 'value', name: '亿元', nameTextStyle: { color: MUTED, fontSize: 11 } }),
        yAxis: Object.assign(baseAxis(), {
          type: 'category',
          data: ['其他主业', 'SMBG 中小企业', 'PBG 公共服务', 'EBG 企事业', '创新业务', '境外主业'],
          axisLabel: { color: INK, fontSize: 11, fontFamily: FONT }
        }),
        series: [
          { name: '2025年收入', type: 'bar', data: [10.53, 88.17, 129.12, 170.63, 254.46, 272.20], barWidth: '56%',
            itemStyle: {
              color: function (p) {
                if (p.dataIndex >= 4) return ACCENT2;
                return ACCENT;
              }
            },
            label: { show: true, position: 'right', fontSize: 10, color: INK, fontFamily: FONT, formatter: '{c} 亿' } }
        ]
      };
    },

    /* 图3 2025年创新业务结构与增速 */
    'chart-innov': function () {
      return {
        tooltip: mkTooltip(''),
        legend: { top: 0, textStyle: { color: INK, fontSize: 12, fontFamily: FONT } },
        grid: { left: 60, right: 62, top: 46, bottom: 40 },
        xAxis: Object.assign(baseAxis(), {
          type: 'category',
          data: ['机器人', '智能家居', '汽车电子', '热成像', '存储', '其他创新'],
          axisLabel: { color: MUTED, fontSize: 11, fontFamily: FONT, interval: 0 }
        }),
        yAxis: [
          Object.assign(baseAxis(), { type: 'value', name: '收入(亿元)', nameTextStyle: { color: MUTED, fontSize: 11 }, max: 80 }),
          Object.assign(baseAxis(), { type: 'value', name: '同比增速(%)', nameTextStyle: { color: MUTED, fontSize: 11 }, splitLine: { show: false }, max: 40 })
        ],
        series: [
          { name: '2025年收入(亿元)', type: 'bar', data: [64.52, 56.84, 52.89, 44.43, 23.80, 11.98], barWidth: '42%',
            itemStyle: { color: ACCENT },
            label: { show: true, position: 'top', fontSize: 10, color: INK, fontFamily: FONT } },
          { name: '同比增速(%)', type: 'line', yAxisIndex: 1, data: [8.82, 9.51, 34.95, 6.01, 2.85, 27.47],
            symbol: 'diamond', symbolSize: 9, lineStyle: { color: GOLD, width: 2.5 }, itemStyle: { color: GOLD },
            label: { show: true, position: 'top', fontSize: 10, color: GOLD, fontFamily: FONT } }
        ]
      };
    },

    /* 图4 毛利率与研发费用率 */
    'chart-margin': function () {
      return {
        tooltip: mkTooltip('%'),
        legend: { top: 0, textStyle: { color: INK, fontSize: 12, fontFamily: FONT } },
        grid: { left: 58, right: 62, top: 46, bottom: 34 },
        xAxis: Object.assign(baseAxis(), { type: 'category', data: ['2023', '2024', '2025', '2026Q1-Q3'] }),
        yAxis: [
          Object.assign(baseAxis(), { type: 'value', name: '毛利率(%)', nameTextStyle: { color: MUTED, fontSize: 11 }, min: 40, max: 52 }),
          Object.assign(baseAxis(), { type: 'value', name: '研发费用率(%)', nameTextStyle: { color: MUTED, fontSize: 11 }, splitLine: { show: false }, min: 10, max: 14 })
        ],
        series: [
          { name: '销售毛利率(%)', type: 'line', data: [44.44, 43.83, 45.88, 49.05],
            symbol: 'circle', symbolSize: 9, lineStyle: { color: ACCENT, width: 3 }, itemStyle: { color: ACCENT },
            areaStyle: { color: 'rgba(29,95,138,0.10)' },
            label: { show: true, position: 'top', fontSize: 10, color: ACCENT, fontFamily: FONT } },
          { name: '研发费用率(%)', type: 'line', yAxisIndex: 1, data: [12.71, 12.83, 12.70, 12.62],
            symbol: 'rect', symbolSize: 8, lineStyle: { color: GOLD, width: 2, type: 'dashed' }, itemStyle: { color: GOLD },
            label: { show: true, position: 'bottom', fontSize: 10, color: GOLD, fontFamily: FONT } }
        ]
      };
    },

    /* 图5 中国与全球视频监控份额 */
    'chart-share': function () {
      return {
        tooltip: mkTooltip('%'),
        legend: { top: 0, textStyle: { color: INK, fontSize: 12, fontFamily: FONT } },
        grid: { left: 58, right: 30, top: 46, bottom: 34 },
        xAxis: Object.assign(baseAxis(), {
          type: 'category',
          data: ['海康威视', '大华股份', '宇视科技', 'Axis 安讯士'],
          axisLabel: { color: INK, fontSize: 11, fontFamily: FONT, interval: 0 }
        }),
        yAxis: Object.assign(baseAxis(), { type: 'value', name: '市场份额(%)', nameTextStyle: { color: MUTED, fontSize: 11 }, max: 40 }),
        series: [
          { name: '中国视频监控份额(2025)', type: 'bar', data: [32.6, 18.9, 7.2, null], barWidth: '32%',
            itemStyle: { color: ACCENT },
            label: { show: true, position: 'top', fontSize: 10, color: INK, fontFamily: FONT } },
          { name: '全球市场份额(2025)', type: 'bar', data: [16.4, 10.9, null, 2.9], barWidth: '32%',
            itemStyle: { color: ACCENT2 },
            label: { show: true, position: 'top', fontSize: 10, color: INK, fontFamily: FONT } }
        ]
      };
    },

    /* 图6 2026-2030 全球视频监控市场三情景 */
    'chart-scenario': function () {
      return {
        tooltip: mkTooltip(' 十亿美元'),
        legend: { top: 0, textStyle: { color: INK, fontSize: 12, fontFamily: FONT } },
        grid: { left: 62, right: 34, top: 46, bottom: 34 },
        xAxis: Object.assign(baseAxis(), { type: 'category', data: ['2026', '2027', '2028', '2029', '2030'] }),
        yAxis: Object.assign(baseAxis(), { type: 'value', name: '十亿美元', nameTextStyle: { color: MUTED, fontSize: 11 }, min: 60, max: 130 }),
        series: [
          { name: '乐观情景(CAGR 14%)', type: 'line', data: [71.65, 81.68, 93.12, 106.16, 121.02],
            symbol: 'circle', symbolSize: 7, lineStyle: { color: GREEN, width: 2.5 }, itemStyle: { color: GREEN },
            label: { show: true, position: 'top', fontSize: 9, color: GREEN, fontFamily: FONT } },
          { name: '中性情景(CAGR 10.1%)', type: 'line', data: [71.65, 78.91, 86.88, 95.66, 105.33],
            symbol: 'circle', symbolSize: 7, lineStyle: { color: ACCENT, width: 3 }, itemStyle: { color: ACCENT },
            label: { show: true, position: 'top', fontSize: 9, color: ACCENT, fontFamily: FONT } },
          { name: '悲观情景(CAGR 6%)', type: 'line', data: [71.65, 75.95, 80.51, 85.34, 90.46],
            symbol: 'circle', symbolSize: 7, lineStyle: { color: ACCENT2, width: 2.5, type: 'dashed' }, itemStyle: { color: ACCENT2 },
            label: { show: true, position: 'bottom', fontSize: 9, color: ACCENT2, fontFamily: FONT } }
        ]
      };
    }
  };

  function init(id, el) {
    if (typeof echarts === 'undefined') return;
    el = el || document.getElementById(id);
    if (!el) return;
    var builder = registry[id];
    if (!builder) return;
    var chart = echarts.init(el, null, { renderer: 'svg' });
    chart.setOption(builder(), true);
    window.addEventListener('resize', function () { chart.resize(); });
  }

  function boot() {
    document.querySelectorAll('[data-chart]').forEach(function (el) {
      init(el.getAttribute('data-chart'), el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.HikCharts = { init: init, boot: boot };
})();
