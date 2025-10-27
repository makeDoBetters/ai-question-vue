<template>
  <div class="random-question-page">
    <h2 class="page-title">多选题随机练题（共{{ totalQuestions }}道，每题1分，满分50分）</h2>

    <div class="question-grid">
      <MultipleRandomQuestionCard 
        v-for="(question, index) in questions" 
        :key="index" 
        :question="question" 
        :selected-options="selectedOptions[index]"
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
        <p>得分：<span class="score">{{ finalScore }}</span> 分（满分50分）</p>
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
import MultipleRandomQuestionCard from "@/components/MultipleRandomQuestionCard.vue";
import api from "@/api";
import { ElDialog, ElButton, ElMessage } from "element-plus";

export default {
  components: {
    MultipleRandomQuestionCard,
    ElDialog,
    ElButton
  },
  data() {
    return {
      questions: [],
      totalQuestions: 0,
      selectedOptions: [], // 存储每道题的选中选项索引数组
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
        const response = await api.get(`${backendUrl}/multiple-choice/questions/random`);
        this.questions = response.data.questions;
        this.totalQuestions = this.questions.length;
        // 初始化选中状态和提交状态（每个元素为数组，存储选中的选项索引）
        this.selectedOptions = Array.from({ length: this.totalQuestions }, () => []);
        this.isAnswered = new Array(this.totalQuestions).fill(false);
      } catch (error) {
        console.error("获取随机多选题失败:", error);
      }
    },
    // 处理选项选择（支持多选）
    handleSelectOption(index, option) {
      if (!this.isAnswered[index]) {
        const current = this.selectedOptions[index];
        if (current.includes(option)) {
          // 取消选中
          this.selectedOptions[index] = current.filter(i => i!== option);
        } else {
          // 选中并排序（确保与正确答案的顺序无关）
          this.selectedOptions[index] = [...current, option].sort((a, b) => a - b);
        }
      }
    },
    // 处理单题提交
    handleSubmitAnswer(index) {
      if (this.selectedOptions[index].length > 0) {
        this.isAnswered[index] = true;
      } else {
        ElMessage.warning(`第${index + 1}题请先选择选项再提交！`);
      }
    },
    // 提交所有答案并计算得分
    handleSubmitAll() {
      this.correctCount = this.questions.reduce((count, question, index) => {
        // 正确答案与选中答案排序后比较（确保集合完全一致）
        const correctSorted = [...question.correctAnswerIndices].sort((a, b) => a - b);
        const selectedSorted = [...this.selectedOptions[index]].sort((a, b) => a - b);
        return JSON.stringify(correctSorted) === JSON.stringify(selectedSorted) 
         ? count + 1 
          : count;
      }, 0);
      this.wrongCount = this.totalQuestions - this.correctCount;
      this.finalScore = this.correctCount * 1; // 每题1分
      this.dialogVisible = true;
    },
    // 重新获取随机题
    resetAllQuestions() {
      this.dialogVisible = false;
      this.fetchRandomQuestions();
    }
  }
};
</script>

<style scoped>
.random-question-page {
  padding: 20px;
}

.page-title {
  text-align: center;
  margin-bottom: 20px;
  color: #333;
}

/* 2列网格（多选内容较多，减少列数） */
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