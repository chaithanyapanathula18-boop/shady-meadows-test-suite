Feature: API Health Checks
  Quick smoke tests to make sure the API is up and responding correctly

  Background:
    Given url baseUrl

  Scenario: GET /branding responds within acceptable time
    Given path '/branding'
    When method GET
    Then status 200
    And assert responseTime < 5000

  Scenario: GET /room responds within acceptable time
    Given path '/room'
    When method GET
    Then status 200
    And assert responseTime < 5000

  Scenario: Non-existent endpoint returns 404
    Given path '/nonexistent-endpoint'
    When method GET
    Then assert responseStatus == 404 || responseStatus == 405

  Scenario: GET /room returns JSON content type
    Given path '/room'
    When method GET
    Then status 200
    And match responseHeaders['Content-Type'][0] contains 'application/json'

  Scenario: GET /booking without auth returns 401
    Given path '/booking'
    When method GET
    Then status 401
