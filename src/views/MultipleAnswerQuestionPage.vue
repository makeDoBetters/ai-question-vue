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
      <MultipleAnswerCard 
        v-for="(question, index) in questions" 
        :key="index" 
        ref="questionCards" 
        :question="question" 
      />
    </div>
  </div>
</template>

<script>
import MultipleAnswerCard from "@/components/MultipleAnswerCard.vue";
import api from "@/api"; 

export default {
  components: {
    MultipleAnswerCard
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
      // 切换页面时重置所有卡片状态
      if (this.$refs.questionCards) {
        this.$refs.questionCards.forEach(card => {
          if (typeof card.reset === 'function') {
            card.reset();
          }
        });
      }

      try {
        const backendUrl = 'http://localhost:8081'; // 替换为实际后端地址
        const response = await api.get(`${backendUrl}/multiple-choice/questions/${page}`);
        this.questions = response.data.questions;
        this.currentPage = response.data.currentPage;
        this.totalPages = response.data.totalPages;
      } catch (error) {
        console.error("获取多选题答题数据失败:", error);
      }
    }
  }
};
</script>

<style scoped>
/* 样式与单选题答题页面保持一致 */
.question-page {
  padding: 20px;
}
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
.question-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
</style>