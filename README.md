# StockLogiX Mobile

Aplicación móvil desarrollada con React Native y Expo para la gestión de inventarios de refacciones.

## Descripción

StockLogiX Mobile permite consultar inventario, registrar movimientos de entrada y salida, así como administrar refacciones desde dispositivos móviles de forma rápida e intuitiva.

Esta aplicación consume una API REST independiente encargada de la autenticación, la gestión de usuarios y las operaciones de inventario.

link de la página demostrativa: https://stocklogix-page.nightowlstudio.workers.dev

---

## Funcionalidades

- Consulta de refacciones por número de parte.
- Visualización del inventario disponible.
- Identificación de productos con bajo stock.
- Registro de nuevas refacciones.
- Registro de entradas de inventario.
- Registro de salidas de inventario.
- Consulta de movimientos realizados.
- Autenticación de usuarios.

---

## Tecnologías Utilizadas

- React Native
- Expo
- Expo Router
- TypeScript
- Lucide React Native

---

## Instalación

### Clonar repositorio

bash git clone https://github.com/usuario/StockLogiX-Mobile.git cd StockLogiX-Mobile 

### Instalar dependencias

bash npm install 

### Configurar variables de entorno

Crear un archivo .env en la raíz del proyecto:

env EXPO_PUBLIC_API_URL=http://localhost:3000/api 

> Es necesario contar con una instancia funcional de la API de StockLogiX para utilizar la aplicación.

### Ejecutar proyecto

bash npx expo start 

### Ejecutar en iOS

bash npx expo run:ios 

### Ejecutar en Android

bash npx expo run:android 

---

## Pantallas Principales

### Inventario

Visualización de refacciones mediante filtros:

- Activos
- Alertas
- Bajas

### Consultar

Búsqueda de refacciones por número de parte.

### Altas

Registro de nuevas refacciones.

### Entradas

Registro de entradas de inventario.

### Salidas

Registro de salidas de inventario.

---

## API

Este repositorio contiene únicamente la aplicación móvil.

Las operaciones de autenticación, inventario y movimientos son gestionadas por una API REST independiente.

---

## Autor

Luis Ángel Soto Gálvez

Proyecto desarrollado para la gestión de inventarios de Stock
