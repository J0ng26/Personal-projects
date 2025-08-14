<template>
  <v-container class="pa-0 ma-0" fluid>
    <v-responsive>
      <!-- App Bar -->
     <!-- App Bar -->
      <v-app-bar color="white" class="fixed-nav">
        <v-row class="align-center w-100">

          <!-- Logo: Aligned Left -->
          <v-col cols="5" md="2" class="d-flex align-center">
            <v-img src="@/assets/goodlife-logos.png" alt="Logo"  height="70"   width="60" contain ></v-img>
          </v-col>

          <!-- Mobile Menu Icon: Aligned Right, Visible Only on Mobile -->
          <v-col cols="6" md="9" class="d-flex justify-end d-lg-none">
            <v-btn icon @click.stop="drawer = !drawer">
              <v-icon size="40">mdi-menu</v-icon>
            </v-btn>
          </v-col>

          <!-- Desktop Navigation -->
          <v-col cols="12" md="9" class="d-none d-lg-flex justify-end align-center">
            <v-hover
              v-for="(item, i) in navLinks"
              :key="i"
              v-slot="{ isHovering, props }"
              open-delay="100"
            >
              <router-link
                v-bind="props"
                :to="item.to"
                class="mx-4"
                :style="{
                  color: isHovering ? 'blue' : 'black',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease'
                }"
              >
                {{ item.label }}
              </router-link>
            </v-hover>
          </v-col>
        </v-row>
      </v-app-bar>

      <!-- Drawer Menu -->
      <v-navigation-drawer v-model="drawer" temporary location="right" class="d-lg-none" color="#1A2332">
        <v-list>
          <v-list-item v-for="(item, i) in navLinks" :key="i" :to="item.to" @click="drawer = false">
            <v-list-item-title style="font-size: 18px">{{ item.label }}</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-navigation-drawer>


   <div id="home" style="position: relative; height: 100vh; overflow: hidden">
  <!-- Background Image -->
  <v-img
    src="@/assets/banner-images/printing-machine.jpeg"
    cover
    height="100%"
    width="100%"
    class="position-absolute"
    style="z-index: 1"
  ></v-img>

  <!-- Dark Overlay -->
  <div
    class="position-absolute"
    style="background-color: rgba(255, 255, 255, 0.7); height: 100%; width: 100%; z-index: 2"
  ></div>

  <!-- Centered Content -->
  <v-container
    class="d-flex align-center justify-center text-center"
    style="position: relative; z-index: 3; height: 100vh"
  >
    <v-row justify="center" data-aos="slide-up">
      <v-col cols="12">
        <h2
    class="font-weight-bold"
    style="
      font-family: Arial;
      text-shadow: 2px 2px 5px rgba(0,0,0,0.1);
      font-size: clamp(40px, 6vw, 70px);
      color: black;
    "
  >
    High-Quality Custom Printing Solutions for All Your Business Needs
  </h2>
      </v-col>
    </v-row>
  </v-container>
</div>


      <div id="services">
        <!-- Title Section -->
        <v-container>
          <v-row>
              <v-col cols="12" md="12" sm="12" lg="12">
                <div
                  class="d-flex flex-column align-center"
                  style="z-index: 30"
                >
                  <h1
                    data-aos="slide-right"
                    class="text-h2 font-weight-bold"
                    style="
                      padding-top: 200px;
                      text-transform: capitalize;
                      font-weight: 700;
                      color: black;
                      font-family: Arial;
                    "
                  >
                    OUR SERVICES
                  </h1>

                  <div
                    class="padding-wrapper-about mt-10"
                    style="max-width: 850px"
                  >
                    <p
                      data-aos="slide-up"
                      class="text-lg-h6 text-sm-h5"
                      style="
                        font-family: Arial, Helvetica, sans-serif;
                        font-size: 20px;
                        color: black;
                        text-align: justify;
                        padding-bottom: 50px;
                      "
                    >
                      Premium printing solutions for businesses and individuals. From business cards to 
                      large format displays, we deliver exceptional quality with lightning-fast turnaround times.
                    </p>
                  </div>
                </div>
              </v-col>
            </v-row>


      <v-row data-aos="fade-up" dense justify="center">
            <!-- LOW PRICES Card -->
            <v-col cols="12" sm="6" md="4" lg="4">
              <v-card
                elevation="3"
                class="d-flex flex-column align-center h-100"
                :style="{
                  textAlign: 'center',
                  paddingTop: '30px',
                  paddingBottom: '30px',
                  backgroundColor: 'white',
                }"
              >
                <v-card-item>
                  <div class="d-flex justify-center mb-2">
                    <v-img
                      :width="70"
                      :height="75"
                      src="@/assets/services/gift.png"
                    />
                  </div>
                  <v-card-title
                    class="text-sm-h5 text-lg-h6"
                    style="font-size: 18px; color: black"
                  >
                  PERSONALIZED GIFTS
                  </v-card-title>
                  <v-card-text
                    class="text-md-6 text-lg-h6 text-sm-h5"
                    style="font-size: 16px; color: black"
                  >
                   Create unforgettable gifts with custom mugs, shirts, and more.
                  </v-card-text>
                </v-card-item>
              </v-card>
            </v-col>

            <!-- HIGH QUALITY Card -->
            <v-col cols="12" sm="6" md="4" lg="4">
              <v-card
                elevation="3"
                class="d-flex flex-column align-center h-100"
                :style="{
                  textAlign: 'center',
                  paddingTop: '30px',
                  paddingBottom: '30px',
                  backgroundColor: 'white',
                }"
              >
                <v-card-item>
                  <div class="d-flex justify-center mb-2">
                    <v-img :width="70" :height="70" src="@/assets/services/marketing.png" />
                  </div>
                  <v-card-title
                     class="text-sm-h5 text-lg-h6"
                    style="font-size: 18px; color: black"
                  >
                    EVENT & MARKETING MATERIALS
                  </v-card-title>
                  <v-card-text
                    class="text-md-6 text-lg-h6 text-sm-h5"
                    style="font-size: 16px; color: black"
                  >
                   Flyers, banners, roll-ups, and more perfect for events and sales.
                  </v-card-text>
                </v-card-item>
              </v-card>
            </v-col>

            <!-- SPEED Card -->
            <v-col cols="12" sm="6" md="4" lg="4">
              <v-card
                elevation="3"
                class="d-flex flex-column align-center h-100"
                :style="{
                  textAlign: 'center',
                  paddingTop: '30px',
                  paddingBottom: '30px',
                  backgroundColor: 'white',
                }"
              >
                <v-card-item>
                  <div class="d-flex justify-center mb-2">
                    <v-img :width="65" :height="65" src="@/assets/services/paper.png" />
                  </div>
                  <v-card-title
                     class="text-sm-h5 text-lg-h6"
                    style="font-size: 18px; color: black"
                  >
                   SCHOOL & OFFICE SUPPLIES
                  </v-card-title>
                  <v-card-text
                    class="text-md-6 text-lg-h6 text-sm-h5"
                    style="font-size: 16px; color: black"
                  >
                    Notebooks, folders, IDs, and more all printed to suit your needs.
                  </v-card-text>
                </v-card-item>
              </v-card>
            </v-col>
          </v-row>
        </v-container>
      </div>


      <!-- LOVED BY OUR CLIENTS  -->
      <div
        id="features"
        style="padding-bottom: 100px;"
      >
        <div style="padding-bottom: 70px">
    <!-- Heading -->
    <v-row>
              <v-col cols="12" md="12" sm="12" lg="12">
                <div
                  class="d-flex flex-column align-center"
                  style="z-index: 30"
                >
                  <h1
                    data-aos="slide-right"
                    class="text-h2 font-weight-bold"
                    style="
                      padding-top: 200px;
                      text-transform: capitalize;
                      font-weight: 700;
                      color: black;
                      font-family: Arial;
                    "
                  >
                   SERVICES WE OFFER 
                  </h1>
                </div>
              </v-col>
            </v-row>
  </div>

        <v-row aligns="center" class="fill-height" justify="center">
          <template v-for="(item, i) in paginatedItems" :key="i">
            <v-col cols="12" md="5">
              <v-hover v-slot="{ isHovering, props }">
                <v-card
                  :ref="el => cardRefs[i] = el"
                  class="custom-hover-card"
                  :class="{ 'on-hover': isHovering }"
                  :elevation="isHovering ? 12 : 2"
                  v-bind="props"
                >
                  <v-img
                    :src="item.img"
                    :height="item.height"
                    cover
                    class="image-zoom"
                    :class="{ 'zoom-on-hover': isHovering }"
                  >
                  </v-img>
                  <v-card-text class="pt-6">
                    <div class="font-weight-light text-grey text-h6 mb-2">
                      {{ item.title }}
                    </div>
                    <h3 class="text-h4 font-weight-light text-orange mb-2">
                      {{ item.text }}
                    </h3>
                    <div class="font-weight-light text-h6 mb-2">
                      {{ item.subtext }}
                    </div>

                    <div class="d-flex justify-center">

                      <v-dialog max-width="600">
                        <template v-slot:activator="{ props: activatorProps }">
                         <v-btn
  color="blue"
  variant="flat"
  @click="$router.push({ name: 'Examples', params: { id: item.id }, query: { page: currentPage, card: i } })"
>
  View More
</v-btn>
                        </template>

                      </v-dialog>
                    </div>
                  </v-card-text>
                </v-card>
              </v-hover>
            </v-col>
          </template>
        </v-row>

        <v-container class="mt-8 d-flex justify-center">
  <v-pagination
    v-model="currentPage"
    :length="totalPages"
    circle
    color="blue"
    size="large"
  />
</v-container>
      </div>

        <!-- Footer Section -->
<v-main
  class="py-5"
  style="background-color: #333333; color: #fffe; padding-top: 25px"
>
  <div style="border-radius: 0% 0% 33% 68% / 52% 68% 0% 0%; padding: 30px">
    <v-container>
      <!-- Four Columns With Vertical Dividers -->
      <v-row class="text-left">
        <!-- Address -->
        <v-col
          cols="12"
          md="3"
          class="pr-4 border-md-end"
          style="border-color: #ffffff44;"
        >
          <h5 class="d-flex align-center mb-2" style="font-size: 15px">
            <v-icon class="mr-2">mdi-map-marker</v-icon>
            Address
          </h5>
          <p class="text-body-4">
            GL BUILDING, Waga St. Mabini Extension,<br />
          San Miguel, Digos, Philippines,  (8002)
          </p>
        </v-col>

        <!-- Contact -->
        <v-col
          cols="12"
          md="3"
          class="px-4 border-md-end"
          style="border-color: #ffffff44;"
        >
          <h5 class="d-flex align-center mb-2" style="font-size: 15px">
            <v-icon class="mr-2">mdi-card-account-phone</v-icon>
            Contact
          </h5>
          <p class="text-body-4">
            +63-977-318-0334
          </p>
        </v-col>

        <!-- Office Hours -->
        <v-col
          cols="12"
          md="3"
          class="px-4 border-md-end"
          style="border-color: #ffffff44;"
        >
          <h5 class="d-flex align-center mb-2" style="font-size: 15px">
            <v-icon class="mr-2">mdi-clock-time-eight-outline</v-icon>
            Office Hours
          </h5>
          <p class="text-body-4">
            9:00 AM - 6:00 PM<br />
            (Monday - Saturday)
          </p>
        </v-col>

        <!-- Goodlife Page -->
        <v-col cols="12" md="3" class="pl-4">
  <h5 class="mb-2" style="font-size: 15px">
    Goodlife Printing Page
  </h5>
  <p class="text-body-4">
    Like our page and stay informed<br />
    about the latest printing services!
  </p>
  <div class="d-flex mt-2" style="gap: 12px">
    <v-tooltip text="Visit our Facebook page" location="top">
      <template #activator="{ props }">
        <v-btn
          v-bind="props"
          icon
          color="blue-darken-2"
          href="https://www.facebook.com/people/Goodlife-Printing-Press/100083176759872/?sk=videos"    
          target="_blank"
          variant="text"
          elevation="0"
        >
          <v-icon size="30">mdi-facebook</v-icon>
        </v-btn>
      </template>
    </v-tooltip>
  </div>
</v-col>

      </v-row>

      <!-- Divider -->
      <v-divider class="my-6" color="#ffffff55"></v-divider>

      <!-- Footer Bottom -->
      <v-row justify="center">
        <v-col cols="12" class="text-center text-caption" style="color: #ccc;">
          © 2025 Goodlife Printing Press. All rights reserved.
        </v-col>
      </v-row>
    </v-container>
  </div>
</v-main>
    </v-responsive>
  </v-container>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import pvc from "@/assets/pvc-ids/pvc-id.png";
import tickets from "@/assets/ticket-event/ticket.png";
import magnet from "@/assets/magnets/ref.png";
import poster from "@/assets/calendars/poster-calendar.png";
import risograph from "@/assets/riso-form/risograph.png";
import tarp from "@/assets/tarp-print/tarpauline.png";
import bookletsss from "@/assets/booklet-cover/booklet.jpeg";
import plaque from "@/assets/acrylic-plaq/acrylic.png";
import lan from "@/assets/id-lanyards/lanyards.png";
import Sintraa from "@/assets/sintra/sintra.png";
import subli from "@/assets/sublimation/sublimations.png";
import mugss from "@/assets/mugss/mugsss.png";
import flye from "@/assets/flyerss/flyeers.png";
import cal from "@/assets/calling-cards/calling.png";
import rece from "@/assets/receipts/receiptsss.png";
import AOS from "aos";
import "aos/dist/aos.css";
import { nextTick } from 'vue';

const route = useRoute()
const scrolling = ref(false);
const drawer = ref(false);
const cardRefs = ref([]);

const items = ref([
  {
    id: "posters", // Add this
    img: poster,
    title: "Posters",
    text: "High-quality prints",
    subtext: "Perfect for promotions",
    
  },
  {
    id: "pvcs",
    img: pvc,
    title: "PVC IDs",
    text: "Durable & professional",
    subtext: "Secure identification",
  },
  {
    id: "booklets",
    img: bookletsss,
    title: "Booklets",
    text: "Compact & informative",
    subtext: "Ideal for events",

  },
  {
    id: "ticket",
    img: tickets,
    title: "Event Tickets",
    text: "Stylish & organized",
    subtext: "For all occasions",
  },
  {
    id: "magnet",
    img: magnet,
    title: "Magnets",
    text: "Strong hold",
    subtext: "Perfect for fridges & boards",
  },
  {
    id: "formss",
    img: risograph,
    title: "Risograph Prints",
    text: "Unique textures",
    subtext: "Artistic and bold",
  },
  {
    id: "tarpaulinss",
    img: tarp,
    title: "Tarpaulins",
    text: "Large-format prints",
    subtext: "Weather-resistant banners",
  },
  {
    id: "plaques",
    img: plaque,
    title: "Acrylics",
    text: "Premium acrylic plaques",
    subtext: "Sleek, durable, and customizable",
  },
  {
    id: "ID-lanyard",
    img: lan,
    title: "ID Lanyards",
    text: "Custom printed lanyards",
    subtext: "Durable, professional, and perfect for events or daily use",
  },
  {
    id: "SINTRA",
    img: Sintraa,
    title: "Sintra Board Prints",
    text: "Lightweight yet rigid signage",
    subtext: "Perfect for indoor displays and long-lasting presentations"
  },
   {
    id: "SUBLIMATION",
    img: subli,
    title: "Sublimation Printing",
    text: "High-quality full-color prints",
    subtext: "Ideal for shirts"
  },
  {
    id: "Mugs",
    img: mugss,
    title: "Durable and vibrant designs",
    text: "High-quality full-color prints",
    subtext: "Perfect for gifts, souvenirs, or corporate giveaways"
  },
  {
     id: "Flyers",
     img: flye,
     title: "Flyer Printing",
     text: "High-quality promotional flyers",
     subtext: "Perfect for marketing events, businesses, and campaigns"
  },
  {
  id: "CallingCards",
  img: cal,
  title: "Calling Card Printing",
  text: "Professional and compact cards",
  subtext: "Ideal for networking, branding, and client connections"
  },

  {
  id: "Receipts",
  img: rece,
  title: "Receipt Printing",
  text: "Clear and reliable transaction records",
  subtext: "Perfect for sales, services, and documentation"
}
]);

const currentPage = ref(1)
const itemsPerPage = 4  

const paginatedItems = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return items.value.slice(start, end)
})

const totalPages = computed(() => Math.ceil(items.value.length / itemsPerPage))

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
]

onMounted(() => {

  if (route.query.page) {
    currentPage.value = Number(route.query.page)
   nextTick(() => {
      if (route.query.card) {
        const cardRef = 'card-' + route.query.card
        const cardEl = document.querySelector(`[ref='${cardRef}']`)
        if (cardEl) {
          cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
      }
    })
  }
  const savedPage = sessionStorage.getItem('servicesPage')
  if (savedPage) {
    currentPage.value = parseInt(savedPage)
    sessionStorage.removeItem('servicesPage') // Clear after using
  }

  AOS.init({
    duration: 1000,
    once: false, // Change to false for re-trigger on scroll or if true only animate once on scroll 
  });
});

watch(route, () => {
  nextTick(() => {
    AOS.refreshHard();
  });
});


function onScroll() {
  scrolling.value = window.scrollY > 50;
}

</script>

<style>

[data-aos] {
  will-change: transform, opacity;
}

.custom-hover-card {
  transition: opacity 0.4s ease-in-out;
}

.custom-hover-card:not(.on-hover) {
  opacity: 0.6;
}

.image-zoom {
  transition: transform 0.4s ease;
}

.zoom-on-hover {
  transform: scale(1.02);
}

.custom-hover-card {
  overflow: hidden;
}

</style>
