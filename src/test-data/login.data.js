const { env } = require('../config/env.config');

const loginData = {
  validUser: {
    email: env.testEmail,
  },
};

module.exports = { loginData };