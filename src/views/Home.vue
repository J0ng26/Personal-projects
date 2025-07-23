<template>
  <v-container class="pa-0 ma-0" fluid>
    <v-responsive>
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
        <v-img  src="@/assets/banner-images/home-banner.jpeg" cover height="100%" width="100%" class="position-absolute" style="z-index: 1" />
        <div class="position-absolute" style="background-color: rgba(255,255,255,0.7); height: 100%; width: 100%; z-index: 2" ></div>
        <v-container class="d-flex align-center justify-center text-center" style="position: relative; z-index: 3; height: 100vh">
          <v-row justify="center" data-aos="slide-up">
            <v-col cols="12">
              <h2 class="font-weight-bold" style="font-size: clamp(40px, 6vw, 70px); color: black;">Quality printing for less</h2>
            </v-col>
          </v-row>
        </v-container>
      </div>

        <!-- ABOUT US SECTION -->
        <v-main
          style="
            font-size: 25px;
            border-radius: 9% 0% 10% 10% / 0% 10% 0% 0%;
            padding: 20px;
            padding-top: 100px;
          "
        >
          <!-- Title Section -->
          <div>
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
                      padding-top: 70px;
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
                      class="text-lg-h6 text-sm-h5 "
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
                  <v-row justify="center" class="mt-4"  data-aos="slide-up">
                    <v-col cols="auto">
                      <v-btn color="blue" to="/about" variant="flat" router>
                        Read More
                        <img
                          src="@/assets/right-arrow.png"
                          alt="Arrow"
                          style="width: 15px; height: 15px; margin-left: 8px"
                        />
                      </v-btn>
                    </v-col>
                  </v-row>
                </div>
              </v-col>
            </v-row>
          </div>
          <v-row justify="center" align="stretch" class="my-10">
            <!-- Vision Card -->
            <v-col data-aos="slide-right" class="mr-md-3" cols="12" md="5">
              <v-hover v-slot="{ isHovering, props }">
                <v-card
                  v-bind="props"
                  elevation="3"
                  class="pa-3 h-md-100"
                  :style="{
                    transform: isHovering ? 'scale(1.03)' : 'scale(1)',
                    transition: 'all 0.3  s ease',
                    backgroundColor: '#FFFFFF',
                  }"
                >
                  <div
                    class="fill-height d-flex justify-center align-center text-center"
                  >
                    <div>
                      <h1
                        style="font-family: Arial"
                        class="text-h3 font-weight-bold"
                      >
                        Our Vision
                      </h1>
                      <p
                        class="text-subtitle-1 mt-4 text-sm-h6 text-md-subtitle-1"
                      >
                        GL Printing press Business aims to be a leader in the printing industry, providing high-quality
                         and innovative printing services that exceed our customers' expectations. We envision a future
                          where our business is recognized for our commitment to excellence in customer service, cutting-edge
                          technology, and sustainable practices.
                      </p>
                    </div>
                  </div>
                </v-card>
              </v-hover>
            </v-col>

            <!-- Mission Card -->
            <v-col data-aos="slide-left" class="mr-md-3" cols="12" md="5">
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
                  <div
                    class="fill-height d-flex justify-center align-center text-center"
                  >
                    <div>
                      <h1
                        style="font-family: Arial"
                        class="text-h3 font-weight-bold"
                      >
                        Our Mission
                      </h1>
                      <p
                        class="text-subtitle-1 mt-4 text-sm-h6 text-md-subtitle-1"
                      >
                        GL Printing presses have played a vital role in the development of modern society by allowing 
                        for the dissemination of knowledge and ideas on a mass scale.
                        GL printing press revolutionized the way information was shared and disseminated, enabling 
                        the mass production of books and other printed materials that could be easily distributed to
                       a wider audience.
                      </p>
                    </div>
                  </div>
                </v-card>
              </v-hover>
            </v-col>

            <v-col data-aos="slide-up" class="mr-md-3" cols="12" md="5">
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
                  <div
                    class="fill-height d-flex justify-center align-center text-center"
                  >
                    <div>
                      <h1
                        style="font-family: Arial"
                        class="text-h3 font-weight-bold"
                      >
                        Target Market
                      </h1>
                      <p
                        class="text-subtitle-1 mt-4 text-sm-h6 text-md-subtitle-1"
                      >
                        Government agencies, Small and medium-sized businesses,
                        Schools, colleges, and universities
                      </p>
                    </div>
                  </div>
                </v-card>
              </v-hover>
            </v-col>
          </v-row>

          <v-row justify="center" aligns="center" class="text-center pt-09">
            <v-col cols="12" md="12" lg="12">
              <v-responsive>
                <video controls loop autoplay muted class="video-responsive">
                  <source
                    src="@/assets/jong/GL-Printing.mp4"
                    type="video/mp4"
                  />
                  Your browser does not support the video tag.
                </video>
              </v-responsive>
            </v-col>
          </v-row>

          <!-- best way to gain success section -->
          <div
            class="base-container"
            style="
              width: 100%;
              padding-top: 70px;
              display: flex;
              flex-direction: column;
              gap: 40px;
            "
          >
            <!-- Heading Block -->
            <v-row justify="center">
              <v-col cols="12" md="10">
                <h2
                  data-aos="fade-right"
                  class="text-left"
                  style="
                    color: black;
                    text-transform: capitalize;
                    font-family: 'Poppins', sans-serif;
                    font-size: 38px;
                    font-weight: 900;
                  "
                >
                  Transform your Ideas Into
                  <span style="color: blue">Beautiful Prints</span>
                </h2>
              </v-col>
            </v-row>

            <!-- Paragraph Block -->
            <v-row justify="center">
              <v-col cols="12" md="10">
                <p
                  data-aos="fade-up"
                  style="
                    color: black;
                    font-size: 20px;
                    text-align: justify;
                    font-family: Arial, Helvetica, sans-serif;
                  "
                >
                  Our range of custom printing options is designed to cater to
                  your diverse needs. Whether you want to showcase your favorite
                  photograph on a mug, print your company logo on t-shirts, or
                  create personalized pens for a special occasion, we have the
                  expertise to bring your concepts to life. We offer a wide
                  selection of products, materials, and printing techniques,
                  allowing you to create unique items that truly represent your
                  style and brand.
                </p>
              </v-col>
            </v-row>

            <!-- Feature Points Block -->
            <v-row data-aos="fade-left" justify="center">
              <v-col cols="12" md="10">
                <v-row>
                  <v-col cols="12" md="4" class="d-flex align-center">
                    <v-icon size="30" color="blue">mdi-check-circle</v-icon>
                    <span class="pl-3" style="font-size: 22px; color: black">
                      Mix and match colors
                    </span>
                  </v-col>
                  <v-col cols="12" md="4" class="d-flex align-center">
                    <v-icon size="30" color="blue">mdi-check-circle</v-icon>
                    <span class="pl-3" style="font-size: 22px; color: black">
                      Top quality prints
                    </span>
                  </v-col>
                  <v-col cols="12" md="4" class="d-flex align-center">
                    <v-icon size="30" color="blue">mdi-check-circle</v-icon>
                    <span class="pl-3" style="font-size: 22px; color: black">
                      Experts team members
                    </span>
                  </v-col>
                </v-row>
              </v-col>
            </v-row>

            <!-- Inline Images Block -->
            <v-row data-aos="fade-right" justify="center" class="mt-4">
              <v-col cols="12" md="10">
                <v-row>
                  <v-col cols="12" sm="4">
                    <v-img
                      src="@/assets/experts/Expert.jpg"
                      class="rounded-xl"
                      height="300px"
                      cover
                    />
                  </v-col>
                  <v-col cols="12" sm="4">
                    <v-img
                      src="@/assets/experts/qualities.jpeg"
                      class="rounded-xl"
                        height="300px"
                      cover
                    />
                  </v-col>
                  <v-col cols="12" sm="4">
                    <v-img
                      src="@/assets/experts/mix.png"
                      class="rounded-xl"
                       height="300px"
                      cover
                    />
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
          </div>
        </v-main>
      </div>
      <div id="services">
        <!-- Title Section -->
        <v-container>
          <v-row justify="center" align="center" class="mb-6">
            <v-col cols="12" md="8" lg="10" class="text-center">
              <h1
                data-aos="fade-up"
                class="text-h2 font-weight-bold"
                style="
                  padding-top: 70px;
                  text-transform: capitalize;
                  font-weight: 700;
                  color: black;
                  font-family: Arial;
                "
              >
                WHY CHOOSE US
              </h1>
              <p
                data-aos="slide-up"
                class="text-md-h6 text-sm-h5"
                style="
                  margin-top: 10px;
                  color: black;
                  font-size: 20px;
                  font-family: Arial, Helvetica, sans-serif;
                  text-align: center;
                "
              >
                Our mission is to provide high-quality prints that are tailored
                to your specific requirements, and to make the printing process
                as easy and seamless as possible.
              </p>
            </v-col>
          </v-row>

          <!-- Main Content -->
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
                      src="@/assets/home-choose/money-banking.png"
                    />
                  </div>
                  <v-card-title
                    class="text-sm-h5 text-lg-h5"
                    style="font-size: 18px; color: black"
                  >
                    LOW PRICES
                  </v-card-title>
                  <v-card-text
                    class="text-md-6 text-lg-h6 text-sm-h5"
                    style="font-size: 16px; color: black"
                  >
                    Our affordable pricing policy allows you to save a lot on
                    our premium printing services.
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
                    <v-img :width="70" :height="70" src="@/assets/home-choose/badge.png" />
                  </div>
                  <v-card-title
                    class="text-sm-h5"
                    style="font-size: 18px; color: black"
                  >
                    HIGH QUALITY
                  </v-card-title>
                  <v-card-text
                    class="text-md-6 text-lg-h6 text-sm-h5"
                    style="font-size: 16px; color: black"
                  >
                    We provide high-quality printing solutions, products, and
                    services to all our clients.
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
                    <v-img :width="65" :height="65" src="@/assets/home-choose/speed.png" />
                  </div>
                  <v-card-title
                    class="text-sm-h5"
                    style="font-size: 18px; color: black"
                  >
                    SPEED
                  </v-card-title>
                  <v-card-text
                    class="text-md-6 text-lg-h6 text-sm-h5"
                    style="font-size: 16px; color: black"
                  >
                    Our team works fast to bring you the best posters,
                    brochures, and other products.
                  </v-card-text>
                </v-card-item>
              </v-card>
            </v-col>
          </v-row>

          <!-- Read More Button -->
          <v-row justify="center" class="mt-4">
            <v-col cols="auto">
              <v-btn color="blue" to="/services" variant="flat" router>
                Read More
                <img
                  src="@/assets/right-arrow.png"
                  alt="Arrow"
                  style="width: 15px; height: 15px; margin-left: 8px"
                />
              </v-btn>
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
import { ref } from "vue";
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
.video-responsive {
  width: 100%;
  height: auto;
}

</style>
