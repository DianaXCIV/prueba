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
  "id": "sec1-funcionesinversas",
  "level": "1",
  "url": "sec1-funcionesinversas.html",
  "type": "Sección",
  "number": "1.1",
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
  "number": "1.1.1",
  "title": "",
  "body": "      "
},
{
  "id": "prop-eqinversainyectiva",
  "level": "2",
  "url": "sec1-funcionesinversas.html#prop-eqinversainyectiva",
  "type": "Proposición",
  "number": "1.1.2",
  "title": "",
  "body": "  Una función es invertible si, y sólo si, es inyectiva.   "
},
{
  "id": "def-funinversa",
  "level": "2",
  "url": "sec1-funcionesinversas.html#def-funinversa",
  "type": "Definición",
  "number": "1.1.3",
  "title": "",
  "body": "  Si una función es invertible, entonces su inversa se define por    "
},
{
  "id": "prop-domranginv",
  "level": "2",
  "url": "sec1-funcionesinversas.html#prop-domranginv",
  "type": "Proposición",
  "number": "1.1.4",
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
