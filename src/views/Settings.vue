<template>
    <div class="settings-container">
        <a-typography-title :level="3">系统设置</a-typography-title>

        <a-tabs v-model:activeKey="activeKey" tab-position="left">
            <!-- 1. 全局参数 -->
            <a-tab-pane key="global" tab="全局参数">
                <a-form :model="settings.global" layout="vertical">
                    <a-form-item label="默认分页大小">
                        <a-input-number v-model:value="settings.global.defaultPageSize" :min="5" :max="200"
                            style="width: 200px" />
                    </a-form-item>

                    <a-form-item label="地图底图">
                        <a-select v-model:value="settings.global.mapTile" style="width: 240px">
                            <a-select-option value="amap">高德</a-select-option>
                            <a-select-option value="google">谷歌</a-select-option>
                            <a-select-option value="osm">OpenStreetMap</a-select-option>
                        </a-select>
                    </a-form-item>

                    <a-form-item label="时间格式">
                        <a-radio-group v-model:value="settings.global.timeFormat">
                            <a-radio value="YYYY-MM-DD HH:mm:ss">24 小时制</a-radio>
                            <a-radio value="YYYY-MM-DD hh:mm:ss A">12 小时制</a-radio>
                        </a-radio-group>
                    </a-form-item>
                </a-form>
            </a-tab-pane>

            <!-- 2. 通知渠道 -->
            <a-tab-pane key="notify" tab="通知渠道">
                <a-form :model="settings.notify" layout="vertical">
                    <a-form-item label="邮件服务器">
                        <a-input v-model:value="settings.notify.smtpHost" placeholder="smtp.example.com" />
                    </a-form-item>
                    <a-form-item label="发件人邮箱">
                        <a-input v-model:value="settings.notify.senderEmail" />
                    </a-form-item>
                    <a-form-item label="Webhook 地址（钉钉）">
                        <a-input v-model:value="settings.notify.dingWebhook" />
                    </a-form-item>
                    <a-form-item>
                        <template #label>
                            <span>测试邮件</span>
                            <a-button type="link" size="small" @click="sendTestMail">发送测试</a-button>
                        </template>
                        <a-input v-model:value="testEmail" placeholder="输入测试收件人邮箱" />
                    </a-form-item>
                </a-form>
            </a-tab-pane>

            <!-- 3. 安全与权限 -->
            <a-tab-pane key="security" tab="安全与权限">
                <a-form :model="settings.security" layout="vertical">
                    <a-form-item label="会话超时（分钟）">
                        <a-input-number v-model:value="settings.security.sessionTimeout" :min="5" :max="1440"
                            style="width: 200px" />
                    </a-form-item>
                    <a-form-item label="密码强度">
                        <a-checkbox-group v-model:value="settings.security.passwordPolicy">
                            <a-checkbox value="uppercase">必须包含大写字母</a-checkbox>
                            <a-checkbox value="number">必须包含数字</a-checkbox>
                            <a-checkbox value="special">必须包含特殊字符</a-checkbox>
                        </a-checkbox-group>
                    </a-form-item>
                    <a-form-item label="IP 白名单">
                        <a-textarea v-model:value="settings.security.ipWhiteList" :rows="4" placeholder="一行一个 IP，支持 CIDR" />
                    </a-form-item>
                </a-form>
            </a-tab-pane>
        </a-tabs>

        <!-- 底部操作栏 -->
        <div class="actions">
            <a-button type="primary" @click="saveSettings">保存</a-button>
            <a-button style="margin-left: 12px" @click="resetSettings">重置</a-button>
        </div>
    </div>
</template>
  
<script setup>
import { reactive, ref } from 'vue'
import { message } from 'ant-design-vue'

const activeKey = ref('global')
const testEmail = ref('')

/* ========= Mock 数据 ========= */
const defaultSettings = {
    global: {
        defaultPageSize: 20,
        mapTile: 'amap',
        timeFormat: 'YYYY-MM-DD HH:mm:ss'
    },
    notify: {
        smtpHost: 'smtp.example.com',
        senderEmail: 'noreply@example.com',
        dingWebhook: 'https://oapi.dingtalk.com/robot/send?access_token=xxx'
    },
    security: {
        sessionTimeout: 120,
        passwordPolicy: ['uppercase', 'number', 'special'],
        ipWhiteList: '127.0.0.1\n192.168.1.0/24'
    }
}

const settings = reactive(JSON.parse(JSON.stringify(defaultSettings)))

/* ========= 业务方法 ========= */
function saveSettings() {
    // 实际项目：await updateSettings(settings)
    message.success('设置已保存（mock）')
    console.log('当前 settings：', JSON.stringify(settings, null, 2))
}

function resetSettings() {
    Object.assign(settings, JSON.parse(JSON.stringify(defaultSettings)))
    message.info('已重置为默认值')
}

function sendTestMail() {
    if (!testEmail.value) {
        message.warning('请输入测试邮箱')
        return
    }
    message.success(`测试邮件已发送至 ${testEmail.value}（mock）`)
}
</script>
  
<style scoped>
.settings-container {
    padding: 24px;
    min-height: 100%;
}

.actions {
    margin-top: 32px;
    padding-top: 16px;
    border-top: 1px solid #f0f0f0;
}
</style>