# Hello World Express alkalmazás

Ez egy minimális, HTTP-n elérhető alkalmazás, amely Node.js-t és Express keretrendszert használ.

## Előfeltételek

A projekt futtatásához szükséges, hogy telepítve legyen a **Node.js** és az **npm** (Node Package Manager).

## Build és Futtatás

Kövesse az alábbi lépéseket az alkalmazás elindításához:

### 1. Függőségek telepítése (Build előkészítése)

Először navigáljon a projekt gyökérkönyvtárába, majd telepítse a szükséges Node.js modulokat:

```bash
npm install
```

### 2. Futtatás

```bash
npm start
```

Miután elindult, az alkalmazás elérhető a böngészőben:

http://localhost:8080

## 3. Dockerizálás

Az alkalmazás Docker konténerben is futtatható. Ehhez a projekt tartalmazza a **`Dockerfile`**-t.

### 3.1. Image buildelése

A helyi Docker image elkészítéséhez futtassa az alábbi parancsot a projekt gyökérkönyvtárában. A képnek (image) a **`r62400-devops:v1`** nevet adjuk:

```bash
docker build -t r62400-devops:v1 .
```

Miután elindult, az alkalmazás elérhető a böngészőben:

http://localhost:8080

### 3.2. Konténer futtatása

```bash
docker run -d -p 8080:8080 --name r62400-hello-container r62400-devops:v1
```
