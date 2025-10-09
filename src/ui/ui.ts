import { calculaTicket, getPorcentajeIVA } from '../controller/motor';
import { productos, ResultadoLineaTicket, ResultadoTotalTicket, TotalPorTipoIva } from '../model/model';

const getFecha = ():string => {
   const date = new Date();
   let fecha = `
      ${date.getDate()}/${date.getMonth()+1}/${date.getFullYear()} - 
      ${date.getHours()}:${date.getMinutes()}`;
   
   return fecha;
}


const generaContenedor = <T>(tipoElemento:string, clase:string, contenido?:T):object => {

   let nuevaCapa = document.createElement(tipoElemento);
   if (nuevaCapa && nuevaCapa instanceof HTMLDivElement
      || nuevaCapa && nuevaCapa instanceof HTMLSpanElement) {
      if (clase && clase !== "") {
         nuevaCapa.classList.add(clase);
      }
      if (typeof contenido === "number"){ 
         nuevaCapa.innerHTML = (contenido.toFixed(2)).toString();

      } else if (contenido) {
         nuevaCapa.innerHTML = contenido.toString();
      }
   }
   return nuevaCapa;

}

/**
 * Utilizando generaContenedor(), crea div de cada fila y un span para cada
 * dato del producto y los incluye en el div.
 * @param fila {ResultadoLineaTicket} Datos de cada producto
 * @returns {object} Devuelve DIV de cada fila de producto completo
 */
const getProductos = (fila:ResultadoLineaTicket):object => {
   
   const divFila = generaContenedor("div", "fila");
   if (divFila && divFila instanceof HTMLDivElement){
      let nombre = generaContenedor("span","",fila.nombre);
      let cantidad = generaContenedor("span","",fila.cantidad.toFixed(0));
      let precioSinIva = generaContenedor("span","",fila.precioSinIVA.toFixed(2));
      let iva = generaContenedor("span","",(fila.precioConIVA - fila.precioSinIVA).toFixed(2));
      let precioConIva = generaContenedor("span","",fila.precioConIVA.toFixed(2));
      let total = generaContenedor("span","",`${(fila.precioConIVA * fila.cantidad).toFixed(2)} €`);
      
      (nombre && nombre instanceof HTMLSpanElement) && divFila.appendChild(nombre);
      (cantidad && cantidad instanceof HTMLSpanElement) && divFila.appendChild(cantidad);
      (precioSinIva && precioSinIva instanceof HTMLSpanElement) && divFila.appendChild(precioSinIva);
      (iva && iva instanceof HTMLSpanElement) && divFila.appendChild(iva);
      (precioConIva && precioConIva instanceof HTMLSpanElement) && divFila.appendChild(precioConIva);
      (total && total instanceof HTMLSpanElement) && divFila.appendChild(total);

   }
   return divFila;
}

const muestraFecha = (fecha:string):void => {
   const divFecha = document.getElementById("fecha");
   if (divFecha && divFecha instanceof HTMLSpanElement) {
      divFecha.innerHTML = `Fecha: ${fecha}`;
   }
}

const muestraProductos = (lineas:ResultadoLineaTicket[]):void => {
   const divProductos = document.getElementById("productos");

   if (divProductos && divProductos instanceof HTMLDivElement) {
      // Recorre la fila de cada producto recibido y lo añade sobre div#productos
      lineas.forEach(fila => {
         let divFila = getProductos(fila);
         (divFila && divFila instanceof HTMLDivElement) && 
         divProductos.appendChild(divFila);

      });
   }
}
const muestraTotales = (total:ResultadoTotalTicket):void => {
   const divTotalIva = document.getElementById("total-iva");
   if (divTotalIva && divTotalIva instanceof HTMLDivElement) {
      divTotalIva.innerHTML = `IVA Total: ${total.totalIva} €`;
   }
   const divSinIva = document.getElementById("sin-iva");
   if (divSinIva && divSinIva instanceof HTMLDivElement) {
      divSinIva.innerHTML = `Total sin IVA: ${total.totalSinIva} €`;
   }
   const divTotal = document.getElementById("total");
   if (divTotal && divTotal instanceof HTMLDivElement) {
      divTotal.innerHTML = `Total: ${total.totalConIva} €`;
   }
}


const muestraDesgloseIva = (desgloseIva:TotalPorTipoIva[]):void => {
   const divDesgloseIva = document.getElementById("desglose-iva");
   if (divDesgloseIva && divDesgloseIva instanceof HTMLDivElement) {
      desgloseIva.forEach(tipoIva => {
         if (tipoIva.cuantia !== 0) {
            const porcentaje = getPorcentajeIVA(tipoIva.tipoIva);

            const filaIva = generaContenedor("div","fila-iva");
            const iva = generaContenedor("span","",`${tipoIva.tipoIva}: ${porcentaje} %`);
            const cuantiaIva = generaContenedor("span","",tipoIva.cuantia);

            if (filaIva && filaIva instanceof HTMLDivElement
               && iva && iva instanceof HTMLSpanElement
               && cuantiaIva && cuantiaIva instanceof HTMLSpanElement){
               filaIva.appendChild(iva);
               filaIva.appendChild(cuantiaIva);
               
               divDesgloseIva.appendChild(filaIva);
            }
         }
      })
   }
}

export const generaTicket = ():void => {
   
   const ticketFinal = calculaTicket(productos);
   const { lineas, desgloseIva, total } = ticketFinal;


   muestraFecha(getFecha());

   muestraProductos(lineas);

   muestraTotales(total);

   muestraDesgloseIva(desgloseIva);
   
}
