# municipiosXML

![Estado](https://img.shields.io/badge/estado-activo-brightgreen)
![Formato](https://img.shields.io/badge/formato-XML-blue)
![Idioma](https://img.shields.io/badge/idioma-espa%C3%B1ol-yellow)
![Licencia](https://img.shields.io/badge/licencia-consultar%20LICENSE-lightgrey)

Colección de datos de los municipios de España en formato **XML**, pensada para facilitar su consulta, reutilización e integración en aplicaciones web, escritorio, procesos ETL y proyectos de datos abiertos.

El objetivo del proyecto es ofrecer una fuente única, legible por máquinas y sencilla de versionar, con la información básica de cada municipio y sus relaciones territoriales (provincia y comunidad autónoma).

---

## Tabla de contenidos

- [Descripción](#descripción)
- [Características](#características)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Formato de los datos](#formato-de-los-datos)
- [Campos disponibles](#campos-disponibles)
- [Ejemplos de uso](#ejemplos-de-uso)
  - [Python](#python)
  - [JavaScript](#javascript)
  - [XPath](#xpath)
  - [XSLT](#xslt)
  - [Línea de comandos](#línea-de-comandos)
- [Validación](#validación)
- [Actualización de los datos](#actualización-de-los-datos)
- [Casos de uso](#casos-de-uso)
- [Buenas prácticas](#buenas-prácticas)
- [Contribuir](#contribuir)
- [Licencia](#licencia)
- [Autor](#autor)

---

## Descripción

`municipiosXML` recopila los municipios de España en un documento XML estructurado. Cada registro incluye, como mínimo, el código oficial del municipio, su denominación y la provincia a la que pertenece. La estructura jerárquica permite recorrer fácilmente comunidades autónomas, provincias y municipios.

El formato XML resulta especialmente útil cuando se necesita:

- Intercambiar datos entre sistemas heterogéneos.
- Validar la estructura mediante un esquema XSD.
- Transformar la información con XSLT.
- Consultar los datos con XPath o XQuery.
- Mantener un histórico de cambios legible en Git.

> España cuenta con 8.132 municipios y el código oficial de cada uno se compone de cinco dígitos: los dos primeros identifican la provincia y los tres restantes el municipio dentro de ella.

---

## Características

- Datos estructurados y jerárquicos en XML.
- Codificación UTF-8 compatible con caracteres como `ñ`, `á`, `ü` y `ç`.
- Códigos oficiales de municipio y provincia.
- Información territorial organizada por comunidad autónoma y provincia.
- Formato abierto, reutilizable y apto para control de versiones.
- Ejemplos de consumo en Python, JavaScript, XPath y XSLT.
- Sin dependencias de servidor: los ficheros pueden usarse directamente.

---

## Estructura del repositorio

La organización puede variar según la versión del conjunto de datos. Una estructura habitual es la siguiente:

```text
municipiosXML/
├── data/
│   ├── municipios.xml          # Documento principal con todos los municipios
│   ├── provincias.xml          # Provincias y su relación con las comunidades
│   └── comunidades.xml         # Comunidades y ciudades autónomas
├── schemas/
│   └── municipios.xsd          # Esquema XML para validación
├── examples/
│   ├── leer_municipios.py
│   └── leer_municipios.js
├── scripts/
│   └── generar_xml.py          # Utilidad de regeneración o normalización
├── LICENSE
└── README.md
```

Si tu copia no incluye alguno de estos directorios, consulta el árbol real del repositorio antes de ejecutar los ejemplos.

---

## Requisitos

Para consultar los ficheros no se necesita ninguna dependencia especial: basta con un editor de texto, un navegador o cualquier librería capaz de leer XML.

Para ejecutar los ejemplos y validaciones se recomienda:

- **Python 3.9 o superior** (incluye `xml.etree.ElementTree` en la biblioteca estándar).
- **Node.js 18 o superior** si se utilizan ejemplos JavaScript.
- **libxml2** (`xmllint`) para validar y formatear desde la terminal.
- **Git** para clonar el repositorio.

---

## Instalación

Clona el repositorio y accede a su directorio:

```bash
git clone https://github.com/jsersan/municipiosXML.git
cd municipiosXML
```

También puedes descargar el archivo ZIP desde GitHub y descomprimirlo localmente.

Si el proyecto incluye un esquema XSD, valida el documento principal antes de usarlo:

```bash
xmllint --noout --schema schemas/municipios.xsd data/municipios.xml
```

---

## Formato de los datos

El documento principal sigue una estructura jerárquica. Este es un ejemplo orientativo del formato:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<municipios>
  <comunidad autonomica="País Vasco" codigo="16">
    <provincia codigo="48" nombre="Bizkaia">
      <municipio codigo="48020">
        <nombre>Bilbao</nombre>
        <nombreCompleto>Bilbao</nombreCompleto>
        <poblacion>348089</poblacion>
        <superficie>41.60</superficie>
        <latitud>43.2630</latitud>
        <longitud>-2.9350</longitud>
      </municipio>
      <municipio codigo="48013">
        <nombre>Barakaldo</nombre>
        <nombreCompleto>Barakaldo</nombreCompleto>
        <poblacion>101229</poblacion>
        <superficie>29.39</superficie>
        <latitud>43.2964</latitud>
        <longitud>-2.9880</longitud>
      </municipio>
    </provincia>
  </comunidad>
</municipios>
```

Los nombres de los nodos y los campos opcionales pueden diferir según la versión. Verifica siempre el esquema o el documento real antes de escribir código de producción.

---

## Campos disponibles

| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| `codigo` | Texto | Sí | Código oficial de cinco dígitos del municipio. |
| `nombre` | Texto | Sí | Denominación oficial del municipio. |
| `nombreCompleto` | Texto | No | Denominación extendida o con artículo. |
| `provincia` | Texto | Sí | Provincia a la que pertenece el municipio. |
| `codigoProvincia` | Texto | Sí | Código de dos dígitos de la provincia. |
| `comunidad` | Texto | No | Comunidad o ciudad autónoma. |
| `poblacion` | Entero | No | Número de habitantes, según la fuente y el año indicados. |
| `superficie` | Decimal | No | Superficie en kilómetros cuadrados. |
| `latitud` | Decimal | No | Latitud en grados decimales (WGS84). |
| `longitud` | Decimal | No | Longitud en grados decimales (WGS84). |

> Los datos de población, superficie y coordenadas son opcionales y dependen de la fuente utilizada. Comprueba la fecha de actualización antes de compararlos con otras bases de datos.

---

## Ejemplos de uso

### Python

Leer todos los municipios y mostrar su código y nombre:

```python
import xml.etree.ElementTree as ET

arbol = ET.parse("data/municipios.xml")
raiz = arbol.getroot()

for municipio in raiz.iter("municipio"):
    codigo = municipio.get("codigo")
    nombre = municipio.findtext("nombre")
    print(codigo, nombre)
```

Buscar un municipio por nombre:

```python
import xml.etree.ElementTree as ET

arbol = ET.parse("data/municipios.xml")
raiz = arbol.getroot()

objetivo = "Bilbao"
for municipio in raiz.iter("municipio"):
    if municipio.findtext("nombre") == objetivo:
        print(municipio.get("codigo"), municipio.findtext("nombre"))
        break
```

### JavaScript

Leer el XML en el navegador con `DOMParser`:

```javascript
const respuesta = await fetch("data/municipios.xml");
const texto = await respuesta.text();
const parser = new DOMParser();
const xml = parser.parseFromString(texto, "application/xml");

const municipios = xml.querySelectorAll("municipio");
municipios.forEach((municipio) => {
  const codigo = municipio.getAttribute("codigo");
  const nombre = municipio.querySelector("nombre")?.textContent;
  console.log(codigo, nombre);
});
```

### XPath

Obtener todos los municipios de una provincia concreta:

```xpath
/municipios/comunidad/provincia[@nombre="Bizkaia"]/municipio
```

Obtener el nombre de un municipio por su código:

```xpath
/municipios/comunidad/provincia/municipio[@codigo="48020"]/nombre/text()
```

### XSLT

Transformar el XML a una tabla HTML:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

  <xsl:output method="html" encoding="UTF-8"/>

  <xsl:template match="/">
    <table>
      <tr><th>Código</th><th>Municipio</th></tr>
      <xsl:for-each select="//municipio">
        <tr>
          <td><xsl:value-of select="@codigo"/></td>
          <td><xsl:value-of select="nombre"/></td>
        </tr>
      </xsl:for-each>
    </table>
  </xsl:template>

</xsl:stylesheet>
```

### Línea de comandos

Contar municipios con `xmllint` y `grep`:

```bash
grep -c "<municipio" data/municipios.xml
```

Formatear el XML para facilitar su lectura:

```bash
xmllint --format data/municipios.xml > municipios_formateado.xml
```

---

## Validación

Si el repositorio incluye un esquema XSD, valida el documento con:

```bash
xmllint --noout --schema schemas/municipios.xsd data/municipios.xml
```

Una validación correcta devuelve un mensaje similar a:

```text
data/municipios.xml validates
```

También puedes comprobar que el XML está bien formado, aunque no exista un esquema:

```bash
xmllint --noout data/municipios.xml
```

---

## Actualización de los datos

Los datos territoriales cambian con el tiempo: pueden crearse, fusionarse o desaparecer municipios, y las cifras de población se actualizan periódicamente. Si el repositorio incluye un script de generación, el flujo recomendado es:

1. Descargar la fuente oficial actualizada.
2. Ejecutar el script de normalización o generación.
3. Validar el XML resultante contra el esquema.
4. Revisar el diff para detectar altas, bajas y cambios de denominación.
5. Actualizar el README o el CHANGELOG con la fecha de la nueva versión.
6. Crear un commit descriptivo.

Ejemplo de commit:

```bash
git add data/municipios.xml
git commit -m "Actualiza municipios a enero de 2026"
```

---

## Casos de uso

- Formularios con selects dependientes de comunidad, provincia y municipio.
- Aplicaciones de geolocalización y mapas.
- Sistemas de facturación o CRM que necesitan validar direcciones.
- Procesos ETL y almacenes de datos territoriales.
- Análisis demográfico y estudios de población.
- Generación de informes, catálogos y documentos.
- Pruebas automatizadas que requieren un conjunto estable de municipios.

---

## Buenas prácticas

- No modifiques manualmente el XML principal si existe un script de generación.
- Conserva la codificación UTF-8 y evita convertirla a otros juegos de caracteres.
- Valida el documento después de cada cambio.
- No uses el nombre del municipio como clave única: utiliza el código oficial.
- Ten en cuenta que un municipio puede tener varias denominaciones o formas cooficiales.
- Si publicas datos derivados, indica la fecha de la versión y la fuente original.
- Revisa los cambios de población y superficie antes de comparar años distintos.

---

## Contribuir

Las contribuciones son bienvenidas. Para proponer una mejora:

1. Abre una incidencia describiendo el problema o la mejora.
2. Crea una rama con un nombre descriptivo.
3. Realiza los cambios y valida el XML.
4. Envía una pull request explicando qué se ha modificado y por qué.

Si detectas un error en un municipio, indica el código oficial, el valor actual, el valor propuesto y la fuente que respalda el cambio.

---

## Licencia

Consulta el archivo `LICENSE` del repositorio para conocer las condiciones exactas de uso y redistribución. Si no existe, contacta con el autor antes de reutilizar los datos con fines comerciales.

Los datos territoriales pueden estar sujetos a las condiciones de la fuente original. Cita siempre la procedencia y la fecha de consulta.

---

## Autor

Proyecto mantenido por **jsersan**.

- GitHub: [@jsersan](https://github.com/jsersan)
- Repositorio: [jsersan/municipiosXML](https://github.com/jsersan/municipiosXML)

---

## Agradecimientos

A las administraciones públicas y proyectos de datos abiertos que publican información territorial y demográfica en España, y a todas las personas que contribuyen a mantener este conjunto de datos actualizado.
