/* 珀莱雅全面研究 - 图表脚本（ECharts SVG renderer） */
(function () {
  'use strict';

  var INK = '#1a2420';
  var MUTED = '#5e6d64';
  var RULE = '#dde3de';
  var ACCENT = '#c0263f';   /* 珀莱雅红 */
  var ACCENT2 = '#1e6e54';  /* 成长绿 */
  var GOLD = '#c89b3c';
  var BLUE = '#4a7a8c';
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
      valueFormatter: function (v) { return (v === null || v === undefined || v === '-') ? '-' : v + (unit || ''); }
    };
  }

  var registry = {
    /* 图1 营收与归母净利（双轴） */
    'chart-fin': function () {
      return {
        tooltip: mkTooltip(' 亿元'),
        legend: { top: 0, textStyle: { color: INK, fontSize: 12, fontFamily: FONT } },
        grid: { left: 56, right: 60, top: 44, bottom: 32 },
        xAxis: Object.assign(baseAxis(), { type: 'category', data: ['2021', '2022', '2023', '2024', '2025'] }),
        yAxis: [
          Object.assign(baseAxis(), { type: 'value', name: '营收(亿元)', nameTextStyle: { color: MUTED, fontSize: 11 }, max: 120 }),
          Object.assign(baseAxis(), { type: 'value', name: '归母净利(亿元)', nameTextStyle: { color: MUTED, fontSize: 11 }, splitLine: { show: false }, max: 20 })
        ],
        series: [
          { name: '营业收入', type: 'bar', data: [46.33, 63.85, 89.05, 107.78, 105.97], barWidth: '32%', itemStyle: { color: ACCENT },
            label: { show: true, position: 'top', fontSize: 10, color: INK, fontFamily: FONT } },
          { name: '归母净利润', type: 'bar', yAxisIndex: 1, data: [5.76, 8.17, 11.94, 15.52, 14.98], barWidth: '32%', itemStyle: { color: ACCENT2 },
            label: { show: true, position: 'top', fontSize: 10, color: INK, fontFamily: FONT } }
        ]
      };
    },

    /* 图2 费用率与净利率 */
    'chart-margin': function () {
      return {
        tooltip: mkTooltip('%'),
        legend: { top: 0, textStyle: { color: INK, fontSize: 12, fontFamily: FONT } },
        grid: { left: 56, right: 60, top: 44, bottom: 32 },
        xAxis: Object.assign(baseAxis(), { type: 'category', data: ['2023', '2024', '2025'] }),
        yAxis: [
          Object.assign(baseAxis(), { type: 'value', name: '%', nameTextStyle: { color: MUTED, fontSize: 11 }, max: 60 }),
          Object.assign(baseAxis(), { type: 'value', name: '研发费用率%', nameTextStyle: { color: MUTED, fontSize: 11 }, splitLine: { show: false }, min: 0, max: 3 })
        ],
        series: [
          { name: '销售费用率', type: 'line', data: [44.61, 47.88, 49.63], symbol: 'circle', symbolSize: 7, lineStyle: { color: ACCENT, width: 2.5 }, itemStyle: { color: ACCENT },
            label: { show: true, position: 'top', fontSize: 10, color: INK, fontFamily: FONT } },
          { name: '销售净利率', type: 'line', data: [13.82, 14.71, 14.56], symbol: 'circle', symbolSize: 7, lineStyle: { color: ACCENT2, width: 2.5 }, itemStyle: { color: ACCENT2 },
            label: { show: true, position: 'bottom', fontSize: 10, color: INK, fontFamily: FONT } },
          { name: '研发费用率', type: 'line', yAxisIndex: 1, data: [1.95, 1.95, 2.05], symbol: 'diamond', symbolSize: 7, lineStyle: { color: GOLD, width: 2.5 }, itemStyle: { color: GOLD },
            label: { show: true, position: 'top', fontSize: 10, color: INK, fontFamily: FONT } }
        ]
      };
    },

    /* 图3 2025品牌矩阵营收 */
    'chart-brand': function () {
      return {
        tooltip: mkTooltip(' 亿元'),
        legend: { top: 0, textStyle: { color: INK, fontSize: 12, fontFamily: FONT } },
        grid: { left: 66, right: 30, top: 44, bottom: 32 },
        xAxis: Object.assign(baseAxis(), { type: 'category', data: ['珀莱雅', '彩棠', 'Off&Relax', '悦芙媞', '原色波塔', '惊时'], axisLabel: { color: MUTED, fontSize: 11, fontFamily: FONT, interval: 0 } }),
        yAxis: Object.assign(baseAxis(), { type: 'value', name: '亿元', nameTextStyle: { color: MUTED, fontSize: 11 } }),
        series: [
          { name: '2025年营收', type: 'bar', data: [76.89, 12.55, 7.44, 3.71, 2.56, 0.96], barWidth: '46%',
            itemStyle: { color: function (p) { return p.dataIndex === 0 ? ACCENT : BLUE; } },
            label: { show: true, position: 'top', fontSize: 10, color: INK, fontFamily: FONT } }
        ]
      };
    },

    /* 图4 2025渠道结构 */
    'chart-channel': function () {
      return {
        tooltip: mkTooltip(' 亿元'),
        legend: { top: 0, textStyle: { color: INK, fontSize: 12, fontFamily: FONT } },
        grid: { left: 66, right: 30, top: 44, bottom: 32 },
        xAxis: Object.assign(baseAxis(), { type: 'category', data: ['线上直营', '线上分销', '线下渠道'] }),
        yAxis: Object.assign(baseAxis(), { type: 'value', name: '亿元', nameTextStyle: { color: MUTED, fontSize: 11 } }),
        series: [
          { name: '2025年收入', type: 'bar', data: [81.92, 19.25, 4.68], barWidth: '42%',
            itemStyle: { color: function (p) { return p.dataIndex === 2 ? MUTED : ACCENT; } },
            label: { show: true, position: 'top', fontSize: 10, color: INK, fontFamily: FONT, formatter: '{c} 亿元' } }
        ]
      };
    },

    /* 图5 2025品牌营收增速对比 */
    'chart-growth': function () {
      return {
        tooltip: mkTooltip('%'),
        legend: { top: 0, textStyle: { color: INK, fontSize: 12, fontFamily: FONT } },
        grid: { left: 66, right: 30, top: 44, bottom: 32 },
        xAxis: Object.assign(baseAxis(), { type: 'category', data: ['珀莱雅', '彩棠', 'Off&Relax', '原色波塔', '惊时'], axisLabel: { color: MUTED, fontSize: 11, fontFamily: FONT, interval: 0 } }),
        yAxis: Object.assign(baseAxis(), { type: 'value', name: '同比增速%', nameTextStyle: { color: MUTED, fontSize: 11 }, min: -20 }),
        series: [
          { name: '2025年营收增速', type: 'bar', data: [-10.39, 5.37, 102.19, 125.38, 441.66], barWidth: '46%',
            itemStyle: { color: function (p) { return p.value < 0 ? MUTED : ACCENT2; } },
            label: { show: true, position: 'top', fontSize: 10, color: INK, fontFamily: FONT, formatter: '{c}%' } }
        ]
      };
    },

    /* 图6 中国化妆品市场三情景（本报告测算） */
    'chart-industry': function () {
      return {
        tooltip: mkTooltip(' 亿元'),
        legend: { top: 0, textStyle: { color: INK, fontSize: 12, fontFamily: FONT } },
        grid: { left: 66, right: 40, top: 44, bottom: 32 },
        xAxis: Object.assign(baseAxis(), { type: 'category', data: ['2025', '2026E', '2027E', '2028E', '2029E', '2030E'] }),
        yAxis: Object.assign(baseAxis(), { type: 'value', name: '全渠道交易额(亿元)', nameTextStyle: { color: MUTED, fontSize: 11 }, min: 10000, max: 15500 }),
        series: [
          { name: '乐观 CAGR 6%', type: 'line', data: [11042, 11705, 12407, 13152, 13941, 14777], symbol: 'circle', symbolSize: 6, lineStyle: { color: ACCENT, width: 2.5 }, itemStyle: { color: ACCENT } },
          { name: '中性 CAGR 3.5%', type: 'line', data: [11042, 11428, 11828, 12242, 12670, 13113], symbol: 'circle', symbolSize: 6, lineStyle: { color: BLUE, width: 2.5 }, itemStyle: { color: BLUE } },
          { name: '悲观 CAGR 1%', type: 'line', data: [11042, 11152, 11264, 11376, 11490, 11605], symbol: 'circle', symbolSize: 6, lineStyle: { color: ACCENT2, width: 2.5, type: 'dashed' }, itemStyle: { color: ACCENT2 } }
        ]
      };
    }
  };

  function init(id, el) {
    el = el || document.getElementById(id);
    if (!el || !window.echarts || !registry[id]) return null;
    var chart = window.echarts.init(el, null, { renderer: 'svg' });
    chart.setOption(registry[id](el));
    window.addEventListener('resize', function () { chart.resize(); });
    return chart;
  }

  function boot() {
    document.querySelectorAll('[data-chart]').forEach(function (el) { init(el.getAttribute('data-chart'), el); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
