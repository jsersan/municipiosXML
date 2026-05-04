let municipioMensaje, provinciaMensaje, provinciasArray, municipiosArray;
let peticion = null;

function inicializa_xhr() {
  if (window.XMLHttpRequest) {
    return new XMLHttpRequest(); 
  } else if (window.ActiveXObject) {
    return new ActiveXObject("Microsoft.XMLHTTP"); 
  } 
}

function muestraProvincias() {
  if (peticion.readyState == 4) {
    if (peticion.status == 200) {
      document.getElementById("mensaje").innerHTML = "";
      var lista = document.getElementById("provincia");
      var documento_xml = peticion.responseXML;

      var provincias = documento_xml.getElementsByTagName("provincias")[0];
      var lasProvincias = provincias.getElementsByTagName("provincia");

      provinciasArray = lasProvincias;
      console.log(provinciasArray);

      lista.options[0] = new Option("- Seleccione una provincia -");
      
      // Método 1: Crear elementos Option() y añadirlos a la lista
      for(i=0; i<lasProvincias.length; i++) {
        var codigo = lasProvincias[i].getElementsByTagName("codigo")[0].firstChild.nodeValue;
        var nombre = lasProvincias[i].getElementsByTagName("nombre")[0].firstChild.nodeValue;
        lista.options[i+1] = new Option(nombre, codigo);
      }
    }
  }
}

function cargaMunicipios() {
  var lista = document.getElementById("provincia");
  var provincia = lista.options[lista.selectedIndex].value;
  if (provincia == "- Seleccione una provincia -"){
    console.log("dentro");
    document.getElementById("mensaje").innerHTML = "";
    let listaMunicipio = document.getElementById("municipio");
    listaMunicipio.value = "- Seleccione un municipio -";
    listaMunicipio.length = 1;
  }
  if(!isNaN(provincia)) {
    peticion = inicializa_xhr();
    if (peticion) {
      peticion.onreadystatechange = muestraMunicipios;
      peticion.open("POST", "../servidor/cargaMunicipiosXML.php?nocache=" + Math.random(), true);
      peticion.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
      peticion.send("provincia=" + provincia);
    }
  }
}

function muestraMunicipios() {
  if (peticion.readyState == 4) {
    if (peticion.status == 200) {
      document.getElementById("mensaje").innerHTML = "";
      var lista = document.getElementById("municipio");
      lista.lastIndex = 0;
      var documento_xml = peticion.responseXML;

      var municipios = documento_xml.getElementsByTagName("municipios")[0];
      var losMunicipios = municipios.getElementsByTagName("municipio");
      municipiosArray = losMunicipios;
      municipioMensaje = municipiosArray[municipio];
      console.log(municipiosArray);

      // Borrar elementos anteriores
      lista.options.length = 0;
      lista.options[0]= new Option("- Seleccione un municipio -")
      
      // Se utiliza el método de crear elementos Option() y añadirlos a la lista
      for(i=1; i<=losMunicipios.length; i++) {
        var codigo = losMunicipios[i-1].getElementsByTagName("codigo")[0].firstChild.nodeValue;
        var nombre = losMunicipios[i-1].getElementsByTagName("nombre")[0].firstChild.nodeValue;
        lista.options[i] = new Option(nombre, codigo);
      }

    }
  }
}

window.onload = function() {
  peticion = inicializa_xhr();
  if(peticion) {
    peticion.onreadystatechange = muestraProvincias;
    peticion.open("GET", "../servidor/cargaProvinciasXML.php?nocache="+Math.random(), true);
    peticion.send(null);
  }

  document.getElementById("provincia").onchange = cargaMunicipios;
  document.getElementById("municipio").onchange = mostrarMensaje;
}

function mostrarMensaje() {

    console.log("Provincia:"+provincia.value);
    console.log("Municipio:"+municipio.value);

    let provinciaSelect = document.getElementById("provincia");
    let provinciaSeleccionada = provinciaSelect.options[provinciaSelect.selectedIndex];

    let noombreProvincia = provinciaSeleccionada.text;

    let municipioSelect = document.getElementById("municipio");
    let municipioSeleccionado = municipioSelect.options[municipioSelect.selectedIndex];
    console.log(municipioSeleccionado.index);

    let nombreProvincia = provinciaSeleccionada.text;
    let nombreMunicipio = municipioSeleccionado.text;
    console.log(provinciaSeleccionada.index)

    if (((parseInt(municipioSeleccionado.index) !== 0) && (provinciaSeleccionada.index !== 0))) {
        document.getElementById("mensaje").innerHTML = "<br>Ha elegido la provincia de <b> " + nombreProvincia + "</b> y el municipio de <b>" + nombreMunicipio + "</b></br>";
    } else if ((municipioSeleccionado.index === 0) || (provinciaSeleccionada.index === 0)) {
        document.getElementById("mensaje").innerHTML = "";
    }
}