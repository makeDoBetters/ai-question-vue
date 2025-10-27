<template>
  <div class="question-card">
    <p class="question-title">{{ question.question }}</p>
    <ul class="options-list">
      <li
        v-for="(option, index) in question.options"
        :key="index"
        :class="{
          'selected': selectedOption === index,
          'correct': isAnswered && index === question.correctAnswerIndex,
          'wrong': isAnswered && selectedOption === index && index!== question.correctAnswerIndex
        }"
        @click="selectOption(index)"
      >
        {{ option }}
      </li>
    </ul>
    <button v-if="!isAnswered" @click="submitAnswer">确认</button>
  </div>
</template>

<script>
export default {
  props: {
    question: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      selectedOption: null,
      isAnswered: false
    };
  },
  methods: {
    selectOption(index) {
      if (!this.isAnswered) {
        this.selectedOption = index;
      }
    },
    submitAnswer() {
      if (this.selectedOption!== null) {
        this.isAnswered = true;
      }
    },
    reset() {
      this.selectedOption = null;
      this.isAnswered = false;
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
}

.options-list {
  list-style: none;
  padding: 0;
  margin: 0;
  flex: 1;
}

.options-list li {
  padding: 6px 0;
  cursor: pointer;
}

.selected {
  background-color: #f0f0f0;
}

.correct {
  background-color: green;
  color: white;
  padding: 2px 4px;
  border-radius: 2px;
}

.wrong {
  background-color: red;
  color: white;
  padding: 2px 4px;
  border-radius: 2px;
}
</style>