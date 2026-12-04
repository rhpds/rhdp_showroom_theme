'use strict'

const ALT_TEXT = {
  'demo-platform': 'Red Hat Demo Platform',
  summit: 'Red Hat Summit',
  rh1: 'Red Hat One',
}

module.exports = (logo) => ALT_TEXT[logo] || 'Red Hat Demo Platform'
