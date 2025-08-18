<template>
  <div ref="recaptchaContainer"></div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const recaptchaContainer = ref(null);
const props = defineProps({
  siteKey: { type: String, required: true },
});

const emit = defineEmits(["verified"]);

let widgetId = null;

onMounted(() => {
  // Wait until grecaptcha is ready
  if (!window.grecaptcha) {
    console.error("reCAPTCHA script not loaded!");
    return;
  }

  window.grecaptcha.ready(() => {
    widgetId = window.grecaptcha.render(recaptchaContainer.value, {
      sitekey: props.siteKey,
      callback: (token) => {
        emit("verified", token); // Emit token back to parent
      },
    });
  });
});

// Method to reset reCAPTCHA
function reset() {
  if (widgetId !== null) {
    window.grecaptcha.reset(widgetId);
  }
}

defineExpose({ reset });
</script>
