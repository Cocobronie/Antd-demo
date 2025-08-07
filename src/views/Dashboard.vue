<template>
    <div class="dashboard">
        <!-- 顶部标题 -->
        <a-typography-title :level="2">时空算子看板</a-typography-title>

        <!-- ================= 个体类 ================= -->
        <a-divider orientation="left">个体类</a-divider>
        <a-row :gutter="[24, 24]">
            <a-col v-for="api in apiList.individual" :key="api.key" :xs="24" :sm="12" :md="8" :lg="6" :xl="4">
                <ApiCard :info="api" @click="invoke(api)" />
            </a-col>
            <!-- 空白新增卡片 -->
            <a-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4">
                <NewCard @add="openAdd('individual')" />
            </a-col>
        </a-row>

        <!-- ================= 群体类 ================= -->
        <a-divider orientation="left">群体类</a-divider>
        <a-row :gutter="[24, 24]">
            <a-col v-for="api in apiList.group" :key="api.key" :xs="24" :sm="12" :md="8" :lg="6" :xl="4">
                <ApiCard :info="api" @click="invoke(api)" />
            </a-col>
            <a-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4">
                <NewCard @add="openAdd('group')" />
            </a-col>
        </a-row>

        <!-- ================= 环境类 ================= -->
        <a-divider orientation="left">环境类</a-divider>
        <a-row :gutter="[24, 24]">
            <a-col v-for="api in apiList.environment" :key="api.key" :xs="24" :sm="12" :md="8" :lg="6" :xl="4">
                <ApiCard :info="api" @click="invoke(api)" />
            </a-col>
            <a-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4">
                <NewCard @add="openAdd('environment')" />
            </a-col>
        </a-row>

        <!-- 新增抽屉 -->
        <a-drawer v-model:open="drawerVisible" title="新增时空算子" width="360" placement="right" @close="resetForm">
            <a-form layout="vertical" :model="newForm" @finish="handleAdd">
                <a-form-item label="名称" name="name" :rules="[{ required: true, message: '请输入名称！' }]">
                    <a-input v-model:value="newForm.name" placeholder="算子名称" />
                </a-form-item>

                <a-form-item label="描述" name="description" :rules="[{ required: true, message: '请输入描述！' }]">
                    <a-textarea v-model:value="newForm.description" placeholder="算子描述" :rows="3" />
                </a-form-item>

                <!-- 在抽屉里追加 -->
                <a-form-item label="图标（选填）">
                    <a-upload accept="image/png,image/jpeg" :max-count="1" :before-upload="beforeUpload"
                        :custom-request="dummyRequest" list-type="picture-card" v-model:file-list="newIcon">
                        <div v-if="!newIcon.length">
                            <plus-outlined />
                            <div style="margin-top: 8px">上传图标</div>
                        </div>
                    </a-upload>
                </a-form-item>

                <a-form-item>
                    <a-button type="primary" html-type="submit" block>保存</a-button>
                </a-form-item>

            </a-form>
        </a-drawer>
    </div>
</template>
  
<script setup>
import { reactive, ref, markRaw } from 'vue'
import { message } from 'ant-design-vue'
import ApiCard from '../components/ApiCard.vue';
import NewCard from '../components/NewCard.vue';
import {
    UserOutlined,
    ExclamationCircleOutlined,
    TeamOutlined,
    ClusterOutlined,
    CloudOutlined,
    ApartmentOutlined,
    PlusOutlined
} from '@ant-design/icons-vue'

/* ---------- 卡片结构 ---------- */
const apiList = reactive({
    individual: [
        { key: 'person-trajectory', name: '个体轨迹', icon: markRaw(UserOutlined), color: '#1890ff', description: '查询单人在一段时间内的时空轨迹' },
        { key: 'person-risk', name: '个体风险', icon: markRaw(ExclamationCircleOutlined), color: '#ff4d4f', description: '评估个体在特定时空范围内的风险等级' }
    ],
    group: [
        { key: 'group-density', name: '群体密度', icon: markRaw(TeamOutlined), color: '#722ed1', description: '实时计算某区域人群密度热力图' },
        { key: 'group-gather', name: '聚集检测', icon: markRaw(ClusterOutlined), color: '#52c41a', description: '识别并预警大规模聚集事件' }
    ],
    environment: [
        { key: 'weather-query', name: '天气查询', icon: markRaw(CloudOutlined), color: '#13c2c2', description: '获取指定时空范围的气象指标' },
        { key: 'road-network', name: '路网状态', icon: markRaw(ApartmentOutlined), color: '#faad14', description: '实时查询道路拥堵与可达性' }
    ]
})

/* ---------- 新增逻辑 ---------- */
const drawerVisible = ref(false)
const newIcon = ref([])   // file-list
const newForm = reactive({ name: '', description: '' })
let currentCategory = ''

function openAdd(category) {
    currentCategory = category
    drawerVisible.value = true
}

function resetForm() {
    Object.assign(newForm, { name: '', description: '' })
}

function beforeUpload(file) {
    const isImg = file.type === 'image/png' || file.type === 'image/jpeg'
    if (!isImg) {
        message.error('只能上传 PNG / JPG 图片')
        return false
    }
    const isLt1M = file.size / 1024 / 1024 < 1
    if (!isLt1M) {
        message.error('图片必须小于 1MB')
        return false
    }
    return true
}

function dummyRequest({ file, onSuccess }) {
    // 把图片读成 base64
    const reader = new FileReader()
    reader.onload = e => {
        file.thumbUrl = e.target.result
        onSuccess()
    }
    reader.readAsDataURL(file)
}

// 保存时将 base64 写入 icon
function handleAdd() {
    const key = `new_${Date.now()}`
    const newApi = {
        key,
        name: newForm.name,
        description: newForm.description,
        // 图标：上传优先，否则默认
        icon: newIcon.value.length
            ? newIcon.value[0].thumbUrl
            : markRaw(PlusOutlined),
        color: '#8c8c8c'
    }
    apiList[currentCategory].push(newApi)
    message.success('新增成功！')
    drawerVisible.value = false
    resetForm()
    newIcon.value = []
}

/* ---------- 点击卡片 ---------- */
function invoke(api) {
    message.info(`准备调用 ${api.name} 接口`)
}


</script>
  
<style scoped>
.dashboard {
    padding: 24px;
}
</style>