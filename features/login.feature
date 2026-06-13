Feature: Login Functionality

  Scenario: Successful Login
    Given User launches the application
    When User enters username "tomsmith"
    And User enters password "SuperSecretPassword!"
    And User clicks on login button
    Then User should be logged in successfully