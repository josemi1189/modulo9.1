export type TipoIva =
  | "general"
  | "reducido"
  | "superreducidoA"
  | "superreducidoB"
  | "superreducidoC"
  | "sinIva";

interface Producto {
  nombre: string;
  precio: number;
  tipoIva: TipoIva;
}

export interface TotalesIva {
  general: number;
  reducido: number;
  superreducidoA: number;
  superreducidoB: number;
  superreducidoC: number;
  sinIva: number;
}

/** INTERFAZ TICKET **/

export interface LineaTicket {
  producto: Producto;
  cantidad: number;
}

export interface ResultadoLineaTicket {
   nombre:string,
   cantidad:number,
   precioSinIVA:number,
   tipoIVA:TipoIva,
   precioConIVA:number,
}


/** INTERFAZ TOTALES **/


export interface ResultadoTotalTicket {
  totalSinIva: number;
  totalConIva: number;
  totalIva: number;
}


export interface TotalPorTipoIva {
  tipoIva: TipoIva,
  cuantia : number,
}

export interface TicketFinal {
  lineas: ResultadoLineaTicket[];
  total: ResultadoTotalTicket;
  desgloseIva: TotalPorTipoIva[];
}

export const productos: LineaTicket[] = [
  {
    producto: {
      nombre: "Legumbres",
      precio: 2,
      tipoIva: "general",
    },
    cantidad: 2,
  },
  {
    producto: {
      nombre: "Perfume",
      precio: 20,
      tipoIva: "general",
    },
    cantidad: 3,
  },
  {
    producto: {
      nombre: "Leche",
      precio: 1,
      tipoIva: "superreducidoC",
    },
    cantidad: 6,
  },
  {
    producto: {
      nombre: "Lasaña",
      precio: 5,
      tipoIva: "superreducidoA",
    },
    cantidad: 1,
  },
  {
    producto: {
      nombre: "Y, de repente, todo cambió",
      precio: 14.42,
      tipoIva: "superreducidoB",
    },
    cantidad: 1,
  },
  {
    producto: {
      nombre: "Pan",
      precio: 1.2,
      tipoIva: "superreducidoC",
    },
    cantidad: 1,
  },
];