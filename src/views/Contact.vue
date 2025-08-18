<template>
  <v-container class="pa-0 ma-0" fluid>
    <v-responsive>
      <!-- App Bar -->
     <v-app-bar color="white" class="fixed-nav">
        <v-row class="align-center w-100">

          <!-- Logo: Aligned Left -->
          <v-col cols="5" md="2" class="d-flex align-center">
           <v-img src="@/assets/goodlife-logos.png" alt="Logo" height="70" width="60" contain></v-img>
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

      <!-- Banner Section -->
      <div id="home" style="position: relative; height: 100vh; overflow: hidden">
        <v-img src="@/assets/banner-images/contactss.jpeg" cover height="100%" width="100%" class="position-absolute" style="z-index: 1" />
        <div class="position-absolute" style="background-color: rgba(255,255,255,0.7); height: 100%; width: 100%; z-index: 2" ></div>
        <v-container class="d-flex align-center justify-center text-center" style="position: relative; z-index: 3; height: 100vh">
          <v-row justify="center" data-aos="slide-up">
            <v-col cols="12">
              <h2 class="font-weight-bold" style="font-size: clamp(40px, 6vw, 70px); color: black;">Get in Touch With Us Today</h2>
            </v-col>
          </v-row>
        </v-container>
      </div>

      <!--CONTACT SECTION -->
      <div  id="contact" style="padding-bottom: 50px">
        <!-- Title Section -->
      <v-row class="pt-16">
        <v-col cols="12" class="text-center">
          <h1 class="text-h2 font-weight-bold" data-aos="slide-right" style="color: black; font-family: Arial;">CONTACTS</h1>
          <p class="mt-6 mx-auto pb-10" data-aos="slide-up" style="max-width: 850px; font-size: 20px; color: black; text-align: center;">
            Any question or remark? Just write us a message.
          </p>
        </v-col>
      </v-row>

 <!-- Contact Form -->
     <v-card
  class="mx-auto elevation-6 mt-10"
  max-width="800"
  style="border-radius: 16px; padding: 30px; background-color: #fff;"
>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" class="text-center mb-6">
        <h2 style="color: black;">Send a Message</h2>
        <p style="color: black; font-size: 16px;">
          For printing service inquiries, custom orders, or collaborations—drop us a message.
        </p>
      </v-col>

      <v-col cols="12">
        <v-form @submit.prevent="submit">
          <v-row dense>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.name"
                label="Full Name"
                variant="outlined"
                :error-messages="errors.name"
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.email"
                label="Email"
                variant="outlined"
                :error-messages="errors.email"
              />
            </v-col>

            <!-- SUBJECT DROPDOWN -->
            <v-col cols="12">
              <v-select
                v-model="form.subject"
                :items="subjects"
                label="Subject"
                variant="outlined"
                clearable
              />
            </v-col>

            <v-col cols="12">
              <v-textarea
                v-model="form.message"
                label="Message"
                variant="outlined"
                rows="5"
                auto-grow
                :error-messages="errors.message"
              />
            </v-col>

            <v-col cols="12" class="text-center">
              <v-btn
                type="submit"
                color="blue-darken-2"
                size="large"
                rounded
                class="mt-2 px-8"
              >
                Send Inquiry
              </v-btn>
            </v-col>
          </v-row>
        </v-form>
      </v-col>
    </v-row>
  </v-container>
</v-card>

      </div>

       <!-- Map -->
      <div class="mt-10">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.229508719926!2d125.34158107373136!3d6.741835320590235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x32f9b11e5466602d%3A0xa18d9b8f31dab80d!2sH%20PRINTING%20PRESS!5e0!3m2!1sen!2sph!4v1751960070248!5m2!1sen!2sph"
          width="100%" height="450" style="border:0;" allowfullscreen loading="lazy"
        ></iframe>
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
import { ref, onMounted, watch, nextTick } from "vue";
import AOS from "aos";
import "aos/dist/aos.css";

const route = useRoute();
const drawer = ref(false);

const form = ref({
  name: "",
  email: "",
  subject: "",
  message: "",
});

const subjects = ref([
  "POSTER CALENDAR",
  "PVC ID",
  "BOOKLET COVER",
  "TICKETS",
  "REF MAGNETS",
  "RISOGRAPH PRINTING",
  "TARPAULIN PRINTING",
  "ACRYLIC PLAQUES AND MEDALS",
  "LANYARDS",
  "SINTRA BOARD",
  "SUBLIMATION PRINTING",
  "MUGS",
  "FLYERS",
  "CALLING CARDS",
  "RECEIPTS",
]);

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
];

onMounted(() => {
  AOS.init({
    duration: 1000,
    once: false,
  });
});

watch(route, () => {
  nextTick(() => {
    AOS.refreshHard();
  });
});

const submittedData = ref(null);
const errors = ref({});

function validateForm() {
  errors.value = {};

  if (form.value.name.length < 2) {
    errors.value.name = "Name needs to be at least 2 characters.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errors.value.email = "Must be a valid e-mail.";
  }
  if (form.value.message.length < 5) {
    errors.value.message = "Message must be at least 5 characters.";
  }
  return Object.keys(errors.value).length === 0;
}

function submit() {
  if (!validateForm()) return;

  const templateParams = {
    user_name: form.value.name,
    user_email: form.value.email,
    subject: form.value.subject,
    message: form.value.message,
  };

  emailjs
    .send(
      "service_t8o82et",
      "template_s8htvba",
      templateParams,
      "rZDZr5T3m-E-gqIDO"
    )
    .then(() => {
      alert("Email sent successfully!");

      form.value.name = "";
      form.value.email = "";
      form.value.subject = "";
      form.value.message = "";
    })
    .catch((error) => {
      console.error("EmailJS Error:", error);
      alert("Failed to send email. Please try again later.");
    });
}
</script>


<style>

[data-aos] {
  will-change: transform, opacity;
}

</style>
