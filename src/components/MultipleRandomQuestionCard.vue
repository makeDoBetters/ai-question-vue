<template>
  <div class="question-card">
    <p class="question-title">
      {{ questionIndex + 1 }}. {{ question.question }}
    </p>

    <ul class="options-list">
      <li
        v-for="(option, index) in question.options"
        :key="index"
        :class="{
          'selected': isSelected(index),
          'correct': isAnswered && isCorrectAnswer(index),
          'wrong': isAnswered && isSelected(index) &&!isCorrectAnswer(index)
        }"
        @click="handleSelect(index)"
      >
        <span class="option-letter">{{ String.fromCharCode(65 + index) }}. </span>
        {{ option }}
      </li>
    </ul>

    <button 
      class="confirm-btn" 
      :disabled="isAnswered" 
      @click="handleSubmit"
    >
      确认
    </button>
  </div>
</template>

<script>
export default {
  props: {
    question: {
      type: Object,
      required: true,
      validator: (val) => val.question && val.options && Array.isArray(val.correctAnswerIndices)
    },
    selectedOptions: {
      type: Array,
      default: () => []
    },
    isAnswered: {
      type: Boolean,
      default: false
    },
    questionIndex: {
      type: Number,
      required: true
    }
  },
  methods: {
    // 判断选项是否被选中
    isSelected(index) {
      return this.selectedOptions.includes(index);
    },
    // 判断选项是否为正确答案
    isCorrectAnswer(index) {
      return this.question.correctAnswerIndices.includes(index);
    },
    // 选择/取消选择选项
    handleSelect(index) {
      this.$emit("select-option", this.questionIndex, index);
    },
    // 提交当前题答案
    handleSubmit() {
      this.$emit("submit-answer", this.questionIndex);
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
  margin: 0 0 12px 0;
  padding-bottom: 8px;
  border-bottom: 1px dashed #eee;
  line-height: 1.5;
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
  line-height: 1.5;
}

.option-letter {
  font-weight: 600;
  margin-right: 8px;
  color: #666;
}

/* 选中状态 */
.selected {
  background-color: #e6f7ff;
  border-left: 3px solid #1890ff;
}

/* 正确答案（提交后） */
.correct {
  background-color: #f6ffed;
  color: #52c41a;
  border-left: 3px solid #52c41a;
}

/* 错误选择（提交后） */
.wrong {
  background-color: #fff2f0;
  color: #f5222d;
  border-left: 3px solid #f5222d;
}

/* 确认按钮 */
.confirm-btn {
  padding: 6px 12px;
  background-color: #1890ff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  align-self: flex-start;
  transition: background-color 0.2s;
}

.confirm-btn:hover {
  background-color: #096dd9;
}

.confirm-btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>