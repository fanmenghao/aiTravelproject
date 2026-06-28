<template>
  <div class="page-container">
    <van-nav-bar title="智能旅游助手" />
    <div class="page-content">
      <van-notice-bar left-icon="volume-o" text="基于AI的智能旅游助手，可以介绍景点并进行行程规划" />

      <div class="card">
        <div class="section-title">规划你的旅程</div>
        <van-field
          @click="showCityPicker = true"
          v-model="formData.city"
          label="目的地"
          is-link
          readonly
          placeholder="请选择城市"
          style="background-color: #f7f7f7; border-radius: 8px; margin-bottom: 8px;"
        />
        <van-field
          v-model="formData.budget"
          label="预算(元)"
          placeholder="请输入预算金额"
          style="background-color: #f7f7f7; border-radius: 8px; margin-bottom: 8px;"
        />
        <van-field
          v-model="formData.days"
          label="天数"
          placeholder="请输入天数"
          style="background-color: #f7f7f7; border-radius: 8px; margin-bottom: 8px;"
        />
        <van-button type="primary" size="large" @click="handleSubmit">
          开始规划
        </van-button>
      </div>

      <div class="card">
        <div class="section-title">快捷入口</div>
        <div class="quick-entry-grid">
          <div @click="goPage('/chat')" class="quick-entry-item">
            <van-icon name="chat-o" size="30" color="#666" />
            <span class="quick-entry-text">AI对话</span>
          </div>
          <div @click="goPage('/profile')" class="quick-entry-item">
            <van-icon name="user-o" size="30" color="#666" />
            <span class="quick-entry-text">我的</span>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="section-title">热门目的地</div>
        <van-grid :gutter="12" :columns="4">
          <van-grid-item @click="selectedCity(city)" v-for="city in hotCities" :key="city">
            <div class="city-tag" :class="{'active': formData.city === city}">{{ city }}</div>
          </van-grid-item>
        </van-grid>
      </div>
    </div>

    <van-popup round="bottom" v-model:show="showCityPicker" position="bottom">
      <van-picker title="城市" :columns="columns" @confirm="onConfirm" @cancel="onCancel" />
    </van-popup>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'

const router = useRouter()

const showCityPicker = ref(false)

const onConfirm = ({ selectedOptions }) => {
  formData.city = selectedOptions[0].value
  showCityPicker.value = false
}

const onCancel = () => {
  showCityPicker.value = false
}

const handleSubmit = () => {
  if (!formData.city) {
    showToast('请选择目的地')
    return
  }
  if (!formData.budget || formData.budget <= 100) {
    showToast('预算金额不能低于100元')
    return
  }
  if (!formData.days || formData.days < 1 || formData.days > 60) {
    showToast('天数不能低于1天或高于60天')
    return
  }
  router.push({
    path: '/detail',
    query: {
      city: formData.city,
      budget: formData.budget,
      days: formData.days
    }
  })
}

const formData = reactive({
  city: '',
  budget: null,
  days: null
})

const allCities = [
  '北京', '上海', '广州', '深圳', '成都', '杭州', '西安', '重庆',
  '武汉', '南京', '天津', '苏州', '郑州', '长沙', '东莞', '青岛',
  '沈阳', '合肥', '佛山', '济南', '哈尔滨', '温州', '昆明', '福州',
  '长春', '石家庄', '南宁', '南昌', '贵阳', '太原', '兰州', '海口',
  '厦门', '珠海', '三亚', '丽江', '桂林', '大理', '拉萨', '西宁'
]

const columns = allCities.map(city => ({
  text: city,
  value: city
}))

const hotCities = ['北京', '上海', '广州', '深圳', '成都', '杭州', '西安', '重庆']

const goPage = (path) => {
  router.push(path)
}

//选择城市
const selectedCity = (city) => {
  formData.city = city
}
</script>

<style scoped>
.page-container {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 70px;
}

.page-content {
  padding: 16px;
}

.card {
  background-color: #fff;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #323233;
  margin-bottom: 12px;
}

.quick-entry-grid {
  display: flex;
  justify-content: space-around;
}

.quick-entry-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 0;
}

.quick-entry-text {
  font-size: 14px;
  color: #666;
  margin-top: 8px;
}

.city-tag {
  background: #f7f8fa;
  border-radius: 16px;
  padding: 8px 12px;
  font-size: 14px;
  color: #666;
  transition: all 0.3s ease;
}

.city-tag.active {
  background-color: #007aff;
  color: #fff;
}
</style>