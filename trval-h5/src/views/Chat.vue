<template>
  <div class="page-container chat-page">
    <div class ="page-header" stay ="height:46px">
      <van-nav-bar title="AI 旅游助手" 
      left-arrow
      left-text="返回"
      fixed
      @click-left="goBack"/>
    </div>
    <div class="chat-container" ref="chatContainer">
      <!-- 还没有开始进行对话 -->
      <div v-if="messages.length === 0" class="chat-empty">
        <van-empty description="开始和 AI旅游助手 对话" />
       <div  class="quick-questions" > 
            <div class="quick-title">常见问题</div>
            <van-tag class="quick-tag" 
            v-for="question in quickQuestions" 
            :key="question" 
            mark size="large"
            @click="handleTagClick(question)">{{ question }}</van-tag>
       </div></div>
        <!-- 有对话内容 -->
       <div class="message-list" v-else>    
        <ChatBubble v-for="message in messages" :key="message.id" :message="message" />
        <div v-if="isStreaming" class="streaming-indicator"> 
          <van-loading type="spinner" size="20" />
          <span>AI正在思考中...</span>
        </div>
       </div>
      
      </div>
    </div>
    <div class="chat-input-area">
      <van-cell-group inset>
        <van-field
          v-model="inputMessage"
          placeholder="输入您的问题"
          :disabled="isStreaming"
        >
          <template #button>
            <van-button :disabled="!inputMessage.trim()" @click="sendMessage" size="small" type="primary">发送</van-button>
          </template>
        </van-field>
      </van-cell-group>
    </div>
  
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ref } from 'vue'
import { fetchStream } from '../utils/request.js'
import { showToast } from 'vant'
import ChatBubble from '../components/ChatBubble.vue'

// 
const chatContainer = ref(null)
//置底的滚动
const scrollToBottom = () => {
  if(chatContainer.value){
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight
  }
}

const inputMessage = ref('')
const router = useRouter()
// 返回上一页
const goBack = () => {
  router.back()
}
// 流式状态
const isStreaming = ref(false)
// 发送消息
const sendMessage = async () => {
  const msg = inputMessage.value.trim()
  if (!msg || isStreaming.value) {
    return
  }
  addUserMessage(msg)
  const userMessage = inputMessage.value
  inputMessage.value = ''
  fetchAIResponse(msg)
}
const addUserMessage = (msg) => {
  messages.value.push({
    id: Date.now()+1,
    role: 'user',
    content: msg,
    timestamp: new Date().toISOString()
  })
} 
//对话消息
const messages = ref([])

// 常见问题标签
const quickQuestions = ref([
  '北京有哪些必去的景点？',
  '上海美食推荐',
  '成都三日游攻略',
  '如何选择旅行保险？'
])

const handleTagClick = (question) => {
  inputMessage.value = question
  sendMessage()
}

//获取流式相应
const fetchAIResponse = (userMessage) => {
  isStreaming.value = true
  messages.value.push({
    id: Date.now() + 2,
    role: 'ai',
    content: '',
    timestamp: new Date().toISOString()
  })


  let fullResponse = ''


   fetchStream('/chat',{
    message: userMessage},
    (chunk) => {
    fullResponse += chunk
    const lastMessage = messages.value[messages.value.length-1]
    if(lastMessage&&lastMessage.role === 'ai'){
      lastMessage.content = fullResponse
    }
    scrollToBottom()
    }
  , ()=>{
    //AI回复完成
    isStreaming.value = false
    scrollToBottom()
  }, (errMsg)=>{
    //AI回复失败
    const lastMessage = messages.value[messages.value.length-1]
     if(lastMessage&&lastMessage.role === 'ai'){
      lastMessage.content =`抱歉AI发生错误：${errMsg}`}
      isStreaming.value = false
      showToast('AI回复失败，请稍后重试')
      scrollToBottom()
    }
  )
}


</script>

<style scoped>
.chat-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  padding-bottom: 50px;
}

.chat-container {
 /* flex: 1;*/
 height:630px;
  overflow-y: auto;
  padding: 16px;
  padding-bottom: 60px;
}

.chat-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
}

.quick-questions {
  margin-top: 32px;
  text-align: center;
}

.quick-title {
  font-size: 14px;
  color: #999;
  margin-bottom: 16px;
}

.quick-tag {
  margin: 8px;
  cursor: pointer;
}

.message-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.streaming-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  color: #999;
  font-size: 14px;
}

.chat-input-area {
  position: fixed;
  bottom: 50px;
  left: 0;
  right: 0;
  background: #fff;
  padding: 8px 16px;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);
  max-width: 750px;
  margin: 0 auto;
}

.chat-input-area :deep(.van-field) {
  background: #f7f8fa;
  border-radius: 20px;
  padding: 8px 16px;
}
</style>