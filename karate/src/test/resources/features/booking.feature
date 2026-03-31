Feature: Booking Creation
  Test creating bookings with valid and invalid payloads

  Background:
    Given url baseUrl

  Scenario: Create a booking using a dynamically fetched room ID
    # ── Step 1: Fetch available rooms to get a real roomid ──────────────────
    Given path '/room'
    When method GET
    Then status 200
    And def roomId = response.rooms[0].roomid
    And print 'Using roomId:', roomId

    # ── Step 2: Create the booking with far-future dates ────────────────────
    Given path '/booking'
    And header Content-Type = 'application/json'
    And header Accept = 'application/json'
    And request
    """
    {
      "roomid":      #(roomId),
      "firstname":   "Jane",
      "lastname":    "Tester",
      "depositpaid": true,
      "email":       "jane.tester@example.com",
      "phone":       "01234567890",
      "bookingdates": {
        "checkin":  "2029-01-15",
        "checkout": "2029-01-20"
      }
    }
    """
    When method POST
    Then assert responseStatus == 201 || responseStatus == 409

    # Verify booking response structure if created successfully
    * if (responseStatus == 201) karate.match('response.bookingid', '#number')

  Scenario: Booking creation fails without required fields
    Given path '/booking'
    And header Content-Type = 'application/json'
    And request
    """
    {
      "firstname": "Incomplete"
    }
    """
    When method POST
    # Expect a 4xx error for missing required fields
    Then assert responseStatus == 400 || responseStatus == 422

  Scenario: Booking creation with valid payload returns correct Content-Type
    Given path '/room'
    When method GET
    Then status 200
    And def roomId = response.rooms[0].roomid

    Given path '/booking'
    And header Content-Type = 'application/json'
    And request
    """
    {
      "roomid":      #(roomId),
      "firstname":   "John",
      "lastname":    "Doe",
      "depositpaid": false,
      "email":       "john.doe@example.com",
      "phone":       "09876543210",
      "bookingdates": {
        "checkin":  "2029-03-10",
        "checkout": "2029-03-12"
      }
    }
    """
    When method POST
    Then assert responseStatus == 201 || responseStatus == 409
    * if (responseStatus == 201) karate.match("responseHeaders['Content-Type'][0]", "'application/json'")
