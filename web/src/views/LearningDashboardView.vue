<template>
  <div>
    <a class="skip-link" href="#mainContent">跳到主内容</a>

    <div class="app-shell">
      <section v-if="isInitialLoading" class="panel loading-screen" aria-live="polite">
        <div class="loading-screen__spinner" aria-hidden="true"></div>
        <p class="eyebrow">正在加载</p>
        <h1>课程内容同步中</h1>
        <p>正在读取章节目录和首节课程详情，请稍等。</p>
        <div class="loading-skeleton">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </section>

      <template v-else>
        <AppHeader
          :course="course"
          :lesson-count="lessonCount"
          :current-lesson="currentLesson"
        />

        <HeroBanner
          :course="course"
          :chapters="chapters"
          :current-chapter-id="currentChapter ? currentChapter.id : ''"
          @select-lesson="selectLesson"
        />
      </template>

      <div v-if="!isInitialLoading && hasCourseData" class="workspace">
        <CourseSidebar
          :chapters="filteredChapters"
          :current-chapter-id="currentChapter.id"
          :selected-lesson-id="selectedLessonId"
          :search-query="searchQuery"
          :summary="searchSummary"
          :open-chapters="openChapters"
          @update-search="searchQuery = $event"
          @toggle-chapter="toggleChapter"
          @select-lesson="selectLesson"
        />

        <LessonContent
          :current-chapter="currentChapter"
          :current-lesson="currentLesson"
          :illustration="currentIllustration"
          :flat-lessons="flatLessons"
          :lesson-status="lessonStatus"
          :lesson-status-error="Boolean(lessonError)"
          @select-lesson="selectLesson"
        />

        <RightRail
          :current-chapter="currentChapter"
          :current-lesson="currentLesson"
          :today-plan="todayPlan"
          :quick-resources="quickResources"
        />
      </div>

      <section v-else-if="!isInitialLoading" class="panel status-panel" :class="{ 'status-panel--error': !!loadError }">
        <p class="eyebrow">{{ loadError ? "接口异常" : "正在加载" }}</p>
        <h2>{{ loadError ? "课程数据暂时不可用" : "正在读取课程接口" }}</h2>
        <p>
          {{
            loadError
              ? loadError
              : "前端正在从后端接口获取课程章节和小节详情，请稍等。"
          }}
        </p>
        <div class="status-actions">
          <button class="button-primary" type="button" @click="bootstrapCourse">重新加载</button>
          <span class="status-hint">接口地址：{{ apiBaseUrl }}</span>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import AppHeader from "../components/AppHeader.vue";
import HeroBanner from "../components/HeroBanner.vue";
import CourseSidebar from "../components/CourseSidebar.vue";
import LessonContent from "../components/LessonContent.vue";
import RightRail from "../components/RightRail.vue";
import { fetchCourseHome, fetchLessonDetail, getApiBaseUrl } from "../services/courseApi";
import visualMap from "../utils/lessonVisuals";

const emptyLessonDetail = () => ({
  materials: [],
  visualNotes: [],
  goals: [],
  concepts: [],
  practice: [],
  mistakes: [],
  checkpoint: "",
  assignment: "",
  resources: [],
  coach: ""
});

const fallbackLesson = () => ({
  id: "--",
  title: "课程加载中",
  type: "同步中",
  duration: "--",
  level: "--",
  bpm: "--",
  visual: "guitar-map",
  hook: "",
  summary: "",
  tags: [],
  ...emptyLessonDetail()
});

export default {
  name: "LearningDashboardView",
  components: {
    AppHeader,
    HeroBanner,
    CourseSidebar,
    LessonContent,
    RightRail
  },
  data() {
    return {
      apiBaseUrl: getApiBaseUrl(),
      course: {
        productName: "弦路 · Chord Path",
        tagline: "从后端接口动态加载课程内容",
        stats: [],
        chapters: []
      },
      searchQuery: "",
      selectedLessonId: "",
      openChapters: [],
      lessonDetails: {},
      isCourseLoading: false,
      isLessonLoading: false,
      loadError: "",
      lessonError: "",
      lessonRequestToken: 0,
      hasBootstrapped: false
    };
  },
  created() {
    this.bootstrapCourse();
  },
  computed: {
    chapters() {
      return Array.isArray(this.course.chapters) ? this.course.chapters : [];
    },
    flatLessons() {
      return this.chapters.reduce((items, chapter) => {
        const lessons = (chapter.lessons || []).map((lesson) => ({
          ...lesson,
          chapterId: chapter.id,
          accent: chapter.accent
        }));
        return items.concat(lessons);
      }, []);
    },
    lessonCount() {
      return this.flatLessons.length;
    },
    hasCourseData() {
      return Boolean(this.currentChapter && this.currentLessonSummary);
    },
    isInitialLoading() {
      return !this.loadError && !this.hasBootstrapped;
    },
    filteredChapters() {
      if (!this.searchQuery.trim()) {
        return this.chapters;
      }

      const query = this.searchQuery.trim().toLowerCase();
      return this.chapters
        .map((chapter) => ({
          ...chapter,
          lessons: chapter.lessons.filter((lesson) => this.lessonMatches(lesson, chapter, query))
        }))
        .filter((chapter) => chapter.lessons.length);
    },
    currentChapter() {
      if (!this.chapters.length) {
        return null;
      }

      return this.chapters.find((chapter) =>
        chapter.lessons.some((lesson) => lesson.id === this.selectedLessonId)
      ) || this.chapters[0];
    },
    currentLessonSummary() {
      if (!this.currentChapter || !this.currentChapter.lessons.length) {
        return null;
      }

      return this.currentChapter.lessons.find((lesson) => lesson.id === this.selectedLessonId) || this.currentChapter.lessons[0];
    },
    currentLesson() {
      if (!this.currentLessonSummary) {
        return fallbackLesson();
      }

      return {
        ...this.currentLessonSummary,
        ...emptyLessonDetail(),
        ...(this.lessonDetails[this.currentLessonSummary.id] || {})
      };
    },
    currentIllustration() {
      const visualKey = this.currentLesson ? this.currentLesson.visual : "guitar-map";
      const render = visualMap[visualKey] || visualMap["guitar-map"];
      const accent = this.currentChapter ? this.currentChapter.accent : "#2dd4bf";
      return render(accent);
    },
    todayPlan() {
      return this.currentLesson ? this.currentLesson.practice.slice(0, 3) : [];
    },
    quickResources() {
      if (!this.currentLesson) {
        return [];
      }
      return [...this.currentLesson.materials, ...this.currentLesson.resources].slice(0, 6);
    },
    searchSummary() {
      if (this.isCourseLoading) {
        return "正在同步课程章节和可搜索索引。";
      }
      if (!this.searchQuery.trim()) {
        return `共 ${this.lessonCount} 节课，按阶段组织浏览。`;
      }
      const lessonTotal = this.filteredChapters.reduce((sum, chapter) => sum + chapter.lessons.length, 0);
      return `关键字“${this.searchQuery}”匹配到 ${lessonTotal} 节课。`;
    },
    lessonStatus() {
      if (this.lessonError) {
        return this.lessonError;
      }
      if (this.isLessonLoading) {
        return `正在加载 ${this.selectedLessonId} 的详细内容...`;
      }
      return "";
    }
  },
  methods: {
    lessonMatches(lesson, chapter, query) {
      const haystack = [
        lesson.id,
        lesson.title,
        lesson.summary,
        lesson.type,
        chapter.title,
        chapter.description,
        ...(lesson.tags || []),
        ...(lesson.materials || []),
        ...(lesson.resources || [])
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    },
    async bootstrapCourse() {
      this.isCourseLoading = true;
      this.loadError = "";
      this.hasBootstrapped = false;
      try {
        const payload = await fetchCourseHome();
        const chapters = Array.isArray(payload.chapters) ? payload.chapters : [];
        this.course = {
          productName: payload.productName || "弦路 · Chord Path",
          tagline: payload.tagline || "",
          stats: Array.isArray(payload.stats) ? payload.stats : [],
          chapters
        };
        this.openChapters = chapters.map((chapter) => chapter.id);

        const nextLessonId = this.selectedLessonId || this.getFirstLessonId(chapters);
        if (nextLessonId) {
          await this.selectLesson(nextLessonId, { scroll: false, forceFetch: true });
        }
        this.hasBootstrapped = true;
      } catch (error) {
        this.loadError = error.message || "课程接口请求失败";
      } finally {
        this.isCourseLoading = false;
      }
    },
    getFirstLessonId(chapters) {
      const firstChapter = chapters.find((chapter) => Array.isArray(chapter.lessons) && chapter.lessons.length);
      return firstChapter ? firstChapter.lessons[0].id : "";
    },
    async ensureLessonDetail(lessonId, forceFetch = false) {
      if (!lessonId) {
        return;
      }
      if (this.lessonDetails[lessonId] && !forceFetch) {
        return;
      }

      const token = this.lessonRequestToken + 1;
      this.lessonRequestToken = token;
      this.isLessonLoading = true;
      this.lessonError = "";

      try {
        const detail = await fetchLessonDetail(lessonId);
        this.lessonDetails = {
          ...this.lessonDetails,
          [lessonId]: detail
        };
      } catch (error) {
        if (this.selectedLessonId === lessonId) {
          this.lessonError = error.message || "课程详情加载失败";
        }
      } finally {
        if (this.lessonRequestToken === token) {
          this.isLessonLoading = false;
        }
      }
    },
    toggleChapter(chapterId) {
      if (this.openChapters.includes(chapterId)) {
        this.openChapters = this.openChapters.filter((id) => id !== chapterId);
      } else {
        this.openChapters = [...this.openChapters, chapterId];
      }
    },
    async selectLesson(lessonId, options = {}) {
      this.selectedLessonId = lessonId;
      const chapterId = lessonId.split(".")[0];
      if (!this.openChapters.includes(chapterId)) {
        this.openChapters = [...this.openChapters, chapterId];
      }
      await this.ensureLessonDetail(lessonId, options.forceFetch);
      if (options.scroll === false) {
        return;
      }
      this.$nextTick(() => {
        const main = document.getElementById("mainContent");
        if (main) {
          main.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
  }
};
</script>
