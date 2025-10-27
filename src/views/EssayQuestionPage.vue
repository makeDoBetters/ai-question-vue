<template>
  <div class="question-page">
    <!-- 分页按钮区域（与多选题风格一致） -->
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

    <!-- 6卡网格布局（每页6条） -->
    <div class="question-grid">
      <EssayQuestionCard 
        v-for="(question, index) in questions" 
        :key="index" 
        :question="question" 
      />
    </div>
  </div>
</template>

<script>
import EssayQuestionCard from "@/components/EssayQuestionCard.vue";
import api from "@/api"; 

export default {
  components: {
    EssayQuestionCard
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
      try {
        const backendUrl = 'http://localhost:8081'; // 替换为实际后端地址
        const response = await api.get(`${backendUrl}/essay/questions/${page}`);
        this.questions = response.data.questions;
        this.currentPage = response.data.currentPage;
        this.totalPages = response.data.totalPages;
      } catch (error) {
        console.error("获取简答题失败:", error);
      }
    }
  }
};
</script>

<style scoped>
.question-page {
  padding: 20px;
}

/* 分页按钮样式（与多选题保持一致） */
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

/* 6卡网格布局（每页6条，2列3行） */
.question-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr); /* 2列 */
  grid-template-rows: repeat(3, 1fr);    /* 3行 */
  gap: 20px;
}
</style>