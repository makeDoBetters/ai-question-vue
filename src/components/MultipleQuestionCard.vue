<template>
  <div class="question-card">
    <p class="question-title">{{ question.question }}</p>
    <ul class="options-list">
      <li
        v-for="(option, index) in question.options"
        :key="index"
        :class="{ 'correct': isCorrect(index) }"
      >
        <!-- 显示选项字母（A、B、C、D...）+ 选项内容 -->
        <span class="option-letter">{{ String.fromCharCode(65 + index) }}. </span>
        {{ option }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  props: {
    question: {
      type: Object,
      required: true,
      // 验证数据格式
      validator: (value) => {
        return value.question && Array.isArray(value.options) && Array.isArray(value.correctAnswerIndices);
      }
    }
  },
  methods: {
    // 判断当前选项是否为正确答案
    isCorrect(index) {
      return this.question.correctAnswerIndices.includes(index);
    },
    // 重置卡片状态（供页面切换时调用）
    reset() {
      // 背题模式无交互状态，此处仅为兼容分页重置逻辑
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
  margin: 0;
  flex: 1;
}

.options-list li {
  padding: 8px 0;
  line-height: 1.5;
}

.option-letter {
  font-weight: 600;
  margin-right: 8px;
  color: #666;
}

/* 正确选项标记（绿色背景） */
.correct {
  background-color: #eaffea;
  color: #28a745;
  padding: 4px 8px;
  border-radius: 2px;
  margin: 4px 0;
  display: inline-block;
  width: 100%;
  box-sizing: border-box;
}
</style>