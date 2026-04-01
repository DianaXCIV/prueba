var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "front-colophon",
  "level": "1",
  "url": "front-colophon.html",
  "type": "Colofón",
  "number": "",
  "title": "Colofón",
  "body": "  "
},
{
  "id": "sec1-ch0-ecuaciones",
  "level": "1",
  "url": "sec1-ch0-ecuaciones.html",
  "type": "Sección",
  "number": "1.1",
  "title": "Ecuaciones",
  "body": " Ecuaciones  Una ecuación es una igualdad entre dos expresiones algebraicas que contienen al menos una incógnita (variable). A las ecuaciones se les puede asignar un valor de verdad dependiendo de los valores que tomen las incógnitas.     es una ecuación. Note que es falsa para , porque , y es verdadera para , porque .        Decimos que un valor, o unos valores, satisface(n) una ecuación si al evaluar la ecuación con dicho(s) valor(es), la igualdad se cumple. Esto es, si la expresión resultante de reemplazar la variable por dicho valor es verdadera.  Las ecuaciones que estaremos trabajando tienen a lo más, dos variables.  Las ecuaciones con dos variables son de especial interés en este curso porque ellas establecen una relación entre dichas cantidades. Y uno de los objetivos principales de este curso es el análisis y la clasificación de los tipos de relaciones entre variables, y de ver cómo cambia una variable cuando se dan cambios en la otra.  Estas relaciones entre variables se pueden describir de distintas maneras.   De manera verbal , el número se obtiene de aumentar en tres el doble del otro número .  De manera algebraica , .  De manera numérica , con una tabla de valores como la siguiente. En esta se escogen valores arbitrarios para , y se calculan los correspondientes valores de . En la tabla también se mostrarán los pares ordenados , arreglos de números donde el primer elemento es el valor de y el segundo es el valor de , que satisfacen la ecuación .               De manera gráfica ,   Gráfica de la solución de la ecuación       Analice las siguientes ecuaciones y describa cómo se relacionan e verbal, numérica o algebraicamente. Adicionalmente, escriba 3 parejas de puntos que satisfagan cada ecuación.     ssdsfsdvcds     "
},
{
  "id": "sec1-ch0-ecuaciones-2",
  "level": "2",
  "url": "sec1-ch0-ecuaciones.html#sec1-ch0-ecuaciones-2",
  "type": "Párrafo (with a defined term)",
  "number": "",
  "title": "",
  "body": "ecuación "
},
{
  "id": "sec1-ch0-ecuaciones-3",
  "level": "2",
  "url": "sec1-ch0-ecuaciones.html#sec1-ch0-ecuaciones-3",
  "type": "Ejemplo",
  "number": "1.1.1",
  "title": "",
  "body": "   es una ecuación. Note que es falsa para , porque , y es verdadera para , porque .       "
},
{
  "id": "sec1-ch0-ecuaciones-4",
  "level": "2",
  "url": "sec1-ch0-ecuaciones.html#sec1-ch0-ecuaciones-4",
  "type": "Párrafo (with a defined term)",
  "number": "",
  "title": "",
  "body": "satisface(n) "
},
{
  "id": "sec1-ch0-ecuaciones-8-3-1",
  "level": "2",
  "url": "sec1-ch0-ecuaciones.html#sec1-ch0-ecuaciones-8-3-1",
  "type": "Párrafo (with a defined term)",
  "number": "",
  "title": "",
  "body": "pares ordenados "
},
{
  "id": "exercises-ecuaciones-1",
  "level": "2",
  "url": "sec1-ch0-ecuaciones.html#exercises-ecuaciones-1",
  "type": "Ejercicio",
  "number": "1.1.1",
  "title": "",
  "body": "  Analice las siguientes ecuaciones y describa cómo se relacionan e verbal, numérica o algebraicamente. Adicionalmente, escriba 3 parejas de puntos que satisfagan cada ecuación.     ssdsfsdvcds   "
},
{
  "id": "sec1-funcionesinversas",
  "level": "1",
  "url": "sec1-funcionesinversas.html",
  "type": "Sección",
  "number": "2.1",
  "title": "Funciones inversas",
  "body": " Funciones inversas  Una función es inyectiva o uno a uno , si para todo existe un ÚNICO , tal que .  En otras palabras, toda salida de la función proviene de una única entrada.           Una función es invertible si, y sólo si, es inyectiva.      Si una función es invertible, entonces su inversa se define por       Si es invertible, entonces   y .  , para todo .  , para todo .     "
},
{
  "id": "sec1-funcionesinversas-2",
  "level": "2",
  "url": "sec1-funcionesinversas.html#sec1-funcionesinversas-2",
  "type": "Párrafo (with a defined term)",
  "number": "",
  "title": "",
  "body": "inyectiva uno a uno "
},
{
  "id": "sec1-funcionesinversas-4",
  "level": "2",
  "url": "sec1-funcionesinversas.html#sec1-funcionesinversas-4",
  "type": "Ejemplo",
  "number": "2.1.1",
  "title": "",
  "body": "      "
},
{
  "id": "prop-eqinversainyectiva",
  "level": "2",
  "url": "sec1-funcionesinversas.html#prop-eqinversainyectiva",
  "type": "Proposición",
  "number": "2.1.2",
  "title": "",
  "body": "  Una función es invertible si, y sólo si, es inyectiva.   "
},
{
  "id": "def-funinversa",
  "level": "2",
  "url": "sec1-funcionesinversas.html#def-funinversa",
  "type": "Definición",
  "number": "2.1.3",
  "title": "",
  "body": "  Si una función es invertible, entonces su inversa se define por    "
},
{
  "id": "prop-domranginv",
  "level": "2",
  "url": "sec1-funcionesinversas.html#prop-domranginv",
  "type": "Proposición",
  "number": "2.1.4",
  "title": "",
  "body": "  Si es invertible, entonces   y .  , para todo .  , para todo .    "
},
{
  "id": "backmatter-2",
  "level": "1",
  "url": "backmatter-2.html",
  "type": "Colofón",
  "number": "",
  "title": "Colofón",
  "body": " This book was authored in PreTeXt .  "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
