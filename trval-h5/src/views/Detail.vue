<template>
  <div class="detail-page">
    <van-nav-bar title="行程规划详情" left-arrow @click-left="goBack" />
    <div class="detail-content">
      <div v-if="loading" class="loading-container">
        <van-loading size="48" color="#323233" type="spinner" />
      </div>
      <div v-else-if="error">
        <van-empty description="获取推荐失败">
          <van-button type="primary" @click="fetchRecommend">重新获取</van-button>
        </van-empty>
      </div>
      <div v-else-if="tripData && tripData.success === true">
        <div class="card overview-card">
          <h2>{{ tripData.city }} · {{ tripData.days }}天的行程</h2>
        </div>
        <van-collapse v-model="activeDays">
          <van-collapse-item v-for=" day in tripData.dailyItinerary" :key="day.days" 
          :title="'第'+day.day+'天'"
           :name="day.days">
           <div class="day-schedule">
               <div class="day-section"> <div class ="section-lable morning"> 上午 </div>
                   <SpotItem :data="day.morning" />
              </div>
            <div class="day-section"><div class ="section-lable afternoon"> 下午 </div>
              <SpotItem :data="day.afternoon" />
            </div>
            <div class="day-section"><div class ="section-lable evening"> 晚上 <div>
              <SpotItem :data="day.evening" />
            </div>
            </div>
            </div>
            </div>

            {{ day.content }}
          </van-collapse-item>
        </van-collapse>
        <div class="card budget-card">
          <dev class="section-title"> 预算明细</dev>
          <BudgetTable :data="tripData.budgeBreakdown" :total="tripData.totalBudget" />
        </div>
        <div class="card tips-card">
          <dev class="section-title"> 温馨提示
            <ul class="tips-list">
              <li v-for="tip in tripData.tips" :key="tip">{{ tip }}</li>
            </ul>
          </dev>
        </div>
        <div class="card warnings-card">
          <dev class="section-title"> 注意事项
            <ul class="warnings-list">
              <li v-for="warning in tripData.warnings" :key="warning">{{ warning }}</li>
            </ul>
          </dev>
        </div>
      </div>
      <div v-else>
        <div class="info-title">AI为您规划的行程</div>
        <div class="recommend-text">{{ recommendContent }}</div>
      </div>
    </div>
    <div v-if="tripData && tripData.success !== false" class="detail-footer">
      <van-button type="primary" size="large" round class="primary-button" @click="goToChat">咨询 AI 助手</van-button>
    </div>
  </div>
</template>


<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Toast } from 'vant'
import { post} from '../utils/request'
import SpotItem from '../components/SpotItem.vue'

const route = useRoute()
const router = useRouter()

// 用户输入的表单数据
const formData = reactive({
  city: '',
  budget: '',
  days: ''
})
// 推荐内容
const tripData = ref(null)
// 折叠面板状态
const activeNames = ref(['1'])
// 加载状态
const loading = ref(false)
// 错误状态
const error = ref(false)
// 折叠面板状态
const activeDays = ref([])
// 获取旅游推荐
const fetchRecommend = async () => {
  try {
    loading.value = true
    error.value = false
    
    const params = {
      city: route.query.city || '',
      budget: Number(route.query.budget || ''),
      days: Number(route.query.days || '')
    }
const response = await post('/api/travel/recommend', params)

 tripData.value = response|| {}
    
  } catch (err) {
    console.error('获取推荐失败：', err)
    error.value = true
    tripData.value = {}
  } finally {
    loading.value = false
  }
}

// 返回上一页
const goBack = () => {
  router.back()
}

// 获取路由参数并请求推荐
onMounted(() => {
  console.log('路由参数：', route.query)
  formData.city = route.query.city || ''
  formData.budget = route.query.budget || ''
  formData.days = route.query.days || ''

  // 如果有参数，则获取推荐
  if (formData.city && formData.budget && formData.days) {
    fetchRecommend()
  }
})

// 咨询智能助手
const goToChat = () => {
  router.push({ name: 'Chat' })
}
</script>

<style scoped>

.page-container {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 70px;
}
.font {
  font-weight: 600;
  font-size: 18px;
  color: #323233;
  margin-bottom: 12px;

}
.card {
  background-color: #fff;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}
.page-content {
  padding: 16px;
}

.detail-page {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.detail-content {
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
.page-content {
    padding: 16px;
}
.overview-card {
  margin-bottom: 16px;
}

.trip-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.trip-header h2 {
  font-size: 20px;
  color: #323233;
  margin: 0;
}

.trip-budget {
  font-size: 16px;
  color: #ee0a24;
  font-weight: 600;
}

.trip-collapse {
  margin-bottom: 16px;
}

.day-schedule {
  padding: 8px 0;
}

.schedule-section {
  margin-bottom: 16px;
}

.schedule-section:last-child {
  margin-bottom: 0;
}

.section-label {
  font-size: 14px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-block;
  margin-bottom: 8px;
}

.section-label.morning {
  background: #fff7e6;
  color: #fa8c16;
}

.section-label.afternoon {
  background: #e6f7ff;
  color: #1890ff;
}

.section-label.evening {
  background: #f6ffed;
  color: #52c41a;
}

.budget-card,
.tips-card,
.warnings-card {
  margin-bottom: 16px;
}

.tips-list,
.warnings-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.tips-list li,
.warnings-list li {
  padding: 8px 0;
  color: #666;
  font-size: 14px;
  border-bottom: 1px solid #f5f5f5;
}

.tips-list li:last-child,
.warnings-list li:last-child {
  border-bottom: none;
}

.detail-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 12px 16px;
  background: #fff;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);
  max-width: 750px;
  margin: 0 auto;
}

.error-card {
  text-align: center;
  padding: 40px 16px;
}
</style>