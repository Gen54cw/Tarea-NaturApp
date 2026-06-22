# NaturApp S12 Firebase

Aplicación móvil de productos naturales desarrollada con React Native, Expo Router y Firebase.

## Requisitos

- Node.js 18 o superior
- npm 9 o superior
- Expo Go en el celular, o emulador Android/iOS
- Cuenta de Firebase, si deseas usar backend real

## Instalación rápida

```powershell
cd NaturApp_S12_Firebase
npm install
npx expo start -c
```

La app puede abrir sin configurar Firebase porque trae datos locales de respaldo.

## Configurar Firebase

1. Entra a Firebase Console.
2. Crea un proyecto.
3. Agrega una app web.
4. Copia la configuración del SDK.
5. Reemplaza los valores de `src/services/firebaseConfig.js`.
6. Habilita Authentication con Email/Password.
7. Crea Firestore Database en modo de prueba para desarrollo.
8. Habilita Storage si quieres subir imágenes.

Luego ejecuta:

```powershell
npm run seed
npx expo start -c
```

## Correcciones incluidas

Este ZIP ya incluye correcciones sobre el documento base:

- `useCart.js` usa `data.items`, no el objeto completo.
- El carrito guarda y actualiza por `productId`.
- `useOrders.js` llama correctamente a `OrderService.create(userId, orderData)`.
- `checkout.js` usa `shippingAddress` para coincidir con el servicio.
- El seed usa `isActive: true`, no `active: true`.
- Se agregaron `app/index.js`, `babel.config.js`, `metro.config.js` y README.
- El fallback de autenticación local mantiene el usuario entre pantallas durante la sesión.

## Estructura

```text
app/                 Pantallas con Expo Router
src/components/      Componentes reutilizables
src/hooks/           ViewModels con Custom Hooks
src/services/        Firebase, Firestore y Storage
scripts/             Seed de Firestore
```
