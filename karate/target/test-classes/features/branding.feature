Feature: Branding Verification
  Check the branding endpoint returns correct hotel name and contact details

  Background:
    Given url baseUrl

  Scenario: GET /branding returns correct name and valid contact email
    Given path '/branding'
    When method GET
    Then status 200

    # Verify exact brand name
    And match response.name == 'Shady Meadows B&B'

    # Verify contact email matches a valid email regex
    And match response.contact.email == '#regex [a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}'

    # Verify other contact fields exist and are non-empty strings
    And match response.contact.phone == '#string'
    # Verify description fields are present
    And match response.description == '#string'
    And match response.logoUrl == '#string'

  Scenario: GET /branding response has correct Content-Type header
    Given path '/branding'
    When method GET
    Then status 200
    And match responseHeaders['Content-Type'][0] contains 'application/json'
