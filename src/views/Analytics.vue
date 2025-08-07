<template>
    <div class="analytics-container">
        <a-typography-title :level="3">区域时空分析</a-typography-title>

        <!-- ===== 筛选栏 ===== -->
        <a-card class="filter-card">
            <a-row :gutter="24">
                <a-col :span="4">
                    <a-form-item label="区域">
                        <a-select v-model:value="filter.area" allow-clear>
                            <a-select-option v-for="a in areaOptions" :key="a" :value="a">
                                {{ a }}
                            </a-select-option>
                        </a-select>
                    </a-form-item>
                </a-col>

                <a-col :span="4">
                    <a-form-item label="地点">
                        <a-select v-model:value="filter.location" allow-clear>
                            <a-select-option v-for="l in locationOptions" :key="l" :value="l">
                                {{ l }}
                            </a-select-option>
                        </a-select>
                    </a-form-item>
                </a-col>

                <a-col :span="8">
                    <a-form-item label="时间区间">
                        <a-range-picker show-time v-model:value="filter.range" :presets="rangePresets" />
                    </a-form-item>
                </a-col>

                <a-col :span="4">
                    <a-form-item label="事件类型">
                        <a-select v-model:value="filter.eventType" allow-clear>
                            <a-select-option v-for="e in eventTypeOptions" :key="e" :value="e">
                                {{ e }}
                            </a-select-option>
                        </a-select>
                    </a-form-item>
                </a-col>

                <a-col :span="4" style="display: flex; align-items: flex-end">
                    <a-space>
                        <a-button type="primary" @click="onSearch">查询</a-button>
                        <a-button @click="resetFilter">重置</a-button>
                    </a-space>
                </a-col>
            </a-row>
        </a-card>

        <!-- ===== 图表区域 ===== -->
        <a-row :gutter="24" style="margin-top: 24px">
            <a-col :span="16">
                <a-card title="人流趋势（小时）">
                    <ECharts :option="lineOption" autoresize />
                </a-card>
            </a-col>
            <a-col :span="8">
                <a-card title="事件类型分布">
                    <ECharts :option="barOption" autoresize />
                </a-card>
            </a-col>
        </a-row>

        <a-row style="margin-top: 24px">
            <a-col :span="24">
                <a-card title="地点 × 时段 人流热力">
                    <ECharts :option="heatOption" autoresize />
                </a-card>
            </a-col>
        </a-row>

        <!-- ===== 明细表格 ===== -->
        <a-card title="事件明细" style="margin-top: 24px">
            <a-table :columns="columns" :data-source="tableData" :pagination="pagination" :scroll="{ x: 1000 }">
                <template #bodyCell="{ column, text }">
                    <template v-if="column.dataIndex === 'eventType'">
                        <a-tag :color="tagColor(text)">{{ text }}</a-tag>
                    </template>
                </template>
            </a-table>
        </a-card>
    </div>
</template>
  
<script setup>
import { ref, reactive, computed, watch, nextTick } from 'vue'
import dayjs from 'dayjs'
import { message } from 'ant-design-vue'
import * as echarts from 'echarts/core'
import ECharts from 'vue-echarts'
import {
    LineChart,
    BarChart,
    HeatmapChart
} from 'echarts/charts'
import {
    GridComponent,
    TooltipComponent,
    LegendComponent,
    VisualMapComponent,
    CalendarComponent
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'

echarts.use([
    LineChart,
    BarChart,
    HeatmapChart,
    GridComponent,
    TooltipComponent,
    LegendComponent,
    VisualMapComponent,
    CalendarComponent,
    CanvasRenderer
])

/* ========= Mock 数据 ========= */
const areaOptions = ['A区', 'B区', 'C区']
const locationOptions = computed(() => {
    const map = {
        'A区': ['广场', '商场', '地铁口'],
        'B区': ['写字楼', '公园', '学校'],
        'C区': ['体育馆', '医院', '景区']
    }
    return filter.area ? map[filter.area] : []
})
const eventTypeOptions = ['聚集', '跌倒', '逆行', '滞留', '闯入']

/* 生成随机数据 */
function generateMock(area, location, range) {
    const list = []
    const start = range[0] || dayjs().subtract(7, 'day')
    const end = range[1] || dayjs()
    const hours = Array.from({ length: 24 }, (_, h) => `${h.toString().padStart(2, '0')}:00`)

    for (let d = start.clone(); d.isBefore(end); d = d.add(1, 'hour')) {
        if (location || Math.random() > 0.7) {
            const loc = location || locationOptions.value[Math.floor(Math.random() * locationOptions.value.length)]
            list.push({
                id: `evt_${+d}`,
                time: d.format('YYYY-MM-DD HH:mm:ss'),
                area: area || areaOptions[Math.floor(Math.random() * areaOptions.length)],
                location: loc,
                population: Math.floor(Math.random() * 500) + 20,
                eventType: eventTypeOptions[Math.floor(Math.random() * eventTypeOptions.length)]
            })
        }
    }
    return list
}

/* ========= 响应式状态 ========= */
const filter = reactive({
    area: undefined,
    location: undefined,
    range: [
        dayjs().subtract(7, 'day').startOf('day'),
        dayjs().endOf('day')
    ],
    eventType: undefined
})

const rawData = ref([])
const tableData = computed(() =>
    rawData.value
        .filter(
            d =>
                (!filter.area || d.area === filter.area) &&
                (!filter.location || d.location === filter.location) &&
                (!filter.eventType || d.eventType === filter.eventType)
        )
        .sort((a, b) => dayjs(b.time) - dayjs(a.time))
)

/* 图表 option */
const lineOption = ref({})
const barOption = ref({})
const heatOption = ref({})

/* 更新图表 */
function updateCharts() {
    /* 1. 人流折线 */
    const hourMap = {}
    tableData.value.forEach(d => {
        const h = dayjs(d.time).format('HH')
        hourMap[h] = (hourMap[h] || 0) + d.population
    })
    const hours = Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, '0')}`)
    lineOption.value = {
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'category', data: hours },
        yAxis: { type: 'value', name: '人数' },
        series: [
            {
                data: hours.map(h => hourMap[h] || 0),
                type: 'line',
                smooth: true
            }
        ]
    }

    /* 2. 事件类型柱状图 */
    const typeMap = {}
    tableData.value.forEach(d => {
        typeMap[d.eventType] = (typeMap[d.eventType] || 0) + 1
    })
    barOption.value = {
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'category', data: Object.keys(typeMap) },
        yAxis: { type: 'value', name: '次数' },
        series: [{ data: Object.values(typeMap), type: 'bar' }]
    }

    /* 3. 热力图：地点 × 时段 */
    const locSet = [...new Set(tableData.value.map(d => d.location))]
    const hourSet = Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, '0')}`)
    const heatData = []
    locSet.forEach((loc, i) => {
        hourSet.forEach((h, j) => {
            const sum = tableData.value
                .filter(d => d.location === loc && dayjs(d.time).format('HH') === h)
                .reduce((s, d) => s + d.population, 0)
            heatData.push([j, i, sum || 0])
        })
    })
    heatOption.value = {
        tooltip: { position: 'top' },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: { type: 'category', data: hourSet, name: '小时' },
        yAxis: { type: 'category', data: locSet, name: '地点' },
        visualMap: { min: 0, max: 300, calculable: true, orient: 'horizontal', left: 'center', top: 0, inRange: { color: ['#e0f3f8', '#abd9e9', '#74add1', '#4575b4', '#313695'] } },
        series: [{ name: '人流', type: 'heatmap', data: heatData, label: { show: true } }]
    }
}

/* 查询 & 重置 */
function onSearch() {
    rawData.value = generateMock(filter.area, filter.location, filter.range)
    nextTick(updateCharts)
    message.success(`已查询到 ${tableData.value.length} 条记录`)
}
function resetFilter() {
    Object.assign(filter, {
        area: undefined,
        location: undefined,
        range: [dayjs().subtract(7, 'day').startOf('day'), dayjs().endOf('day')],
        eventType: undefined
    })
    onSearch()
}

/* 表格列 */
const columns = [
    { title: '时间', dataIndex: 'time', width: 180 },
    { title: '区域', dataIndex: 'area', width: 80 },
    { title: '地点', dataIndex: 'location', width: 100 },
    { title: '人流', dataIndex: 'population', width: 80 },
    { title: '事件类型', dataIndex: 'eventType', width: 100 }
]

const pagination = { showSizeChanger: true, showQuickJumper: true }

/* 标签颜色 */
function tagColor(type) {
    const map = { 聚集: 'red', 跌倒: 'orange', 逆行: 'cyan', 滞留: 'volcano', 闯入: 'purple' }
    return map[type] || 'default'
}

/* 初始化 */
onSearch()
</script>
  
<style scoped>
.analytics-container {
    padding: 24px;
}

.filter-card {
    margin-bottom: 16px;
}
</style>