
MERK!

I tutorialet hos THREEjs foretrukket de å ha The Big Three inne på toppen av dokumentet (scene, camera, render):
* scene
* kamera
* renderer
* geometri
* `scene.add(geometri)`
* kameraposisjon
* hvordan renderer skal få lov til å rendre ting
  * `document.body.appendChild(renderer.domElement)`
  * la til en animasjon som jeg aktiverer via setAnimationLoop

ZTM foretrakk heller:
* scene
* geometri
* `scene.add(geometri)`
* kamera
* lage en variabel av hva enn anker han ønsker å bruke i html-en istedenfor å til render som et domelementbarn til dokumentet
* renderer
* sette den variabelen som verdien han mater til det valgfrie parametret til renderer
* sett størrelse på render
* si at rendrer skal rendre
  * `renderer.render(scene, camera)`

For rent morro skyld kalte jeg kuben for "William" <3