function fn() {
  var env = karate.env || 'prod';

  var config = {
    baseUrl: 'https://automationintesting.online/api'
  };

  if (env === 'staging') {
    config.baseUrl = 'https://staging.automationintesting.online/api';
  } else if (env === 'local') {
    config.baseUrl = 'http://localhost:8080/api';
  }

  karate.configure('connectTimeout', 10000);
  karate.configure('readTimeout', 10000);

  // admin creds (used by auth.feature)
  config.adminUsername = 'admin';
  config.adminPassword = 'password';

  karate.log('Environment:', env);
  karate.log('Base URL:', config.baseUrl);

  return config;
}
