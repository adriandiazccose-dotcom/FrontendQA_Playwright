
Feature: Gestión del carrito de compras en Sauce Demo

  Scenario: Agregar un producto al carrito
    Given que el usuario ingresa a Sauce Demo
    When inicia sesión con credenciales válidas
    And agrega el producto Sauce Labs Backpack al carrito
    Then debe visualizar el producto Sauce Labs Backpack en el carrito
