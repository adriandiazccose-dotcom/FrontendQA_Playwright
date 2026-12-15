
Feature: Inicio de sesión en Sauce Demo

  Scenario: Inicio de sesión exitoso
    Given que el usuario ingresa a Sauce Demo
    When inicia sesión con credenciales válidas
    Then debe visualizar la página de productos
  Scenario: Inicio de sesión con usuario bloqueado
    Given que el usuario ingresa a Sauce Demo
    When inicia sesión con el usuario bloqueado
    Then debe visualizar un mensaje de error de usuario bloqueado