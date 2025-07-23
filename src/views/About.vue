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

      <div>
       <!-- Banner Section -->
      <div id="home" style="position: relative; height: 100vh; overflow: hidden">
        <v-img  src="@/assets/banner-images/services-banner.jpeg" cover height="100%" width="100%" class="position-absolute" style="z-index: 1" />
        <div class="position-absolute" style="background-color: rgba(255,255,255,0.7); height: 100%; width: 100%; z-index: 2" ></div>
        <v-container class="d-flex align-center justify-center text-center" style="position: relative; z-index: 3; height: 100vh">
          <v-row justify="center" data-aos="slide-up">
            <v-col cols="12">
              <h2 class="font-weight-bold" style="font-size: clamp(40px, 6vw, 70px); color: black;"> Learn More About Our Journey, Values, and Commitment to Quality Printing</h2>
            </v-col>
          </v-row>
        </v-container>
      </div>
        <!-- ABOUT US SECTION -->
        <v-main 
         style="
            font-size: 25px;
            border-radius: 9% 0% 10% 10% / 0% 10% 0% 0%;
            padding-top: 200px;
            padding: 20px;
          "      
          >
            <!-- Title Section -->
          <div>
            <v-row>
              <v-col cols="12" md="12" sm="12" lg="12">
                <div
                  class="d-flex flex-column align-center pt-16"
                  style="z-index: 30"
                >
                  <h1
                   data-aos="slide-right"
                    class="text-h2 font-weight-bold"
                    style="
                      text-transform: capitalize;
                      font-weight: 700;
                      color: black;
                      font-family: Arial;
                    "
                  >
                    ABOUT US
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
                      "
                    >
                      At GL Printing press, we turn ideas into impact with
                      high-quality, custom printing. From business cards to
                      banners, our expert team blends advanced tech and sharp
                      design to deliver standout results fast, affordable, and
                      reliable. We’re not just about ink on paper — we’re about
                      helping your brand shine. Let’s create something great
                      together.
                    </p>
                  </div>
                </div>
              </v-col>
            </v-row>
          </div>

          <div  style="padding-top: 150px;">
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
                      padding-top: 90px;
                      text-transform: capitalize;
                      font-weight: 700;
                      color: black;
                      font-family: Arial;
                    "
                  >
                   WHAT DRIVE US FORWARD
                  </h1>

                  <div
                     data-aos="slide-up"
                    class="padding-wrapper-about mt-10"
                    style="max-width: 850px"
                  >
                    <p
                      class="text-lg-h6 text-sm-h5"
                      style="
                        font-family: Arial, Helvetica, sans-serif;
                        font-size: 20px;
                        color: black;
                        text-align: justify;
                      "
                    >
                     The core principles that guide our decisions and shape our culture
                    </p>
                  </div>
                </div>
              </v-col>
            </v-row>
          <v-row justify="center"  class="my-6" dense>
            <!-- Excellence Card -->
            <v-col data-aos="slide-right" class="mr-md-3 mb-8" cols="12" md="5">
              <v-hover v-slot="{ isHovering, props }">
                <v-card 
                  v-bind="props"
                  elevation="3"
                  class="pa-3 h-md-100"
                  :style="{
                    transform: isHovering ? 'scale(1.03)' : 'scale(1)',
                    transition: 'all 0.3s ease',
                    backgroundColor: '#FFFFFF',
                  }"
                >
                  <div class="d-flex justify-center mb-2">
                    <v-img
                      :width="80"
                      :height="80"
                      aspect-ratio="5"
                      src="@/assets/forward-us/excellent.png"
                    />
                  </div>
                     <h4 class="text-sm-h4 text-md-h5" style="color: black;  text-align: center;">
                    Excellence
                     </h4>
                  <v-card-text class="text-sm-h5 text-md-h6" style="color: black; font-size: 18px">
                    We strive for perfection in every project, delivering solutions that exceed expectations.
                  </v-card-text>
                </v-card>
              </v-hover>
            </v-col>

            <!-- Teamwork Card -->
            <v-col data-aos="slide-left" class="mr-md-3 mb-8" cols="12" md="5">
              <v-hover v-slot="{ isHovering, props }">
                <v-card 
                  v-bind="props"
                  elevation="3"
                  class="pa-4 h-md-100"
                  :style="{
                    transform: isHovering ? 'scale(1.03)' : 'scale(1)',
                    transition: 'all 0.3s ease',
                   backgroundColor: '#FFFFFF',
                  }"
                >
                  <div class="d-flex justify-center mb-2">
                    <v-img
                      :width="80"
                      :height="80"
                      aspect-ratio="5"
                      src="@/assets/forward-us/team-work.png"
                    />
                  </div>
                   <h4 class="text-sm-h4 text-md-h5" style="color: black;  text-align: center;">
                    Teamwork
                     </h4>
                  <v-card-text class="text-sm-h5 text-md-h6" style="color: black; font-size: 18px">
                    Collaboration is at our core, bringing diverse perspectives together for better outcomes.
                  </v-card-text>
                </v-card>
              </v-hover>
            </v-col>

            <!-- Innovation Card -->
            <v-col data-aos="slide-right" class="mr-md-3 mb-8" cols="12" md="5">
              <v-hover v-slot="{ isHovering, props }">
                <v-card 
                  v-bind="props"
                  elevation="3"
                  class="pa-4 h-md-100"
                  :style="{
                    transform: isHovering ? 'scale(1.03)' : 'scale(1)',
                    transition: 'all 0.3s ease',
                 backgroundColor: '#FFFFFF',
                  }"
                >
                  <div class="d-flex justify-center mb-2">
                    <v-img
                      :width="80"
                      :height="80"
                      aspect-ratio="5"
                      src="@/assets/forward-us/innovation.png"
                    />
                  </div>
                  <h4 class="text-sm-h4 text-md-h5" style="color: black;  text-align: center;">
                    Innovation
                     </h4>
                  <v-card-text class="text-sm-h5 text-md-h6" style="color: black; font-size: 18px">
                    We embrace new technologies and creative approaches to solve complex challenges.
                  </v-card-text>
                </v-card>
              </v-hover>
            </v-col>

            <!-- Integrity Card -->
            <v-col data-aos="slide-left" class="mr-md-3 mb-8" cols="12" md="5">
              <v-hover v-slot="{ isHovering, props }">
                <v-card 
                  v-bind="props"
                  elevation="3"
                  class="pa-4 h-md-100"
                  :style="{
                    transform: isHovering ? 'scale(1.03)' : 'scale(1)',
                    transition: 'all 0.3s ease',
                   backgroundColor: '#FFFFFF',
                  }"
                >
                  <div class="d-flex justify-center mb-2">
                    <v-img
                      :width="80"
                      :height="80"
                      aspect-ratio="5"
                      src="@/assets/forward-us/ethical.png"
                    />
                  </div>
                   <h4  class="text-sm-h4 text-md-h5" style="color: black;  text-align: center;">
                    Integrity
                     </h4>
                  <v-card-text class="text-sm-h5 text-md-h6" style="color: black; font-size: 18px">
                   Honest communication and ethical practices guide everything we do.
                  </v-card-text>
                </v-card>
              </v-hover>
            </v-col>
          </v-row>
        </div>
   
      <!-- FEATURES -->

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
                      padding-top: 90px;
                      text-transform: capitalize;
                      font-weight: 700;
                      color: black;
                      font-family: Arial;
                    "
                  >
                  OUR TEAM
                  </h1>

                  <div
                     data-aos="slide-up"
                    class="padding-wrapper-about mt-10"
                    style="max-width: 850px"
                  >
                    <p
                      class="text-lg-h6 text-sm-h5"
                      style="
                        font-family: Arial, Helvetica, sans-serif;
                        font-size: 20px;
                        color: black;
                        text-align: justify;
                      "
                    >
                     visions to life with expertise, creativity, and unwavering dedication to excellence.
                    </p>
                  </div>
                </div>
              </v-col>
            </v-row>
 </v-main>
      </div>
        <!--CARDS SERVICES -->
        <div style=" background-color: #dcdee1; margin: 30px">
          <v-container>
            <v-row justify="center">
              <v-col cols="12" sm="6" md="3">
                <v-hover>
                  <template v-slot:default="{ isHovering, props }">
                    <v-card data-aos="slide-right" v-bind="props" :color="isHovering ? '#FBF8EF' : undefined" style="
                        text-align: center;
                        padding: 20px;
                        border-radius: 20px 20px 20px 20px;
                        height: 100%;
                      ">
                      <v-card-item class="d-flex flex-column align-center justify-center">
                        <v-img :class="{ 'zoom-on-hover': isHovering }" class="image-zoom" width="300" height="300"
                          src="@/assets/done-employee/KATE.png" cover></v-img>
                      </v-card-item>

                      <v-card-text class="text-sm-h6 text-md-subtitle-1">
                        <h2 style="font-size: 28px; ">Kate</h2>
                        <h5 style="font-size: 20px">Manager</h5>
                        <p>Managing Print with Precision and Experience</p>
                      </v-card-text>
                    </v-card>
                  </template>
                </v-hover>
              </v-col>

              <v-col cols="12" sm="6" md="3">
                <v-hover>
                  <template v-slot:default="{ isHovering, props }">
                    <v-card data-aos="slide-right" v-bind="props" :color="isHovering ? '#FBF8EF' : undefined" style="
                        text-align: center;
                        padding: 20px;
                        border-radius: 25px 25px 25px 25px;
                        height: 100%;
                      ">
                      <v-card-item class="d-flex flex-column align-center justify-center">
                        <v-img :class="{ 'zoom-on-hover': isHovering }" class="image-zoom" width="300" height="300"
                          src="@/assets/done-employee/GWEN.png" cover></v-img>
                      </v-card-item>
                      
                      <v-card-text class="text-sm-h6 text-md-subtitle-1">
                        <h2 style="font-size: 28px">Gwen</h2>
                        <h5 style="font-size: 20px">Digital Specialist</h5>
                        <p>Expertise in print, powered by digital innovation</p>
                        <!-- Icon under CEO -->
                      </v-card-text>
                    </v-card>
                  </template>
                </v-hover>
              </v-col>

              <v-col cols="12" sm="6" md="3">
                <v-hover>
                  <template v-slot:default="{ isHovering, props }">
                    <v-card  data-aos="slide-left" v-bind="props" :color="isHovering ? '#FBF8EF' : undefined" style="
                        text-align: center;
                        padding: 20px;
                        border-radius: 25px 25px 25px 25px;
                        height: 100%;
                      ">
                      <v-card-item class="d-flex flex-column align-center justify-center">
                        <v-img :class="{ 'zoom-on-hover': isHovering }" class="image-zoom" width="300" height="300"
                          src="@/assets/done-employee/steven.png" cover></v-img>
                      </v-card-item>
                      <v-card-text class="text-sm-h6 text-md-subtitle-1">
                        <h2 style="font-size: 28px">Steven</h2>
                        <h5 style="font-size: 20px">Graphic Artist</h5>
                        <p>Design with Purpose. Print with Precision.</p>
                        <!-- Icon under CEO -->
                      </v-card-text>
                    </v-card>
                  </template>
                </v-hover>
              </v-col>

              <v-col cols="12" sm="6" md="3">
                <v-hover>
                  <template v-slot:default="{ isHovering, props }">
                    <v-card  data-aos="slide-left" v-bind="props" :color="isHovering ? '#FBF8EF' : undefined" style="
                        text-align: center;
                        padding: 20px;
                        border-radius: 25px 25px 25px 25px;
                        height: 100%;
                      ">
                      <v-card-item class="d-flex flex-column align-center justify-center">
                        <v-img :class="{ 'zoom-on-hover': isHovering }" class="image-zoom" width="300" height="300"
                          src="@/assets/done-employee/CHIRISTINE.png" cover></v-img>
                      </v-card-item>
                      <v-card-text class="text-sm-h6 text-md-subtitle-1">
                        <h2 style="font-size: 28px">Christine</h2>
                        <h5 style="font-size: 20px">Cashier</h5>
                        <p>Reliable Support Behind Every Print</p>

                      </v-card-text>
                    </v-card>
                  </template>
                </v-hover>
              </v-col>
              <v-col cols="12" sm="6" md="3">
                <v-hover>
                  <template v-slot:default="{ isHovering, props }">
                    <v-card  data-aos="slide-up" v-bind="props" :color="isHovering ? '#FBF8EF' : undefined" style="
                        text-align: center;
                        padding: 20px;
                        border-radius: 25px 25px 25px 25px;
                        height: 100%;
                      ">
                      <v-card-item class="d-flex flex-column align-center justify-center">
                        <v-img :class="{ 'zoom-on-hover': isHovering }" class="image-zoom" width="300" height="300"
                          src="@/assets/done-employee/CEDRICK.png" cover></v-img>
                      </v-card-item>
                      <v-card-text class="text-sm-h6 text-md-subtitle-1">
                        <h2 style="font-size: 28px">Cedrick</h2>
                        <h5 style="font-size: 20px">Job Order</h5>
                        <p>Precision-Driven Print Operations</p>
                      </v-card-text>
                    </v-card>
                  </template>
                </v-hover>
              </v-col>
            </v-row>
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
            GL Printing Press<br />
           Mabini Ext, Digos, Davao del Sur (8002)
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
            GL BUILDING, Waga St. Mabini Extension,<br />
          San Miguel, Digos, Philippines,  (8002)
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
import AOS from "aos";
import "aos/dist/aos.css";

const route = useRoute();
const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
]

onMounted(() => {
  AOS.init({
    duration: 1000,
    once: false, // Change to false for re-trigger on scroll or if true only animate once on scroll 
  });
});

// Re-initialize or refresh AOS when route changes
watch(route, () => {
  nextTick(() => {
    AOS.refreshHard(); // Better than .refresh() in dynamic content
  });
});

const drawer = ref(false);

</script>

<style>
[data-aos] {
  will-change: transform, opacity;
}

</style>
