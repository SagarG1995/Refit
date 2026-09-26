let config = Object.assign({})
import { production } from './env.config'

Object.defineProperties(config, {
  apiTimeout: {
    value: production ? 10 * 1000 : 20 * 1000, 
    writable: false
  },
  serviceUrl: {
    value: production ? 'https://www.kogitodemo.com/hostedsites/refit/' : 'https://www.kogitodemo.com/hostedsites/refit/',
    writable: false
  }
})
Object.seal(config)

module.exports = config

