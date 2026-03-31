Feature: Authentication API
  Verify login endpoint handles valid and invalid credentials properly

  Background:
    Given url baseUrl

  Scenario: POST /auth/login with valid credentials returns a token
    Given path '/auth/login'
    And header Content-Type = 'application/json'
    And request { username: '#(adminUsername)', password: '#(adminPassword)' }
    When method POST
    Then status 200

  Scenario: POST /auth/login with invalid credentials is rejected
    Given path '/auth/login'
    And header Content-Type = 'application/json'
    And request { username: 'fakeuser', password: 'fakepassword' }
    When method POST
    Then assert responseStatus == 403 || responseStatus == 401

  Scenario: POST /auth/login with empty body returns error
    Given path '/auth/login'
    And header Content-Type = 'application/json'
    And request {}
    When method POST
    Then assert responseStatus >= 400
