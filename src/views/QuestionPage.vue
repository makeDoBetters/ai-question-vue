<template>
  <div class="question-page">
    <!-- 分页按钮区域（新增页码输入和跳转功能） -->
    <div class="pagination">
      <button 
        :disabled="currentPage === 1" 
        @click="currentPage--; fetchQuestions(currentPage)"
      >
        上一页
      </button>
      <span>当前页: {{ currentPage }} / 总页数: {{ totalPages }}</span>
      <button 
        :disabled="currentPage === totalPages" 
        @click="currentPage++; fetchQuestions(currentPage)"
      >
        下一页
      </button>

      <!-- 新增：页码输入和跳转功能 -->
      <div class="page-jump">
        <input
          type="number"
          v-model="inputPage"
          :min="1"
          :max="totalPages"
          @keydown.enter="goToPage"
          placeholder="页码"
        >
        <button @click="goToPage">跳转</button>
      </div>
    </div>

    <!-- 3行3列卡片网格 -->
    <div class="question-grid">
      <QuestionCard 
        v-for="(question, index) in questions" 
        :key="index" 
        :question="question" 
        ref="questionCards"
      />
    </div>
  </div>
</template>

<script>
import QuestionCard from "@/components/QuestionCard.vue";
import api from "@/api"; 

export default {
  components: {
    QuestionCard
  },
  data() {
    return {
      questions: [],
      currentPage: 1,
      totalPages: 0,
      inputPage: '' // 存储用户输入的页码
    };
  },
  created() {
    this.fetchQuestions(this.currentPage);
  },
  methods: {
    async fetchQuestions(page) {
      // 切换页面时重置卡片状态
      if (this.$refs.questionCards) {
        this.$refs.questionCards.forEach(card => {
          if (typeof card.reset === 'function') {
            card.reset();
          }
        });
      }

      try {
        const backendUrl = 'http://localhost:8081'; // 替换为实际后端地址
        const response = await api.get(`${backendUrl}/questions/${page}`);
        this.questions = response.data.questions;
        this.currentPage = response.data.page;
        this.totalPages = response.data.pageSize;
        // 同步输入框显示当前页（避免跳转后输入框残留旧值）
        this.inputPage = this.currentPage;
      } catch (error) {
        console.error("获取题目失败:", error);
      }
    },
    // 跳转至指定页码
    goToPage() {
      // 验证输入合法性：必须是数字，且在1~总页数之间
      const page = Number(this.inputPage);
      if (
       !isNaN(page) && // 是有效数字
        page >= 1 && 
        page <= this.totalPages && 
        page!== this.currentPage // 不是当前页
      ) {
        this.currentPage = page;
        this.fetchQuestions(page);
      } else {
        // 输入无效时，重置输入框为当前页
        this.inputPage = this.currentPage;
        // 可选：添加提示（如alert或toast）
        // alert(`请输入1~${this.totalPages}之间的有效页码`);
      }
    }
  },
  watch: {
    // 监听总页数变化，确保输入框最大值同步
    totalPages(newVal) {
      if (this.inputPage > newVal) {
        this.inputPage = newVal;
      }
    }
  }
};
</script>

<style scoped>
.question-page {
  padding: 20px;
}

/* 分页按钮样式（包含新增的跳转区域） */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px; /* 增加间距，避免元素拥挤 */
  margin-bottom: 20px;
  flex-wrap: wrap; /* 防止小屏幕溢出 */
}

.pagination button {
  padding: 8px 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
  cursor: pointer;
  background-color: #fff;
  transition: all 0.2s;
}

.pagination button:hover {
  background-color: #f5f5f5;
}

.pagination button:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

/* 页码输入和跳转按钮样式 */
.page-jump {
  display: flex;
  align-items: center;
  gap: 8px;
}

.page-jump input {
  width: 60px;
  padding: 6px 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  text-align: center;
}

.page-jump input:focus {
  outline: none;
  border-color: #1890ff; /* 聚焦时蓝色边框，与按钮风格呼应 */
}

.page-jump button {
  padding: 6px 12px;
  background-color: #1890ff;
  color: white;
  border: none;
}

.page-jump button:hover {
  background-color: #096dd9;
}

/* 3列网格布局，卡片等宽 */
.question-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
</style>