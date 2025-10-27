<template>
  <div class="question-page">
    <!-- 分页按钮区域 -->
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
    </div>

    <!-- 3行3列卡片网格 -->
    <div class="question-grid">
      <MultipleQuestionCard 
        v-for="(question, index) in questions" 
        :key="index" 
        :question="question" 
        ref="questionCards"
      />
    </div>
  </div>
</template>

<script>
import MultipleQuestionCard from "@/components/MultipleQuestionCard.vue";
import api from "@/api"; 

export default {
  components: {
    MultipleQuestionCard
  },
  data() {
    return {
      questions: [],
      currentPage: 1,
      totalPages: 0
    };
  },
  created() {
    this.fetchQuestions(this.currentPage);
  },
  methods: {
    async fetchQuestions(page) {
      // 切换页面时重置卡片状态（若有交互状态需重置）
      if (this.$refs.questionCards) {
        this.$refs.questionCards.forEach(card => {
          if (card.reset) card.reset();
        });
      }

      try {
        const backendUrl = 'http://127.0.0.1:8081'; // 替换为实际后端地址
        const response = await api.get(`${backendUrl}/multiple-choice/questions/${page}`);
        this.questions = response.data.questions;
        this.currentPage = response.data.currentPage;
        this.totalPages = response.data.totalPages;
      } catch (error) {
        console.error("获取多选题失败:", error);
      }
    }
  }
};
</script>

<style scoped>
.question-page {
  padding: 20px;
}

/* 分页按钮样式 */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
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

/* 3列网格布局，卡片等宽 */
.question-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
</style>