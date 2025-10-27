<template>
  <div class="question-card">
    <p class="question-title">{{ question.question }}</p>
    <ul class="options-list">
      <li
        v-for="(option, index) in question.options"
        :key="index"
        :class="{
          'selected': isSelected(index),
          'correct': isAnswered && isCorrectAnswer(index),
          'wrong': isAnswered && isSelected(index) &&!isCorrectAnswer(index)
        }"
        @click="toggleSelect(index)"
      >
        <span class="option-letter">{{ String.fromCharCode(65 + index) }}. </span>
        {{ option }}
      </li>
    </ul>
    
    <!-- 提交区域：恢复左下蓝色按钮 + 正确答案显示 -->
    <div class="submit-area">
      <button v-if="!isAnswered" @click="submitAnswer">确认</button>
      <span v-if="isAnswered" class="correct-answer">
        正确答案：{{ getCorrectAnswerLetters() }}
      </span>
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
        return value.question && Array.isArray(value.options) && Array.isArray(value.correctAnswerIndices);
      }
    }
  },
  data() {
    return {
      selectedOptions: [], 
      isAnswered: false 
    };
  },
  methods: {
    toggleSelect(index) {
      if (!this.isAnswered) {
        this.selectedOptions.includes(index)
         ? this.selectedOptions = this.selectedOptions.filter(i => i!== index)
          : this.selectedOptions.push(index);
      }
    },
    isSelected(index) {
      return this.selectedOptions.includes(index);
    },
    isCorrectAnswer(index) {
      return this.question.correctAnswerIndices.includes(index);
    },
    submitAnswer() {
      if (this.selectedOptions.length > 0) {
        this.isAnswered = true;
      }
    },
    reset() {
      this.selectedOptions = [];
      this.isAnswered = false;
    },
    getCorrectAnswerLetters() {
      const sortedIndices = [...this.question.correctAnswerIndices].sort((a, b) => a - b);
      return sortedIndices
       .map(index => String.fromCharCode(65 + index))
       .join('');
    }
  }
};
</script>

<style scoped>
.question-card {
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  padding: 16px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  height: 100%;
  display: flex;
  flex-direction: column;
}

.question-title {
  font-weight: 600;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px dashed #eee;
}

.options-list {
  list-style: none;
  padding: 0;
  margin: 0 0 16px 0;
  flex: 1;
}

.options-list li {
  padding: 8px;
  margin: 4px 0;
  cursor: pointer;
  border-radius: 2px;
  transition: background-color 0.2s;
}

.option-letter {
  font-weight: 600;
  margin-right: 8px;
  color: #666;
}

.selected {
  background-color: #e6f7ff;
  border-left: 3px solid #1890ff;
}

.correct {
  background-color: #f6ffed;
  color: #52c41a;
  border-left: 3px solid #52c41a;
}

.wrong {
  background-color: #fff2f0;
  color: #f5222d;
  border-left: 3px solid #f5222d;
}

/* 提交区域样式：恢复左下蓝色按钮 */
.submit-area {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: auto; /* 保持底部对齐，但按钮左对齐 */
  justify-content: flex-start; /* 按钮左对齐 */
}

button {
  padding: 6px 12px;
  background-color: #1890ff; /* 恢复蓝色 */
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
  align-self: flex-start; /* 左对齐 */
}

button:hover {
  background-color: #096dd9;
}

.correct-answer {
  color: #52c41a;
  font-weight: 500;
  padding: 4px 0;
}
</style>