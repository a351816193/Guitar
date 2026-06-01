import Vue from "vue";
import Router from "vue-router";
import LearningDashboardView from "../views/LearningDashboardView.vue";

Vue.use(Router);

export default new Router({
  mode: "hash",
  routes: [
    {
      path: "/",
      name: "dashboard",
      component: LearningDashboardView
    }
  ]
});
