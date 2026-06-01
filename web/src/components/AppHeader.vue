<template>
  <header class="topbar panel">
    <div class="brand">
      <div class="brand-mark" aria-hidden="true"></div>
    <div class="brand-copy">
        <strong>{{ course.productName }}</strong>
      </div>
    </div>

    <nav class="top-nav" aria-label="主导航">
      <button class="top-nav__item is-active" type="button">课程地图</button>
      <button class="top-nav__item" type="button">学习工作台</button>
      <button class="top-nav__item" type="button">歌曲实战</button>
      <button class="top-nav__item" type="button">成长档案</button>
    </nav>

    <div class="topbar-meta">
      <div class="meta-chip">
        <span>课程总数</span>
        <strong>{{ lessonCount }} 节</strong>
      </div>
      <div class="meta-chip meta-chip--accent">
        <span>当前课程</span>
        <strong>{{ currentLesson.id }} {{ currentLesson.title }}</strong>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: "AppHeader",
  props: {
    course: {
      type: Object,
      required: true
    },
    lessonCount: {
      type: Number,
      required: true
    },
    currentLesson: {
      type: Object,
      required: true
    }
  }
};
</script>
