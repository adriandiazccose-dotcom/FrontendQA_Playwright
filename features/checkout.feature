Feature: Finalizar compra en Sauce Demo

  Scenario: Compra exitosa de un producto
    Given que el usuario ingresa a Sauce Demo
    When inicia sesión con credenciales válidas
    And agrega el producto Sauce Labs Backpack al carrito
 And debe visualizar el producto Sauce Labs Backpack en el carrito
    And procede al checkout
    And completa los datos del comprador
    And continúa con el proceso de compra
    And finaliza la compra
    Then debe visualizar el mensaje de compra completada