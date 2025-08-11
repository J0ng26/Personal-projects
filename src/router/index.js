import { createRouter, createWebHistory } from "vue-router";
import Home from "@/views/Home.vue";
import About from "@/views/About.vue";
import Services from "@/views/Services.vue";
import Contact from "@/views/Contact.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/about",
    name: "About",
    component: About,
  },
  {
    path: "/services",
    name: "Services",
    component: Services,
    // Add meta to preserve state
    meta: { 
      preserveState: true
    }
  },
  {
    path: "/contact",
    name: "Contact",
    component: Contact,
  },

  {
  path: '/examples/:id',
  name: 'Examples',
  component: () => import('@/views/ExamplesView.vue'), // Create this file
  props: true
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  
  // Add scrollBehavior
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    }

    // Only scroll to top if not returning to Services
    if (from.name !== 'Examples' || to.name !== 'Services') {
      return { top: 0 }
    }
  }
});


export default router;
