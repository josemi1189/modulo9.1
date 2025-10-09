import { LineaTicket, ResultadoLineaTicket, ResultadoTotalTicket, TicketFinal, TipoIva, TotalPorTipoIva } from '../model/model';


export const getPorcentajeIVA = (tipo: TipoIva): number => {
   let iva = 0;

   switch (tipo) {
      case "general": iva = 21;
         break;
      case "reducido": iva = 10;
         break;
      case "superreducidoA": iva = 5;
         break;
      case "superreducidoB": iva = 4;
         break;
      case "superreducidoC":
      case "sinIva": iva = 0;
         break;

      }
      return iva;
}

const getProductos = (productos: LineaTicket[]):ResultadoLineaTicket[] => {
   const resultadoLineaTicket:ResultadoLineaTicket[] = [];
   
   productos.forEach(producto => {
      const { nombre, precio, tipoIva } = producto.producto;
      const cantidad = producto.cantidad;
      const precioConIVA = precio + (precio * (getPorcentajeIVA(tipoIva) / 100));

      const linea:ResultadoLineaTicket = {
         nombre: nombre,
         cantidad: cantidad,
         precioSinIVA: precio,
         tipoIVA: tipoIva,
         precioConIVA: precioConIVA,
      }

      resultadoLineaTicket.push(linea);
   });  
   return resultadoLineaTicket;
}

const getTotalIva = (productosTicket:ResultadoLineaTicket[]):ResultadoTotalTicket => {
   let totalSinIva = productosTicket.reduce((acc, producto) => 
      acc + (producto.precioSinIVA * producto.cantidad), 0 );

   let totalConIva = productosTicket.reduce((acc, producto) => 
      acc + (producto.precioConIVA * producto.cantidad), 0 );

   let totalIva = totalConIva - totalSinIva;

   return ({
      totalConIva: parseFloat(totalConIva.toFixed(2)),
      totalSinIva: parseFloat(totalSinIva.toFixed(2)),
      totalIva: parseFloat(totalIva.toFixed(2)),
   })
}

const desglosePorTipoIva = (resultadoLineaTicket:ResultadoLineaTicket[]):TotalPorTipoIva[] => {
   
   let ivaGeneral = 0;
   let ivaReducido = 0;
   let ivaSuperreducidoA = 0;
   let ivaSuperreducidoB = 0;
   let ivaSuperreducidoC = 0;
   let sinIva = 0;

   resultadoLineaTicket.forEach(producto => {
      let porcentajeIva = getPorcentajeIVA(producto.tipoIVA) / 100;
      if (producto.tipoIVA === "general") { ivaGeneral += producto.precioSinIVA * producto.cantidad * porcentajeIva;}
      if (producto.tipoIVA === "reducido") { ivaReducido += producto.precioSinIVA * producto.cantidad * porcentajeIva;}
      if (producto.tipoIVA === "superreducidoA") { ivaSuperreducidoA += producto.precioSinIVA * producto.cantidad * porcentajeIva;}
      if (producto.tipoIVA === "superreducidoB") { ivaSuperreducidoB += producto.precioSinIVA * producto.cantidad * porcentajeIva;}
      if (producto.tipoIVA === "superreducidoC") { ivaSuperreducidoC += producto.precioSinIVA * producto.cantidad * porcentajeIva;}
      if (producto.tipoIVA === "sinIva") { sinIva += producto.precioSinIVA * producto.cantidad;}
      
   });
   
   const desgloseIva:TotalPorTipoIva[] = [
      {
         tipoIva: 'general',
         cuantia: ivaGeneral,
      },
      {
         tipoIva: 'reducido',
         cuantia: ivaReducido,
      },
      {
         tipoIva: 'superreducidoA',
         cuantia: ivaSuperreducidoA,
      },
      {
         tipoIva: 'superreducidoB',
         cuantia: ivaSuperreducidoB,
      },
      {
         tipoIva: 'superreducidoC',
         cuantia: ivaSuperreducidoC,
      },
      {
         tipoIva: 'sinIva',
         cuantia: sinIva,
      }
   ]
   return desgloseIva;

}

export const calculaTicket = (productos: LineaTicket[]):TicketFinal => {
   
   const resultadoLineaTicket:ResultadoLineaTicket[] = getProductos(productos);
   const resultadoTotalTicket:ResultadoTotalTicket = getTotalIva(resultadoLineaTicket);
   const desglosePorTipoIVA:TotalPorTipoIva[] = desglosePorTipoIva(resultadoLineaTicket);

   const ticketFinal:TicketFinal = {
      lineas: resultadoLineaTicket,
      total: resultadoTotalTicket,
      desgloseIva: desglosePorTipoIVA,
   }
   return ticketFinal;
};

