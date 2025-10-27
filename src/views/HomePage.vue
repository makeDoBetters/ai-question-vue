<template>
  <div class="home-container">
    <!-- 上部菜单区域（占比1/10） -->
    <div class="menu-container">
      <!-- 单选题菜单 -->
      <div class="menu-item">
        <div class="menu-title" @click="toggleMenu('single')">
          <span>单选题</span>
          <span class="arrow">{{ isOpen.single? '▼' : '►' }}</span>
        </div>
        <div class="submenu" v-if="isOpen.single">
          <div class="submenu-item" @click="navigate('/single/recite')">顺序背题</div>
          <div class="submenu-item" @click="navigate('/single/answer')">顺序练题</div>
          <div class="submenu-item" @click="navigate('/single/random')">随机练题</div> <!-- 新增 -->
        </div>
      </div>

      <!-- 多选题菜单 -->
      <div class="menu-item">
        <div class="menu-title" @click="toggleMenu('multiple')">
          <span>多选题</span>
          <span class="arrow">{{ isOpen.multiple? '▼' : '►' }}</span>
        </div>
        <div class="submenu" v-if="isOpen.multiple">
          <div class="submenu-item" @click="navigate('/multiple/recite')">顺序背题</div>
          <div class="submenu-item" @click="navigate('/multiple/answer')">顺序练题</div>
          <div class="submenu-item" @click="navigate('/multiple/random')">随机练题</div>
        </div>
      </div>

       <!-- 简答题菜单（直接跳转） -->
      <div class="menu-item">
        <div class="menu-title" @click="navigate('/essay/recite')">
          <span>简答题</span>
          <span class="arrow">►</span> <!-- 无二级菜单，点击直接跳转 -->
        </div>
      </div>
    </div>

    <!-- 新增：版权信息 -->
    <div class="copyright">
      贡献者：研发中心冯吉荣
    </div>

    <!-- 下部展示区域（占比9/10） -->
    <div class="content-container">
      <router-view /> <!-- 子页面在这里渲染 -->
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      // 控制菜单展开状态
      isOpen: {
        single: false,
        multiple: false,
        essay: false
      }
    };
  },
  methods: {
    // 切换菜单展开/折叠
    toggleMenu(type) {
      this.isOpen[type] =!this.isOpen[type];
      // 关闭其他菜单（可选，避免多个菜单同时展开）
      Object.keys(this.isOpen).forEach(key => {
        if (key!== type) this.isOpen[key] = false;
      });
    },
    // 路由跳转
    navigate(path) {
      this.$router.push(path);
    }
  }
};
</script>

<style scoped>
.home-container {
  display: flex;
  flex-direction: column;
  height: 100vh; /* 占满整个视口高度 */
}

/* 上部菜单区域（1/10高度） */
.menu-container {
  flex: 0.5; /* 占1份 */
  background-color: #f5f5f5;
  padding: 10px 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  gap: 30px; /* 菜单间距 */
  align-items: center;
}

.menu-item {
  position: relative; /* 用于二级菜单定位 */
}

.menu-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  color: #333;
  padding: 5px 10px;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.menu-title:hover {
  background-color: #e0e0e0;
}

.arrow {
  font-size: 12px;
  transition: transform 0.2s;
}

/* 二级菜单样式 */
.submenu {
  position: absolute;
  top: 100%;
  left: 0;
  background-color: white;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  padding: 5px 0;
  min-width: 120px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  z-index: 100;
}

.submenu-item {
  padding: 8px 16px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.submenu-item:hover {
  background-color: #f0f0f0;
}

/* 下部展示区域（9/10高度） */
.content-container {
  flex: 9.5; /* 占9份 */
  overflow: auto; /* 内容超出时滚动 */
  padding: 20px;
}
.copyright {
  text-align: right; /* 文本右对齐 */
  margin: 20px 20px 0 0; /* 右边距20px，顶部距20px */
  color: #666;
  font-size: 14px;
}
</style>