'use strict'

const ALT_TEXT = {
  'demo-platform': 'Red Hat Demo Platform',
  summit: 'Red Hat Summit',
  'redhat-one': 'Red Hat One',
}

module.exports = (logo) => ALT_TEXT[logo] || 'Red Hat Demo Platform'
