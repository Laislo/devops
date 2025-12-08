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
### 4. CD - Felhő szolgáltatás használata

**Microsoft Azure**
(Szolgáltatás: **Azure App Service for Containers** - Linux OS)

### Deploy Lépések (röviden)

1.  **Image forrásának előkészítése:** Az alkalmazás Docker image-ének feltöltése a Docker Hub-ra a következő névvel: `<felhasználónév>/r62400-devops:v1`.
Docker Image feltöltése: A korábban elkészített image-et (r62400-devops:v1) fel kell tölteni a Docker Hub-ra.

https://hub.docker.com/r/laislo/r62400-devops

```
# A <felhasználónév> helyére a Docker Hub felhasználónév kerül
docker tag r62400-devops:v1 <felhasználónév>/r62400-devops:v1
docker push <felhasználónév>/r62400-devops:v1
```
2.  **Azure App Service létrehozása:** Bejelentkezés az Azure Portalra, majd egy új **Web App** (Webalkalmazás) erőforrás létrehozása.
3.  **Futtatási beállítások:**
    * **Publish (Közzététel):** `Docker Container`
    * **Operációs Rendszer:** `Linux`
    * **Díjszabás:** Kiválasztva a **Free (F1)** vagy a **Basic (B1)** ingyenes/alacsony költségű szint (Free Tier).
    * **Image beállítása:** A **Container Settings** alatt beállítva az **Image Source** mint `Docker Hub`, és megadva az image neve (`<felhasználónév>/r62400-devops:v1`).
4.  **Létrehozás és Elérés:** Az App Service létrehozása után az Azure lekéri az image-et a Docker Hub-ról, és elindítja a konténert a 8080-as porton.

### Publikus URL

Az alkalmazás az Azure által generált nyilvános URL-en érhető el. Mivel a 8080-as konténer portot az Azure automatikusan a publikus 80-as portra irányítja át, az alkalmazás a fő URL-en válaszol:

Az alkalmazást nem sikerült időre életre kelteni, ezért az URL nincs itt. A feladat ezen részét nem sikerült teljes mértékben végrehajtani.
