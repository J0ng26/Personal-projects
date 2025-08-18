<template>
    <v-app-bar color="white" class="fixed-nav">
        <v-row class="align-center w-100">
          <!-- Logo: Aligned Left -->
          <v-col cols="5" md="2" class="d-flex align-center">
            <v-img
              src="@/assets/goodlife-logos.png"
              alt="Logo"
              contain
              height="70"
              width="60"
            />
          </v-col>

          <!-- Mobile Menu Icon: Aligned Right, Visible Only on Mobile -->
          <v-col cols="6" md="9" class="d-flex justify-end d-lg-none">
            <v-btn icon @click.stop="drawer = !drawer">
              <v-icon size="40">mdi-menu</v-icon>
            </v-btn>
          </v-col>

          <!-- Desktop Navigation: Aligned Right -->
          <v-col
            cols="12"
            md="9"
            class="d-none d-lg-flex justify-end align-center"
          >
            <v-hover v-slot="{ isHovering, props }" open-delay="200">
              <router-link
                v-bind="props"
                to="/"
                class="mx-4"
                :style="{
                  color: isHovering ? 'blue' : 'black',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }"
              >
                Home
              </router-link>
            </v-hover>

            <v-hover v-slot="{ isHovering, props }" open-delay="200">
              <router-link
                v-bind="props"
                to="/about"
                class="mx-4"
                :style="{
                  color: isHovering ? 'blue' : 'black',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }"
              >
                About
              </router-link>
            </v-hover>

            <v-hover v-slot="{ isHovering, props }" open-delay="200">
              <router-link
                v-bind="props"
                to="/services"
                class="mx-4"
                :style="{
                  color: isHovering ? 'blue' : 'black',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }"
              >
                Services
              </router-link>
            </v-hover>

            <v-hover v-slot="{ isHovering, props }" open-delay="200">
              <router-link
                v-bind="props"
                to="/contact"
                class="mx-4"
                :style="{
                  color: isHovering ? 'blue' : 'black',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }"
              >
                Contact
              </router-link>
            </v-hover>
          </v-col>
        </v-row>
      </v-app-bar>
      <!-- Mobile/Tablet Drawer Menu -->
      <v-navigation-drawer
        v-model="drawer"
        temporary
        location="right"
        class="d-lg-none"
        color="#1A2332"
      >
        <v-list>
          <v-list-item link :to="{ path: '/' }" @click="drawer = false">
            <v-list-item-title style="font-size: 18px">Home</v-list-item-title>
          </v-list-item>

          <v-list-item link :to="{ path: '/about' }" @click="drawer = false">
            <v-list-item-title style="font-size: 18px">About</v-list-item-title>
          </v-list-item>

          <v-list-item link :to="{ path: '/services' }" @click="drawer = false">
            <v-list-item-title style="font-size: 18px"
              >Services</v-list-item-title
            >
          </v-list-item>

          <v-list-item link :to="{ path: '/contact' }" @click="drawer = false">
            <v-list-item-title style="font-size: 18px"
              >Contact</v-list-item-title
            >
          </v-list-item>
        </v-list>
      </v-navigation-drawer>


  <!-- Add back button -->
  <v-row>
  <v-col cols="12" md="6" lg="4">
    <v-btn
  data-aos="fade-up"
  class="mt-16 ml-8 d-flex justify-start"
  style="width: max-content; font-size: 15px; padding-left: 20px; padding-right: 24px;"
  @click="goBackToServices"
>
  <v-icon left size="24">mdi-arrow-left</v-icon>
  Back to Services
</v-btn>
  </v-col>
</v-row>
   <!-- Heading Block -->
    <div data-aos="fade-up" >
  <v-container class="pa-4 pa-md-3 mt-8">
  <v-row justify="center">
    <v-col cols="12" md="10">
      <h2 class="text-left" style="font-size: 38px; font-weight: 900;">
        {{ item?.title }}
        <span :style="{ color: item?.subtitleColor }">{{ item?.subtitle }}</span>
      </h2>
    </v-col>
  </v-row>

  <v-row justify="center">
    <v-col cols="12" md="10">
      <p style="font-size: 20px; text-align: justify;">
        {{ item?.description }}
      </p>

     <h4  class="mt-4 mb-5 text-md-h5 font-weight-medium" style="font-size: 30px;">
      Available Sizes:
    </h4>

    <ul class="pl-4">
      <li
        v-for="(size, i) in item.sizes"
        :key="i"
        class="text-md-h6"
        style="font-size: 25px;"
      >
        {{ size }}
      </li>
    </ul>
   
    </v-col>
  </v-row>
</v-container>


    <v-row justify="center" class="mt-5">
  <v-col
    v-for="(img, index) in item?.images"
    :key="index"
    cols="12"
    sm="6"
    md="4"
  >
    <v-img
      :src="img"
      height="300px"
      class="rounded-lg cursor-pointer"
      @click="openPreview(img)"
    />
  </v-col>
</v-row>

<!-- For carousel images too -->
<v-row dense>
  <v-col
    v-for="(image, index) in item.carouselImages"
    :key="index"
    cols="12"
    sm="6"
    md="4"  
  >
    <v-img
      :src="image"
      height="450"
      class="rounded-lg cursor-pointer"
      cover
      @click="openPreview(image)"
    />
  </v-col>
</v-row>
    </div>  
  <!-- Image Lightbox -->
<v-dialog v-model="previewDialog" max-width="900">
  <v-card>
    <v-img :src="selectedImage" height="600px" cover></v-img>
  </v-card>
</v-dialog>
</template>
<script setup>
import { useRoute } from 'vue-router'

import poster1 from "@/assets/calendars/poster1.jpg";
import poster2 from "@/assets/calendars/poster2.jpeg";
import poster3 from "@/assets/calendars/calendarss.jpeg";
import poster4 from "@/assets/calendars/calendar5.png";
import poster5 from "@/assets/calendars/calendar6.png";
import poster6 from "@/assets/calendars/calendar4.png";
import pvc1 from "@/assets/pvc-ids/govermentid.png";
import pvc2 from "@/assets/pvc-ids/damayanid.jpg";
import pvc3 from "@/assets/pvc-ids/govermentid1.jpg";
import book1 from "@/assets/booklet-cover/booklet1.jpg";
import book2 from "@/assets/booklet-cover/booklet2.jpg";
import book3 from "@/assets/booklet-cover/booklet3.jpeg"; 
import book4 from "@/assets/booklet-cover/booklet4.jpg";
import ticketss from "@/assets/ticket-event/ticket1.jpg";
import ticketss1 from "@/assets/ticket-event/ticket2.jpg";
import ticketss2 from "@/assets/ticket-event/ticket3.jpg";
import ticketss3 from "@/assets/ticket-event/ticket4.jpg";
import magnetss from "@/assets/magnets/magnet1.jpg";
import magnetss1 from "@/assets/magnets/magnet2.jpg";
import form4 from "@/assets/riso-form/bulkform.jpg";
import form5 from "@/assets/riso-form/bulkform1.jpg";
import form6 from "@/assets/riso-form/bulkform2.jpg";
import tarp1 from "@/assets/tarp-print/tarps.jpg";
import tarp2 from "@/assets/tarp-print/tarpss.jpeg";
import tarp3 from "@/assets/tarp-print/tarpssss.jpeg";
import tarp4 from "@/assets/tarp-print/tarpsss.jpg";
import tarp5 from "@/assets/tarp-print/tarpssssss.jpeg";
import pla1 from "@/assets/acrylic-plaq/plaque1.jpg";
import pla2 from "@/assets/acrylic-plaq/plaque2.jpeg";
import pla3 from "@/assets/acrylic-plaq/plaque3.jpeg";
import med1 from "@/assets/acrylic-plaq/medal1.jpg";
import lanyardss from "@/assets/id-lanyards/lan1.jpg";
import lanyardsss from "@/assets/id-lanyards/lanyard3.jpeg";
import sint from "@/assets/sintra/sintra1.jpeg";
import sint1 from "@/assets/sintra/sintra2.jpg";
import sint2 from "@/assets/sintra/sintra3.jpeg";
import sint3 from "@/assets/sintra/sintra4.jpeg";
import subli1 from "@/assets/sublimation/sub1.jpeg";
import subli2 from "@/assets/sublimation/sub2.jpeg";
import subli3 from "@/assets/sublimation/sub3.jpg";
import mag1 from "@/assets/mugss/mug1.jpeg";
import mag2 from "@/assets/mugss/mug2.jpeg";
import mag3 from "@/assets/mugss/mug3.jpg";
import mag4 from "@/assets/mugss/mug4.jpg";
import flyer1 from "@/assets/flyerss/fly1.jpg";
import flyer2 from "@/assets/flyerss/fly2.jpeg";
import flyer3 from "@/assets/flyerss/fly3.jpg";
import flyer4 from "@/assets/flyerss/fly5.jpg";
import card1 from "@/assets/calling-cards/calling1.jpeg";
import card2 from "@/assets/calling-cards/calling3.jpeg";
import receipt1 from "@/assets/receipts/receipt4.jpeg";
import receipt2 from "@/assets/receipts/receipt5.jpg";
import receipt3 from "@/assets/receipts/receipt6.jpg";
import receipt4 from "@/assets/receipts/receipts5.jpg";

const router = useRouter()
const route = useRoute()

const allItems = [
 {
  id: 'posters',
  title: 'Poster',
  subtitle: 'CALENDARS',
  subtitleColor: 'blue',
  carouselImages: [poster1, poster2, poster3, poster4, poster5, poster6],
  description: `Looking for a practical yet eye-catching way to showcase your brand all year round? 
Our custom poster calendars combine functionality with vibrant design — perfect for homes, offices, 
schools, or giveaways. Choose your layout, upload your logo and images, and we’ll handle the rest 
with high-quality printing and durable materials.`,

 sizes: [
    'A4 Size',
    'A5 Size',
    'Custom sizes upon request'
  ],
  priceRange: {
    minimum: '₱500',
    bulk: '₱350/pc (min. 100 pcs)'
  },
},


   {
    id: 'pvcs',
    title: 'ID',
    subtitle: 'PVC',
    subtitleColor: 'blue',
    carouselImages: [pvc1, pvc2, pvc3],
    description: `Need high-quality PVC IDs for your business, school, or event? Our printing services offer durable,
     waterproof, and professional-looking ID cards with sharp, full-color printing. Whether it's for employees, 
     students, or VIP guests, we provide customized designs, barcode or QR code integration, photo ID printing, 
     and optional lamination.`,

      sizes: [
    'Wallet size',
    '2.2 x 3.4 inches',
    'Custom sizes upon request'
  ],
  },
  
  
  {
    id: 'booklets',
    title: 'Booklet',
    subtitle: 'cover',
    subtitleColor: 'blue',
    carouselImages: [book1, book2, book3, book4],
    description: `Your booklet deserves a cover that captures attention and represents your brand with style.
     We offer premium booklet cover printing designed to elevate your presentations, catalogs, reports, and
      marketing materials. Choose from a variety of paper stocks, finishes (matte, gloss, or velvet), and binding 
      options.`,

    sizes: [
    'A4 Size',
    'A5 Size',
    'Custom sizes upon request'
  ],
  },

  {
    id: 'ticket',
    title: 'Event',
    subtitle: 'Tickets',
    subtitleColor: 'blue',
    carouselImages: [ticketss, ticketss1, ticketss2, ticketss3],
    description: `Need tickets for your next big event? We’ve got you covered!
                  Our printing services offer high-quality, customizable event tickets perfect for concerts, 
                  raffles, seminars, festivals, and more.`,

    sizes: [
    'A4 Size',
    'A5 Size',
    'Custom sizes upon request'
  ],
  },

   {
    id: "magnet",
    title: 'Custom',
    subtitle: 'Magnets',
    subtitleColor: 'blue',
    carouselImages: [magnetss, magnetss1],
    description: `Looking for a creative way to promote your business or add a personal touch to your giveaways? 
    We now offer high-quality custom magnets—perfect for business promos, event souvenirs, fridge décor, and more!`,

     sizes: [
    'Custom sizes upon request'
  ],
  },

   {
    id: "formss",
    title: 'Risograph',
    subtitle: 'Forms',
    subtitleColor: 'blue',
    carouselImages: [form4, form5, form6],
    description: `We now offer professional custom form printing—perfect for businesses, schools, clinics, and more! 
    Whether it's application forms, order forms, invoices, registration forms, or any custom layout, we deliver clean, organized, 
    and ready-to-use prints.`,

     sizes: [
    'Custom sizes upon request'
  ],
  },

  {
    id: "tarpaulinss",
    title: 'Tarpaulin',
    subtitle: 'Printing',
    subtitleColor: 'blue',
    carouselImages: [tarp1, tarp2, tarp3, tarp4, tarp5],
    description: `Looking for bold and eye-catching prints for your next event, business promo, or personal celebration?
                  We offer durable, vibrant, and weather-resistant tarpaulin printing`,
  },

   {
    id: "plaques",
    title: 'Acrylic',
    subtitle: 'Plaques and Medals',
    subtitleColor: 'blue',
    carouselImages: [pla1,pla2,pla3,med1],
    description: `Looking for a sleek and professional way to recognize excellence? Our Acrylic Plaques and Custom 
    Medals are perfectfor corporate awards, school recognition, sports events, and commemorative gifts.`,

     sizes: [
    'Custom sizes upon request'
  ],
  },

  {
    id: "ID-lanyard",
    title: 'ID',
    subtitle: 'Lanyards',
    subtitleColor: 'blue',
    carouselImages: [lanyardss,lanyardsss],
    description: `Keep your identification secure and accessible with our high-quality ID Lanyards. 
    Perfect for schools, offices, events, and organizations, these lanyards are available in a variety of colors 
     and can be customized with your logo or design.`,

      sizes: [
    'Custom sizes upon request'
  ],
  },

   {
    id: "SINTRA",
    title: "Sintra",
    subtitle: "Board",
    subtitleColor: "blue",
    carouselImages: [sint, sint1, sint2, sint3], // Replace with actual sintra image variables
    description: `Showcase your brand or message with our Sintra Boards—perfect for indoor signage, displays, and presentations. 
    These lightweight yet durable PVC foam boards offer a smooth surface for high-quality prints and long-lasting visual impact.`,

     sizes: [
    'Custom sizes upon request'
  ],
  },

  {
    id: "SUBLIMATION",
    title: "Sublimation",
    subtitle: "T-Shirts",
    subtitleColor: "blue",
    carouselImages: [subli1, subli2, subli3], // Replace with actual sintra image variables
    description: `Make a statement with our Sublimation T-Shirts—designed for vibrant, full-color prints that never fade or peel. 
    Ideal for team uniforms, promotional apparel, events, and custom gifts. Lightweight, breathable, and fully customizable to fit your
    brand or style.`,

     sizes: [
    'Custom sizes upon request'
  ],
  },

  {
    id: "Mugs",
    title: "Mug",
    subtitle: "Printing",
    subtitleColor: "blue",
    carouselImages: [mag1, mag2, mag3, mag4], // Replace with actual sintra image variables
    description: `Sip in style with our high-quality Sublimation Mugs—perfect for custom designs, logos, photos, and messages. 
Ideal for corporate giveaways, personalized gifts, events, or daily use. Durable, vibrant, and dishwasher-safe for long-lasting impressions.`,
    
 sizes: [
    'Custom sizes upon request'
  ],
 
  },

  {
  id: "Flyers",
  title: "Flyer",
  subtitle: "Printing",
  subtitleColor: "blue",
  carouselImages: [flyer1, flyer2, flyer3, flyer4], // Replace with actual flyer image variables
  description: `Promote your business, event, or message with eye-catching Flyers—designed to grab attention and leave a lasting impression. 
Available in various sizes and finishes, our flyers are perfect for marketing campaigns, announcements, handouts, and more.`,

 sizes: [
    'Custom sizes upon request'
  ],
  },

  {
  id: "CallingCards",
  title: "Calling Card",
  subtitle: "Printing",
  subtitleColor: "blue",
  carouselImages: [card1, card2], // Replace with actual calling card image variables
  description: `Make a strong first impression with professionally printed Calling Cards—perfect for networking, branding, and business introductions. 
Customizable with your logo, contact details, and design, our cards are printed on premium stock with a variety of finishes to match your style.`,

 sizes: [
    'Custom sizes upon request'
  ],
},

{
  id: "Receipts",
  title: "Receipt",
  subtitle: "Printing",
  subtitleColor: "blue",
  carouselImages: [receipt1, receipt2, receipt3, receipt4], // Replace with actual receipt image variables
  description: `Keep your business organized and professional with custom-printed Receipts—ideal for retail, services, and transactions of all kinds. 
We offer various sizes and formats, including carbonless (NCR) copies, tailored to your branding and record-keeping needs.`,

 sizes: [
    'Custom sizes upon request'
  ],
},

]

defineProps({
  id: String
});

const item = allItems.find(i => i.id === route.params.id)
const drawer = ref(false);

const previewDialog = ref(false);
const selectedImage = ref("");

function openPreview(imageUrl) {
  selectedImage.value = imageUrl;
  previewDialog.value = true;
}

function goBackToServices() {
  router.push({
    name: 'Services',
    query: {
      page: route.query.page,
      card: route.query.card
    }
  })
}

</script>

