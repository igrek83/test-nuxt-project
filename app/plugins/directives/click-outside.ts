export default defineNuxtPlugin((nuxtApp): void => {
  nuxtApp.vueApp.directive('click-outside', {
    beforeMount(el, binding): void {
      el.clickOutsideEvent = function(event: { target: HTMLElement; }): void {
        if (!(el === event.target || el.contains(event.target))) {
          binding.value(event, el);
        }
      };
      document.body.addEventListener('click', el.clickOutsideEvent);
    },
    unmounted(el): void {
      document.body.removeEventListener('click', el.clickOutsideEvent);
    }
  });
});
