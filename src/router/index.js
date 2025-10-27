import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import QuestionPage from '../views/QuestionPage.vue' // 背题页面
import AnswerQuestionPage from '../views/AnswerQusetionPage.vue' // 答题页面
import MultipleQuestionPage from '../views/MultipleQuestionPage.vue' // 多选背题页面
import MultipleAnswerQuestionPage from '../views/MultipleAnswerQuestionPage.vue' // 多选答题页面
import EssayQuestionPage from '../views/EssayQuestionPage.vue' // 多选答题页面
import RandomQuestionPage from '../views/RandomQuestionPage.vue' // 多选答题页面
import MultipleRandomQuestionPage from '../views/MultipleRandomQuestionPage.vue' // 多选答题页面

const routes = [
  {
    path: '/',
    component: HomePage, // 首页作为父组件
    children: [
      // 单选题-背题
      {
        path: '/single/recite',
        component: QuestionPage
      },
      // 单选题-答题
      {
        path: '/single/answer',
        component: AnswerQuestionPage
      },
      // 后续可添加多选题、简答题的子路由
      // 新增路由规则
      {
        path: '/multiple/recite',
        component: MultipleQuestionPage
      },
          // 新增路由规则
      {
        path: '/multiple/answer',
        component: MultipleAnswerQuestionPage
      },
      // 简答题路由
      { path: '/essay/recite', component: EssayQuestionPage },
      // 随机练题路由
      { path: '/single/random', component: RandomQuestionPage },
      {path: '/multiple/random',component: MultipleRandomQuestionPage}
    ]
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router