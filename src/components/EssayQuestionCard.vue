<template>
  <div class="essay-card">
    <!-- 题目区域（上2份） -->
    <div class="question-area">
      <p class="question-title">{{ question.question }}</p>
    </div>

    <!-- 答案区域（下8份） -->
    <div class="answer-area">
      <p class="answer-content" v-html="formatAnswer(question.answer)"></p>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    question: {
      type: Object,
      required: true,
      validator: (value) => {
        return value.question && value.answer;
      }
    }
  },
  methods: {
    // 格式化答案（处理换行，增强可读性）
    formatAnswer(answer) {
      // 将换行符转换为<br>，使前端渲染时换行
      return answer.replace(/\n/g, '<br>').replace(/\s{2,}/g, '&nbsp;&nbsp;');
    }
  }
};
</script>

<style scoped>
.essay-card {
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  padding: 16px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  height: 100%;
  display: flex;
  flex-direction: column;
}

/* 题目区域（占20%高度） */
.question-area {
  flex: 2;
  border-bottom: 1px dashed #eee;
  margin-bottom: 12px;
}

.question-title {
  font-weight: 600;
  margin: 0;
  line-height: 1.5;
}

/* 答案区域（占80%高度） */
.answer-area {
  flex: 8;
  overflow: auto; /* 答案过长时滚动 */
}

.answer-content {
  margin: 0;
  line-height: 1.8;
  text-align: left; /* 左对齐 */
  color: #333;
  white-space: pre-line; /* 保留换行 */
}
</style>