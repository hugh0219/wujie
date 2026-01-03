<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';
import { bus } from 'wujie';

const subAppUrl = ref('http://localhost:5174/');
const messageFromSub = ref('等待子应用消息...');
const messageToSub = ref('');
const propsData = ref({
  title: '来自主应用的数据',
  count: 0,
  timestamp: new Date().toLocaleString(),
});

// 向子应用发送消息
const sendMessageToSub = () => {
  if (messageToSub.value.trim()) {
    bus.$emit('main-to-sub', {
      type: 'message',
      content: messageToSub.value,
      timestamp: new Date().toLocaleString(),
    });
    messageToSub.value = '';
  }
};

// 更新 props 数据
const updateProps = () => {
  propsData.value = {
    title: '主应用更新的数据',
    count: propsData.value.count + 1,
    timestamp: new Date().toLocaleString(),
  };
  // 通知子应用 props 已更新
  bus.$emit('props-change', propsData.value);
};

// 监听子应用发送的消息
const handleSubMessage = (data) => {
  messageFromSub.value = `收到子应用消息: ${data.content} (${data.timestamp})`;
};

// 监听子应用事件
onMounted(() => {
  bus.$on('sub-to-main', handleSubMessage);
});

onUnmounted(() => {
  bus.$off('sub-to-main', handleSubMessage);
});

// 监听 props 变化，自动通知子应用
watch(
  propsData,
  (newProps) => {
    bus.$emit('props-change', newProps);
  },
  { deep: true }
);
</script>

<template>
  <div class="main-app">
    <div class="header">
      <h1>主应用 (Main App)</h1>
      <p>这是使用 Wujie 微前端框架的主应用</p>
    </div>

    <div class="communication-panel">
      <div class="communication-section">
        <h3>📤 向子应用发送消息</h3>
        <div class="input-group">
          <input
            v-model="messageToSub"
            type="text"
            placeholder="输入要发送给子应用的消息"
            @keyup.enter="sendMessageToSub"
          />
          <button @click="sendMessageToSub">发送</button>
        </div>
      </div>

      <div class="communication-section">
        <h3>📥 接收子应用消息</h3>
        <div class="message-display">{{ messageFromSub }}</div>
      </div>

      <div class="communication-section">
        <h3>🔗 Props 数据传递</h3>
        <div class="props-info">
          <p><strong>标题:</strong> {{ propsData.title }}</p>
          <p><strong>计数:</strong> {{ propsData.count }}</p>
          <p><strong>时间:</strong> {{ propsData.timestamp }}</p>
          <button @click="updateProps">更新 Props</button>
        </div>
      </div>
    </div>

    <div class="sub-app-container">
      <WujieVue
        width="100%"
        height="100%"
        name="sub-app"
        :url="subAppUrl"
        :sync="true"
        :alive="true"
        :props="propsData"
      ></WujieVue>
    </div>
  </div>
</template>

<style scoped>
.main-app {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-align: center;
}

.header h1 {
  margin: 0 0 10px 0;
}

.header p {
  margin: 0;
  opacity: 0.9;
}

.communication-panel {
  display: flex;
  gap: 20px;
  padding: 20px;
  background: #fff;
  border-bottom: 2px solid #e0e0e0;
  flex-wrap: wrap;
}

.communication-section {
  flex: 1;
  min-width: 250px;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.communication-section h3 {
  margin: 0 0 15px 0;
  font-size: 16px;
  color: #333;
}

.input-group {
  display: flex;
  gap: 10px;
}

.input-group input {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.input-group button {
  padding: 8px 20px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;
}

.input-group button:hover {
  background: #5568d3;
}

.message-display {
  padding: 12px;
  background: #e3f2fd;
  border-left: 4px solid #2196f3;
  border-radius: 4px;
  color: #1976d2;
  min-height: 40px;
  word-break: break-word;
}

.props-info {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.props-info p {
  margin: 0;
  padding: 8px;
  background: #fff;
  border-radius: 4px;
  font-size: 14px;
}

.props-info button {
  padding: 8px 20px;
  background: #4caf50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;
  margin-top: 5px;
}

.props-info button:hover {
  background: #45a049;
}

.sub-app-container {
  flex: 1;
  padding: 20px;
  background: #f5f5f5;
  min-height: 0;
}
</style>
