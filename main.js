import App from './App'

import uviewPlus from 'uview-plus'

// import { VTooltip, VPopover, VClosePopover } from 'v-tooltip'
// import VTooltip from 'v-tooltip'

// VTooltip.options.defaultHtml  = false​


// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'

// Vue.use(VTooltip)

// Vue.directive('tooltip', VTooltip)
// Vue.directive('close-popover', VClosePopover)
// Vue.component('v-popover', VPopover)

Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
export function createApp() {
  const app = createSSRApp(App)
  app.use(uviewPlus)
  // app.use(VTooltip)
  
  return {
    app
  }
  
}
// #endif