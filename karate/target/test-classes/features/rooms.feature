Feature: Room Inventory
  Validate the room listing endpoint returns rooms with correct structure and pricing

  Background:
    Given url baseUrl

  Scenario: GET /room returns a non-empty array of rooms
    Given path '/room'
    When method GET
    Then status 200

    # Verify rooms key is an array
    And match response.rooms == '#array'

    # Verify at least one room exists
    And assert response.rooms.length > 0

  Scenario: Each room has a roomPrice greater than 0
    Given path '/room'
    When method GET
    Then status 200

    # Validate price for every room in the response
    And match each response.rooms contains { roomPrice: '#? _ > 0' }

  Scenario: Each room has required fields with correct types
    Given path '/room'
    When method GET
    Then status 200

    And match each response.rooms contains
    """
    {
      roomid:    '#number',
      roomName:  '#string',
      type:      '#string',
      accessible: '#boolean',
      roomPrice: '#number'
    }
    """

  Scenario: Store a room ID for use in booking tests
    Given path '/room'
    When method GET
    Then status 200
    # Expose first room id so downstream tests can reference it
    And def firstRoomId = response.rooms[0].roomid
    And print 'First available roomId:', firstRoomId
    And assert firstRoomId > 0
