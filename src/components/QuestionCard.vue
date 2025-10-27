<template>
  <div class="question-card">
    <p>{{ question.question }}</p>
    <ul>
      <li v-for="(option, index) in question.options" :key="index" :class="{ 'correct-answer': index === question.correctAnswerIndex }">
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
      required: true
    }
  }
};
</script>

<style scoped>
.question-card {
  border: 1px solid #ccc;
  padding: 10px;
  margin: 10px;
}

.correct-answer {
  background-color: green;
  color: white;
}
</style>