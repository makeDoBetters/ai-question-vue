<template>
  <div class="random-question-page">
    <h2 class="page-title">单选题随机练题（共{{ totalQuestions }}道，每题0.5分，满分35分）</h2>

    <div class="question-grid">
      <RandomQuestionCard 
        v-for="(question, index) in questions" 
        :key="index" 
        :question="question" 
        :selected-option="selectedOptions[index]"
        :is-answered="isAnswered[index]"
        :question-index="index"
        @select-option="(idx, option) => handleSelectOption(idx, option)"
        @submit-answer="(idx) => handleSubmitAnswer(idx)"
      />
    </div>

    <div class="submit-container">
      <button 
        class="submit-btn" 
        :disabled="!allAnswered" 
        @click="handleSubmitAll"
      >
        提交所有答案，查看得分
      </button>
    </div>

    <!-- Element Plus 弹窗组件 -->
    <el-dialog 
      title="练题结果" 
      v-model="dialogVisible" 
      width="400px"
      :close-on-click-modal="false"
    >
      <div class="result-content">
        <p>总题数：{{ totalQuestions }} 道</p>
        <p>正确数：<span class="correct-count">{{ correctCount }}</span> 道</p>
        <p>错误数：<span class="wrong-count">{{ wrongCount }}</span> 道</p>
        <p>得分：<span class="score">{{ finalScore.toFixed(1) }}</span> 分（满分35分）</p>
      </div>
      <template v-slot:footer>
        <div class="dialog-footer">
            <el-button @click="dialogVisible = false">关闭</el-button>
            <el-button type="primary" @click="resetAllQuestions">重新练题</el-button>
        </div>
        </template>
    </el-dialog>
  </div>
</template>

<script>
import RandomQuestionCard from "@/components/RandomQuestionCard.vue";
import api from "@/api";
import { ElDialog, ElButton } from "element-plus"; // 引入 Element Plus 组件

export default {
  components: {
    RandomQuestionCard,
    ElDialog,
    ElButton
  },
  data() {
    return {
      questions: [],
      totalQuestions: 0,
      selectedOptions: [],
      isAnswered: [],
      dialogVisible: false,
      correctCount: 0,
      wrongCount: 0,
      finalScore: 0
    };
  },
  computed: {
    allAnswered() {
      return this.isAnswered.every(status => status);
    }
  },
  created() {
    this.fetchRandomQuestions();
  },
  methods: {
    async fetchRandomQuestions() {
      try {
        const backendUrl = "http://localhost:8081";
        const response = await api.get(`${backendUrl}/questions/random`);
        this.questions = response.data.questions;
        this.totalQuestions = response.data.total;
        this.selectedOptions = new Array(this.totalQuestions).fill(null);
        this.isAnswered = new Array(this.totalQuestions).fill(false);
      } catch (error) {
        console.error("获取随机题失败:", error);
      }
    },
    handleSelectOption(index, option) {
      if (!this.isAnswered[index]) {
        this.selectedOptions[index] = option;
      }
    },
    handleSubmitAnswer(index) {
      if (this.selectedOptions[index] !== null) {
        this.isAnswered[index] = true;
      } else {
        this.$message.warning(`第${index + 1}题请先选择选项再提交！`);
      }
    },
    handleSubmitAll() {
      this.correctCount = this.questions.reduce((count, question, index) => {
        return this.selectedOptions[index] === question.correctAnswerIndex 
         ? count + 1 
          : count;
      }, 0);
      this.wrongCount = this.totalQuestions - this.correctCount;
      this.finalScore = this.correctCount * 0.5;
      this.dialogVisible = true;
    },
    resetAllQuestions() {
      this.dialogVisible = false;
      this.fetchRandomQuestions();
    }
  }
};
</script>

<style scoped>
/* 样式保持不变 */
.random-question-page {
  padding: 20px;
}

.page-title {
  text-align: center;
  margin-bottom: 20px;
  color: #333;
}

.question-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 30px;
}

.submit-container {
  display: flex;
  justify-content: center;
}

.submit-btn {
  padding: 10px 24px;
  background-color: #1890ff;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.submit-btn:hover {
  background-color: #096dd9;
}

.submit-btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.result-content {
  line-height: 2;
  font-size: 16px;
}

.correct-count {
  color: #52c41a;
  font-weight: 600;
}

.wrong-count {
  color: #f5222d;
  font-weight: 600;
}

.score {
  color: #1890ff;
  font-size: 18px;
  font-weight: 600;
}
</style>