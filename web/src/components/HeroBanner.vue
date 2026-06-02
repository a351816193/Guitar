<template>
  <section class="hero-banner panel">
    <div class="hero-banner__copy">
      <p class="eyebrow">接口驱动前端</p>
      <h1>课程目录走章节接口，详细内容按需加载，页面结构保持流畅切换</h1>
      <p class="hero-banner__summary">{{ course.tagline }}</p>
      <div class="hero-banner__stats">
        <article class="stat-card" v-for="item in course.stats" :key="item.label">
          <strong>{{ item.value }}</strong>
          <span>{{ item.label }}</span>
        </article>
      </div>
      <div class="hero-banner__brief">
        <div>
          <span>当前路径</span>
          <strong>{{ currentChapterTitle }}</strong>
          <p>{{ currentChapterOutcome }}</p>
        </div>
        <button
          class="hero-banner__brief-action"
          type="button"
          :disabled="!currentChapterFirstLessonId"
          @click="$emit('select-lesson', currentChapterFirstLessonId)"
        >
          继续练习
        </button>
      </div>
    </div>

    <div class="hero-banner__stage">
      <button
        v-for="chapter in chapters"
        :key="chapter.id"
        class="chapter-ribbon"
        :class="{ 'is-active': currentChapterId === chapter.id }"
        :style="chapterStyle(chapter)"
        type="button"
        @click="$emit('select-lesson', chapter.lessons[0].id)"
      >
        <span class="chapter-ribbon__index">第 {{ chapter.id }} 章</span>
        <strong>{{ chapter.title }}</strong>
        <small>{{ chapter.outcome }}</small>
        <span class="chapter-ribbon__progress">{{ chapter.progress }}%</span>
      </button>
    </div>
  </section>
</template>

<script>
export default {
  name: "HeroBanner",
  props: {
    course: {
      type: Object,
      required: true
    },
    chapters: {
      type: Array,
      required: true
    },
    currentChapterId: {
      type: String,
      required: true
    }
  },
  computed: {
    // 获取首屏当前选中的章节信息。
    currentChapter() {
      return this.chapters.find((chapter) => chapter.id === this.currentChapterId) || this.chapters[0] || {};
    },
    // 展示当前章节标题。
    currentChapterTitle() {
      return this.currentChapter.title || "等待课程加载";
    },
    // 展示当前章节的练习目标。
    currentChapterOutcome() {
      return this.currentChapter.outcome || "从章节地图进入当前练习。";
    },
    // 获取当前章节第一个课时的编号。
    currentChapterFirstLessonId() {
      const lessons = Array.isArray(this.currentChapter.lessons) ? this.currentChapter.lessons : [];
      return lessons[0] ? lessons[0].id : "";
    }
  },
  methods: {
    chapterStyle(chapter) {
      return {
        "--chapter-accent": chapter.accent
      };
    }
  }
};
</script>
