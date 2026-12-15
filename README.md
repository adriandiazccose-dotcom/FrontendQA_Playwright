# Frontend QA Automation - Sauce Demo

## 1. Descripción del proyecto

Este proyecto tiene como objetivo automatizar pruebas funcionales de la página web Sauce Demo utilizando Playwright y Cucumber con JavaScript.

Se utiliza el modelo Page Object Model (POM) para organizar el código y facilitar el mantenimiento de las pruebas.

## 2. Tecnologías utilizadas

- JavaScript
- Node.js
- Playwright
- Cucumber
- Git
- GitHub
- IntelliJ IDEA

## 3. Estructura del proyecto

```text
FrontendQA_Playwright/
│
├── features/
│   ├── step-definitions/
│   │   └── login.steps.js
│   ├── login.feature
│   ├── cart.feature
│   └── checkout.feature
│
├── pages/
│   ├── LoginPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
│
├── support/
├── cucumber.js
├── package.json
├── package-lock.json
└── .gitignore
```

## 4. Instalación

Clonar el repositorio:

```bash
git clone https://github.com/adriandiazccose-dotcom/FrontendQA_Playwright.git
```

Ingresar a la carpeta:

```bash
cd FrontendQA_Playwright
```

Instalar las dependencias:

```bash
npm install
```

## 5. Ejecución de las pruebas

Para ejecutar los escenarios automatizados:

```bash
npx cucumber-js
```

## 6. Casos de prueba implementados

### Inicio de sesión
- Verificar el inicio de sesión con credenciales válidas.
- Verificar el comportamiento del usuario bloqueado.

### Carrito de compras
- Agregar el producto Sauce Labs Backpack al carrito.
- Verificar que el producto aparezca correctamente.

### Finalización de compra
- Completar los datos del comprador.
- Continuar con el proceso de compra.
- Finalizar la compra y verificar el mensaje de confirmación.

## 7. Usuarios de prueba

Aplicación: https://www.saucedemo.com/

- Usuario estándar: `standard_user`
- Usuario bloqueado: `locked_out_user`
- Contraseña de demostración: `secret_sauce`

## 8. Resultados

Las pruebas automatizadas ejecutadas hasta el momento muestran:

- 4 escenarios aprobados.
- 27 pasos aprobados.
- 0 pasos fallidos.

## 9. Autor

Proyecto desarrollado como parte del desafío de automatización de pruebas QA.
