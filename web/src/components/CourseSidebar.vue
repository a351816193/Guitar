<template>
  <aside class="sidebar panel">
    <div class="sidebar__head">
      <p class="eyebrow">课程导航</p>
      <h2>按章节切换学习内容</h2>
      <p>搜索、筛选、展开章节后，右侧会同步更新详细内容、练习步骤和图文示意。</p>
    </div>

    <label class="search-box" for="lessonSearch">
      <span>搜索课程</span>
      <input
        id="lessonSearch"
        :value="searchQuery"
        type="search"
        placeholder="例如：和弦、扫弦、Capo"
        @input="$emit('update-search', $event.target.value)"
      >
    </label>

    <div class="sidebar__summary">{{ summary }}</div>

    <div v-if="chapters.length" class="course-tree" aria-label="课程树">
      <section
        v-for="chapter in chapters"
        :key="chapter.id"
        class="chapter-card"
        :class="{ 'is-current': currentChapterId === chapter.id }"
        :style="chapterStyle(chapter)"
      >
        <button
          class="chapter-card__toggle"
          type="button"
          :aria-expanded="isChapterOpen(chapter.id)"
          @click="$emit('toggle-chapter', chapter.id)"
        >
          <div>
            <span class="chapter-card__index">第 {{ chapter.id }} 章</span>
            <strong>{{ chapter.title }}</strong>
            <p>{{ chapter.description }}</p>
          </div>
          <span class="chapter-card__caret" :class="{ 'is-open': isChapterOpen(chapter.id) }"></span>
        </button>

        <div v-show="isChapterOpen(chapter.id)" class="lesson-list">
          <button
            v-for="lesson in chapter.lessons"
            :key="lesson.id"
            class="lesson-item"
            :class="{ 'is-active': selectedLessonId === lesson.id }"
            type="button"
            @click="$emit('select-lesson', lesson.id)"
          >
            <span class="lesson-item__id">{{ lesson.id }}</span>
            <span class="lesson-item__copy">
              <strong>{{ lesson.title }}</strong>
              <small>{{ lesson.type }} · {{ lesson.duration }}</small>
            </span>
          </button>
        </div>
      </section>
    </div>

    <div v-else class="empty-state">
      <strong>没有匹配到课程</strong>
      <p>换个关键词试试，例如「节拍器」、「歌曲」、「练习计划」。</p>
    </div>
  </aside>
</template>

<script>
export default {
  name: "CourseSidebar",
  props: {
    chapters: {
      type: Array,
      required: true
    },
    currentChapterId: {
      type: String,
      required: true
    },
    selectedLessonId: {
      type: String,
      required: true
    },
    searchQuery: {
      type: String,
      required: true
    },
    summary: {
      type: String,
      required: true
    },
    openChapters: {
      type: Array,
      required: true
    }
  },
  methods: {
    chapterStyle(chapter) {
      return {
        "--chapter-accent": chapter.accent
      };
    },
    isChapterOpen(chapterId) {
      return this.openChapters.includes(chapterId);
    }
  }
};
</script>
