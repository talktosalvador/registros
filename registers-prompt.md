Te adjunto index.html y sw.js, mi página personal de registros: contadores (gym, proteína), pagos, calendario, ejercicios, historial y respaldo. Está en GitHub Pages y sincroniza con Firebase (inicio de sesión con Google y Firestore). La uso en computadora y celular, y ya tiene datos reales.

Quiero estos cambios:
1. [escribe aquí el cambio]

Reglas:
- Lee todo el código antes de cambiar algo.
- No cambies firebaseConfig, la ruta usuarios/{uid}/datos, los nombres de los documentos (config, i_, m_, s_) ni las claves de localStorage.
- Si agregas un tipo de dato nuevo, inclúyelo en separar(), juntar(), inicial() y el respaldo. Los datos y respaldos actuales deben seguir funcionando.
- Todo cambio de datos debe pasar por guardar() para que se sincronice.
- Mantén el uso sin internet. Si cambias la versión de Firebase, cámbiala en index.html y en sw.js, y sube el número de la caché.
- Si hay que cambiar las reglas de Firestore, avísame y dame las nuevas.
- No quites ni cambies funciones que no te pedí.
- Si algo no está claro, pregúntame antes de empezar.
- Dame los archivos modificados completos y dime qué debo probar.