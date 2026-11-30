<script setup>
import { computed } from 'vue'
import EChart from './EChart.vue'
import { groupColor } from '../lib/groups.js'

const props = defineProps({
  chart: { type: Object, required: true },
})

const rows = computed(() => props.chart.rows || [])
const isRef = (r) => r.name === props.chart.ref

const option = computed(() => {
  const list = [...rows.value].reverse()
  return {
    backgroundColor: 'transparent',
    animationDuration: 400,
    animation: false,
    grid: { left: 126, right: 44, top: 30, bottom: 46 },
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(18,20,28,0.94)',
      borderColor: '#2b3243',
      textStyle: { color: '#e6e9f0', fontSize: 12 },
      formatter: (p) => {
        const r = list[p.dataIndex]
        const daily = Math.round(r.dailyPerf).toLocaleString()
        const peak = Math.round(r.peakPerf).toLocaleString()
        return [
          `<b>${r.name}</b>（${r.group}）`,
          `${props.chart.title}：<b>${r.score.toFixed(1)}</b>（${r.grade} ${r.gradeText}）`,
          `区间档 ${props.chart.bandLabel} 均分：${daily} ${props.chart.unit}`,
          `峰值：${peak} ${props.chart.unit} @ ${r.peakPower}W`,
          r.dailyCoreName ? `区间档核心：${r.dailyCoreName}` : '',
          r.peakCoreName && r.peakCoreName !== r.dailyCoreName
            ? `峰值核心：${r.peakCoreName}` : '',
          r.eqPowerRef ? `达到${props.chart.ref}峰值只需 ${r.eqPowerRef}W` : '',
          r.estimated ? '区间档为估算值（*）：该芯片实测点不足 4 个，中间段由曲线形状推算' : '',
          r.extrap ? '区间档低功耗段为线性外推（*）' : '',
        ].filter(Boolean).join('<br/>')
      },
    },
    toolbox: {
      right: 12,
      top: 4,
      iconStyle: { borderColor: '#8a93a6' },
      feature: { saveAsImage: { title: '保存图片', backgroundColor: '#12141c' } },
    },
    xAxis: {
      type: 'value',
      name: `${props.chart.title}（${props.chart.ref} = 100）`,
      nameLocation: 'middle',
      nameGap: 28,
      nameTextStyle: { color: '#8a93a6' },
      axisLabel: { color: '#8a93a6' },
      splitLine: { lineStyle: { color: '#1e2432' } },
      axisLine: { lineStyle: { color: '#2b3243' } },
    },
    yAxis: {
      type: 'category',
      data: list.map((r) => r.name + (r.estimated ? ' *' : '')),
      axisLabel: {
        interval: 0,
        color: (v) => {
          const r = list.find((x) => x.name + (x.estimated ? ' *' : '') === v)
          return r && isRef(r) ? '#3ba1ff' : '#aab2c3'
        },
        fontSize: 10,
        width: 112,
        overflow: 'truncate',
      },
      axisLine: { lineStyle: { color: '#2b3243' } },
      axisTick: { show: false },
    },
    series: [
      {
        type: 'bar',
        barMaxWidth: 13,
        itemStyle: {
          borderRadius: [0, 4, 4, 0],
          color: (p) => {
            const r = list[p.dataIndex]
            if (isRef(r)) return '#3ba1ff'
            return groupColor(r.group)
          },
        },
        label: {
          show: true,
          position: 'right',
          color: '#c9d0de',
          fontSize: 11,
          formatter: (p) => p.value.toFixed(0),
        },
        data: list.map((r) => r.score),
        markLine: {
          symbol: 'none',
          label: {
            formatter: `${props.chart.ref} = 100`,
            color: '#3ba1ff',
            fontSize: 10,
            rotate: 0,
            position: 'end',
            distance: 4,
            backgroundColor: 'rgba(18,20,28,0.9)',
            padding: [2, 4],
          },
          lineStyle: { color: '#3ba1ff', type: 'dashed', width: 1.2 },
          data: [{ xAxis: 100 }],
        },
      },
    ],
  }
})

const chartHeight = computed(() => Math.max(320, rows.value.length * 17 + 90))
</script>

<template>
  <div class="rank">
    <div class="panel chart-panel" :style="{ height: chartHeight + 'px' }">
      <EChart :option="option" />
    </div>
  </div>
</template>

<style scoped>
.rank {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 0;
}
.panel {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 8px;
}
.chart-panel {
  height: 480px;
}
</style>
