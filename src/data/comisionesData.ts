import { Integrante, Comision, Proyecto, SesionItem } from "../types";

export interface ComisionMeta {
  id: string;
  senadoId?: string;
  prmID?: string;
  nombre: string;
  descripcion: string;
  estado: string;
  chamber: "CD" | "SR";
  prefix: "cd-" | "senado-";
  icon: string;
  color?: string;
  featured?: boolean;
  temas?: string[];
  telefono?: string;
  email?: string;
  staff?: { cargo: string; nombre: string }[];
  integrantes: Integrante[];
}

export const DIPUTADOS_COMISIONES_DETALLE: ComisionMeta[] = [
  {
    "id": "gobierno-interior",
    "prmID": "4897",
    "nombre": "Comisión de Gobierno Interior, Nacionalidad, Ciudadanía y Regionalización",
    "descripcion": "Descentralización administrativa, división política, migración, extranjería y régimen municipal.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Landmark",
    "color": "blue",
    "temas": [
      "Migración",
      "Descentralización",
      "Gobernadores",
      "Municipios",
      "Extranjería",
      "Regiones"
    ],
    "telefono": "(56+32) 250 5052",
    "email": "mrequena@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Juan Carlos Herrera Infante"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Jorge Mera Schmidt"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Marcela Paz Requena Letelier"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Carolina Andrea González Holmes"
      }
    ],
    "integrantes": [
      {
        "prmID": "1062",
        "nombre": "Joanna Pérez Olea",
        "partido": "DEM",
        "distrito": "N°21",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1062"
      },
      {
        "prmID": "1017",
        "nombre": "Álvaro Carter Fernández",
        "partido": "PREP",
        "distrito": "N°12",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1017"
      },
      {
        "prmID": "1215",
        "nombre": "Álvaro Jofré Cáceres",
        "partido": "PNL",
        "distrito": "N°2",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1215"
      },
      {
        "prmID": "1227",
        "nombre": "Claudia Mora Vega",
        "partido": "RN",
        "distrito": "N°11",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1227"
      },
      {
        "prmID": "1234",
        "nombre": "Mario Olavarría Rodríguez",
        "partido": "UDI",
        "distrito": "N°8",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1234"
      },
      {
        "prmID": "1235",
        "nombre": "Javier Olivares Avendaño",
        "partido": "PDG",
        "distrito": "N°6",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1235"
      },
      {
        "prmID": "1238",
        "nombre": "Álvaro Ortiz Vera",
        "partido": "DC",
        "distrito": "N°20",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1238"
      },
      {
        "prmID": "1061",
        "nombre": "Andrea Parra Sauterel",
        "partido": "PPD",
        "distrito": "N°22",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1061"
      },
      {
        "prmID": "1245",
        "nombre": "Alejandro Riquelme Ducci",
        "partido": "PREP",
        "distrito": "N°28",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1245"
      },
      {
        "prmID": "1248",
        "nombre": "Felipe Ross Correa",
        "partido": "PREP",
        "distrito": "N°13",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1248"
      },
      {
        "prmID": "1249",
        "nombre": "Omar Sabat Guzmán",
        "partido": "IND",
        "distrito": "N°24",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1249"
      },
      {
        "prmID": "1177",
        "nombre": "Carolina Tello Rojas",
        "partido": "FA",
        "distrito": "N°5",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1177"
      },
      {
        "prmID": "1260",
        "nombre": "César Valenzuela Maass",
        "partido": "PS",
        "distrito": "N°9",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1260"
      }
    ]
  },
  {
    "id": "rree",
    "prmID": "4889",
    "nombre": "Comisión de Relaciones Exteriores, Asuntos Interparlamentarios e Integración Latinoamericana",
    "descripcion": "Monitoreo de tratados internacionales, acuerdos bilaterales y política diplomática exterior chilena.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Globe",
    "color": "blue",
    "temas": [
      "Tratados",
      "Diplomacia",
      "Cancillería",
      "Comercio Exterior",
      "Antártica",
      "Convenios"
    ],
    "telefono": "(56+32) 250 5200",
    "email": "sherry.pena@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Pedro Nolasco Muga Ramírez"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Germán Andres Salazar Roblin"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Sherry Sacha Peña Bahamondes"
      }
    ],
    "integrantes": [
      {
        "prmID": "1172",
        "nombre": "Stephan Schubert Rubio",
        "partido": "PREP",
        "distrito": "N°23",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1172"
      },
      {
        "prmID": "1100",
        "nombre": "Cristián Araya Lerdo de Tejada",
        "partido": "PREP",
        "distrito": "N°11",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1100"
      },
      {
        "prmID": "1108",
        "nombre": "Juan Carlos Beltrán Silva",
        "partido": "RN",
        "distrito": "N°22",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1108"
      },
      {
        "prmID": "1025",
        "nombre": "Catalina Del Real Mihovilovic",
        "partido": "PREP",
        "distrito": "N°11",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1025"
      },
      {
        "prmID": "1208",
        "nombre": "Jorge Díaz Ibarra",
        "partido": "DC",
        "distrito": "N°1",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1208"
      },
      {
        "prmID": "1143",
        "nombre": "Cristóbal Martínez Ramírez",
        "partido": "UDI",
        "distrito": "N°19",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1143"
      },
      {
        "prmID": "1054",
        "nombre": "Francesca Muñoz González",
        "partido": "PCCH",
        "distrito": "N°20",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1054"
      },
      {
        "prmID": "1240",
        "nombre": "Zandra Parisi Fernández",
        "partido": "PDG",
        "distrito": "N°12",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1240"
      },
      {
        "prmID": "1159",
        "nombre": "Lorena Pizarro Sierra",
        "partido": "PC",
        "distrito": "N°13",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1159"
      },
      {
        "prmID": "1065",
        "nombre": "Guillermo Ramírez Diez",
        "partido": "UDI",
        "distrito": "N°9",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1065"
      },
      {
        "prmID": "1077",
        "nombre": "Raúl Soto Mardones",
        "partido": "PPD",
        "distrito": "N°15",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1077"
      },
      {
        "prmID": "1181",
        "nombre": "Nelson Venegas Salazar",
        "partido": "PS",
        "distrito": "N°6",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1181"
      },
      {
        "prmID": "1086",
        "nombre": "Gonzalo Winter Etcheberry",
        "partido": "FA",
        "distrito": "N°10",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1086"
      }
    ]
  },
  {
    "id": "constitucion",
    "prmID": "4884",
    "nombre": "Comisión de Constitución, Legislación, Justicia y Reglamento",
    "descripcion": "Tramitaciones de reformas constitucionales, leyes orgánicas, códigos sustantivos y derecho procesal.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Scale",
    "color": "purple",
    "featured": true,
    "temas": [
      "Constitución",
      "Poder Judicial",
      "Nombramientos",
      "Código Penal",
      "Justicia",
      "Reglamento"
    ],
    "telefono": "(56+32) 250 5116",
    "email": "ccespede@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Patricio Alberto Velásquez Weisse"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Margarita Maria Risopatron Lemaitre"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Cecilia Elizabeth Césped Riquelme"
      }
    ],
    "integrantes": [
      {
        "prmID": "872",
        "nombre": "Jaime Mulet Martínez",
        "partido": "FRVS",
        "distrito": "N°4",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL872"
      },
      {
        "prmID": "1188",
        "nombre": "Marcos Barraza Gómez",
        "partido": "PC",
        "distrito": "N°8",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1188"
      },
      {
        "prmID": "1202",
        "nombre": "Eduardo Cretton Rebolledo",
        "partido": "UDI",
        "distrito": "N°22",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1202"
      },
      {
        "prmID": "1127",
        "nombre": "Lorena Fries Monleón",
        "partido": "FA",
        "distrito": "N°10",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1127"
      },
      {
        "prmID": "1132",
        "nombre": "Jorge Guzmán Zepeda",
        "partido": "EVOP",
        "distrito": "N°17",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1132"
      },
      {
        "prmID": "1214",
        "nombre": "Constanza Hube Portus",
        "partido": "UDI",
        "distrito": "N°11",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1214"
      },
      {
        "prmID": "1038",
        "nombre": "Marcos Ilabaca Cerda",
        "partido": "PS",
        "distrito": "N°24",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1038"
      },
      {
        "prmID": "1133",
        "nombre": "Juan Irarrázaval Rossel",
        "partido": "PREP",
        "distrito": "N°14",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1133"
      },
      {
        "prmID": "1039",
        "nombre": "Pamela Jiles Moreno",
        "partido": "PDG",
        "distrito": "N°12",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1039"
      },
      {
        "prmID": "1218",
        "nombre": "José Antonio Kast Adriasola",
        "partido": "PREP",
        "distrito": "N°10",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1218"
      },
      {
        "prmID": "1226",
        "nombre": "José Montalva Feuerhake",
        "partido": "IND",
        "distrito": "N°23",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1226"
      },
      {
        "prmID": "1237",
        "nombre": "Francisco Orrego Gutiérrez",
        "partido": "RN",
        "distrito": "N°10",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1237"
      },
      {
        "prmID": "1170",
        "nombre": "Luis Sánchez Ossa",
        "partido": "PREP",
        "distrito": "N°7",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1170"
      }
    ]
  },
  {
    "id": "educacion",
    "prmID": "4895",
    "nombre": "Comisión de Educación",
    "descripcion": "Estudio del sistema nacional de educación, financiamiento escolar y superior, y estatutos docentes.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "BookOpen",
    "color": "emerald",
    "temas": [
      "Fin al CAE",
      "Universidades",
      "SLEP",
      "Colegio de Profesores",
      "Educación Escolar",
      "Convivencia"
    ],
    "telefono": "(56+32) 250 5017",
    "email": "educam@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "María Soledad Fredes Ruiz"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Paula Ávalos Purralef"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "María Teresa Garrido Bravo"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Teresita de Jesús Sandoval Lagos"
      }
    ],
    "integrantes": [
      {
        "prmID": "815",
        "nombre": "Sergio Bobadilla Muñoz",
        "partido": "UDI",
        "distrito": "N°20",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL815"
      },
      {
        "prmID": "1105",
        "nombre": "Héctor Barría Angulo",
        "partido": "DC",
        "distrito": "N°25",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1105"
      },
      {
        "prmID": "1191",
        "nombre": "Valentina Becerra Peña",
        "partido": "PREP",
        "distrito": "N°13",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1191"
      },
      {
        "prmID": "1198",
        "nombre": "Paz Charpentier Rajcevich",
        "partido": "PREP",
        "distrito": "N°20",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1198"
      },
      {
        "prmID": "1119",
        "nombre": "Sara Concha Smith",
        "partido": "PCCH",
        "distrito": "N°19",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1119"
      },
      {
        "prmID": "1233",
        "nombre": "Ricardo Neumann Bertín",
        "partido": "UDI",
        "distrito": "N°16",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1233"
      },
      {
        "prmID": "1236",
        "nombre": "Paula Olmos Contreras",
        "partido": "PDG",
        "distrito": "N°4",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1236"
      },
      {
        "prmID": "1060",
        "nombre": "Luis Pardo Sáinz",
        "partido": "RN",
        "distrito": "N°6",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1060"
      },
      {
        "prmID": "1073",
        "nombre": "Juan Santana Castillo",
        "partido": "PS",
        "distrito": "N°4",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1073"
      },
      {
        "prmID": "1171",
        "nombre": "Emilia Schneider Videla",
        "partido": "FA",
        "distrito": "N°10",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1171"
      },
      {
        "prmID": "1173",
        "nombre": "Daniela Serrano Salazar",
        "partido": "PC",
        "distrito": "N°12",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1173"
      },
      {
        "prmID": "915",
        "nombre": "Germán Verdugo Soto",
        "partido": "PNL",
        "distrito": "N°17",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL915"
      },
      {
        "prmID": "1262",
        "nombre": "Diego Vergara Rodríguez",
        "partido": "PREP",
        "distrito": "N°14",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1262"
      }
    ]
  },
  {
    "id": "hacienda",
    "prmID": "4890",
    "nombre": "Comisión de Hacienda",
    "descripcion": "Revisión del presupuesto fiscal de la nación, políticas de recaudación e inversión gubernamental.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "TrendingUp",
    "color": "blue",
    "featured": true,
    "temas": [
      "Presupuesto",
      "Impuestos",
      "Reforma Tributaria",
      "DIPRES",
      "Inversión",
      "Gasto Público"
    ],
    "telefono": "(56+32) 250 5207",
    "email": "hacicam@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "María Eugenia Silva Ferrer"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Gabriela Paz Carvajal Andrade"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Lía Monserrat Arroyo Canessa"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Alejandra Vergara Gómez"
      }
    ],
    "integrantes": [
      {
        "prmID": "1165",
        "nombre": "Agustín Romero Leiva",
        "partido": "PREP",
        "distrito": "N°8",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1165"
      },
      {
        "prmID": "1012",
        "nombre": "Boris Barrera Moreno",
        "partido": "PC",
        "distrito": "N°9",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1012"
      },
      {
        "prmID": "1110",
        "nombre": "Carlos Bianchi Chelech",
        "partido": "IND",
        "distrito": "N°28",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1110"
      },
      {
        "prmID": "1015",
        "nombre": "Jorge Brito Hasbún",
        "partido": "FA",
        "distrito": "N°7",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1015"
      },
      {
        "prmID": "1196",
        "nombre": "Priscilla Castillo Gerli",
        "partido": "DC",
        "distrito": "N°17",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1196"
      },
      {
        "prmID": "1199",
        "nombre": "Jaime Coloma Álamos",
        "partido": "UDI",
        "distrito": "N°14",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1199"
      },
      {
        "prmID": "1028",
        "nombre": "Eduardo Durán Salinas",
        "partido": "RN",
        "distrito": "N°13",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1028"
      },
      {
        "prmID": "1217",
        "nombre": "Pier Karlezi Hazleby",
        "partido": "PNL",
        "distrito": "N°8",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1217"
      },
      {
        "prmID": "1146",
        "nombre": "José Carlos Meza Pereira",
        "partido": "PREP",
        "distrito": "N°9",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1146"
      },
      {
        "prmID": "1075",
        "nombre": "Diego Schalper Sepúlveda",
        "partido": "RN",
        "distrito": "N°11",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1075"
      },
      {
        "prmID": "1253",
        "nombre": "Fernando Ugarte Tejeda",
        "partido": "PREP",
        "distrito": "N°15",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1253"
      },
      {
        "prmID": "1259",
        "nombre": "Juan Marcelo Valenzuela Henríquez",
        "partido": "PDG",
        "distrito": "N°7",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1259"
      },
      {
        "prmID": "1183",
        "nombre": "Flor Weisse Novoa",
        "partido": "UDI",
        "distrito": "N°21",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1183"
      }
    ]
  },
  {
    "id": "defensa",
    "prmID": "4896",
    "nombre": "Comisión de Defensa Nacional",
    "descripcion": "Asuntos relativos a la seguridad exterior del Estado, soberanía limítrofe y gestión de las Fuerzas Armadas.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "ShieldAlert",
    "color": "red",
    "temas": [
      "Fuerzas Armadas",
      "Ejército",
      "Armada",
      "FACh",
      "Fronteras",
      "Soberanía",
      "Infraestructura Crítica"
    ],
    "telefono": "(56+32) 250 5537",
    "email": "defencam@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Carlos Fernando Cámara Oyarzo"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Elizabeth Michelle Cangas Shand"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Carolina Andrea González Holmes"
      }
    ],
    "integrantes": [
      {
        "prmID": "1017",
        "nombre": "Álvaro Carter Fernández",
        "partido": "PREP",
        "distrito": "N°12",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1017"
      },
      {
        "prmID": "1188",
        "nombre": "Marcos Barraza Gómez",
        "partido": "PC",
        "distrito": "N°8",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1188"
      },
      {
        "prmID": "1189",
        "nombre": "Jaime Bassa Mercado",
        "partido": "FA",
        "distrito": "N°7",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1189"
      },
      {
        "prmID": "1015",
        "nombre": "Jorge Brito Hasbún",
        "partido": "FA",
        "distrito": "N°7",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1015"
      },
      {
        "prmID": "1205",
        "nombre": "Carlos Cuadrado Prats",
        "partido": "PPD",
        "distrito": "N°9",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1205"
      },
      {
        "prmID": "1044",
        "nombre": "Raúl Leiva Carvajal",
        "partido": "PS",
        "distrito": "N°14",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1044"
      },
      {
        "prmID": "1223",
        "nombre": "Hans Marowski Cuevas",
        "partido": "PNL",
        "distrito": "N°10",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1223"
      },
      {
        "prmID": "1235",
        "nombre": "Javier Olivares Avendaño",
        "partido": "PDG",
        "distrito": "N°6",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1235"
      },
      {
        "prmID": "1249",
        "nombre": "Omar Sabat Guzmán",
        "partido": "IND",
        "distrito": "N°24",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1249"
      },
      {
        "prmID": "1170",
        "nombre": "Luis Sánchez Ossa",
        "partido": "PREP",
        "distrito": "N°7",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1170"
      },
      {
        "prmID": "1075",
        "nombre": "Diego Schalper Sepúlveda",
        "partido": "RN",
        "distrito": "N°11",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1075"
      },
      {
        "prmID": "1261",
        "nombre": "Daniel Valenzuela Salazar",
        "partido": "IND",
        "distrito": "N°24",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1261"
      },
      {
        "prmID": "1263",
        "nombre": "Sebastián Zamora Soto",
        "partido": "IND",
        "distrito": "N°7",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1263"
      }
    ]
  },
  {
    "id": "obras-publicas",
    "prmID": "4885",
    "nombre": "Comisión de Obras Públicas, Transportes y Telecomunicaciones",
    "descripcion": "Infraestructura vial, transportes terrestres, ferroviarios, marítimos, aéreos y telecomunicaciones.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Truck",
    "color": "amber",
    "temas": [
      "Concesiones",
      "MOP",
      "Transporte Público",
      "Carreteras",
      "EFE",
      "Telecomunicaciones"
    ],
    "telefono": "(56+32) 250 5142",
    "email": "rfuentes@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Roberto Mario Fuentes Innocenti"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Francisca Javiera Navarro Moyano"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Maria Cristina Toro Pérez"
      }
    ],
    "integrantes": [
      {
        "prmID": "843",
        "nombre": "René Manuel García García",
        "partido": "RN",
        "distrito": "N°23",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL843"
      },
      {
        "prmID": "1186",
        "nombre": "Ignacio Achurra Díaz",
        "partido": "FA",
        "distrito": "N°14",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1186"
      },
      {
        "prmID": "1110",
        "nombre": "Carlos Bianchi Chelech",
        "partido": "IND",
        "distrito": "N°28",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1110"
      },
      {
        "prmID": "1116",
        "nombre": "Felipe Camaño Cárdenas",
        "partido": "IND",
        "distrito": "N°19",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1116"
      },
      {
        "prmID": "1117",
        "nombre": "Nathalie Castillo Rojas",
        "partido": "PC",
        "distrito": "N°5",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1117"
      },
      {
        "prmID": "1204",
        "nombre": "Francisco Crisóstomo Llanos",
        "partido": "PS",
        "distrito": "N°19",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1204"
      },
      {
        "prmID": "1217",
        "nombre": "Pier Karlezi Hazleby",
        "partido": "PNL",
        "distrito": "N°8",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1217"
      },
      {
        "prmID": "1220",
        "nombre": "Leandro Kunstmann Collado",
        "partido": "PREP",
        "distrito": "N°24",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1220"
      },
      {
        "prmID": "1225",
        "nombre": "Cristian Menchaca Pinochet",
        "partido": "IND",
        "distrito": "N°18",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1225"
      },
      {
        "prmID": "872",
        "nombre": "Jaime Mulet Martínez",
        "partido": "FRVS",
        "distrito": "N°4",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL872"
      },
      {
        "prmID": "1239",
        "nombre": "Fabián Ossandón Briceño",
        "partido": "PDG",
        "distrito": "N°3",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1239"
      },
      {
        "prmID": "1157",
        "nombre": "Marlene Pérez Cartes",
        "partido": "IND",
        "distrito": "N°20",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1157"
      },
      {
        "prmID": "1166",
        "nombre": "Natalia Romero Talguia",
        "partido": "IND",
        "distrito": "N°15",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1166"
      }
    ]
  },
  {
    "id": "agricultura",
    "prmID": "4900",
    "nombre": "Comisión de Agricultura, Silvicultura y Desarrollo Rural",
    "descripcion": "Desarrollo silvoagropecuario, seguridad y soberanía alimentaria, sanidad vegetal y animal.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Wheat",
    "color": "emerald",
    "temas": [
      "Agricultura",
      "SAG",
      "INDAP",
      "Código de Aguas",
      "Soberanía Alimentaria",
      "Exportaciones Silvoagropecuarias"
    ],
    "telefono": "(56+32) 250 5289",
    "email": "agricam@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Rafael Alberto Ruz Parra"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Fabiola Alejandra Urbina Rouse"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Erica Margot Sanhueza Escalona"
      }
    ],
    "integrantes": [
      {
        "prmID": "1166",
        "nombre": "Natalia Romero Talguia",
        "partido": "IND",
        "distrito": "N°15",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1166"
      },
      {
        "prmID": "803",
        "nombre": "René Alinco Bustos",
        "partido": "IND",
        "distrito": "N°27",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL803"
      },
      {
        "prmID": "1114",
        "nombre": "Félix Bugueño Sotelo",
        "partido": "FA",
        "distrito": "N°16",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1114"
      },
      {
        "prmID": "1194",
        "nombre": "Daniel Bustos Leal",
        "partido": "PREP",
        "distrito": "N°18",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1194"
      },
      {
        "prmID": "1211",
        "nombre": "Sofía González Cortés",
        "partido": "PC",
        "distrito": "N°6",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1211"
      },
      {
        "prmID": "1140",
        "nombre": "Daniel Lilayu Vivanco",
        "partido": "UDI",
        "distrito": "N°25",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1140"
      },
      {
        "prmID": "1225",
        "nombre": "Cristian Menchaca Pinochet",
        "partido": "IND",
        "distrito": "N°18",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1225"
      },
      {
        "prmID": "1229",
        "nombre": "Javier Muñoz Riquelme",
        "partido": "DC",
        "distrito": "N°17",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1229"
      },
      {
        "prmID": "1152",
        "nombre": "Gloria Naveillan Arriagada",
        "partido": "PNL",
        "distrito": "N°22",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1152"
      },
      {
        "prmID": "1056",
        "nombre": "Emilia Nuyado Ancapichun",
        "partido": "PS",
        "distrito": "N°25",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1056"
      },
      {
        "prmID": "1242",
        "nombre": "Rodrigo Ramírez Parra",
        "partido": "IND",
        "distrito": "N°18",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1242"
      },
      {
        "prmID": "1244",
        "nombre": "Claudia Reyes Larenas",
        "partido": "PREP",
        "distrito": "N°26",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1244"
      },
      {
        "prmID": "1258",
        "nombre": "Guillermo Valdés Carmona",
        "partido": "PDG",
        "distrito": "N°17",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1258"
      }
    ]
  },
  {
    "id": "medio-ambiente",
    "prmID": "4888",
    "nombre": "Comisión de Medio Ambiente y Recursos Naturales",
    "descripcion": "Protección ambiental, biodiversidad, cambio climático, glaciares y evaluación ambiental.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Leaf",
    "color": "emerald",
    "temas": [
      "Cambio Climático",
      "Biodiversidad",
      "SBAP",
      "Glaciares",
      "Humedales",
      "Evaluación Ambiental"
    ],
    "telefono": "(56+32) 250 5520",
    "email": "medioambiente@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Ana María Skoknic Defilippis"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Ignacio Sebastian Vásquez Mella"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Silvia Brisa Rivas Mena"
      }
    ],
    "integrantes": [
      {
        "prmID": "1065",
        "nombre": "Guillermo Ramírez Diez",
        "partido": "UDI",
        "distrito": "N°9",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1065"
      },
      {
        "prmID": "1099",
        "nombre": "Jaime Araya Guerrero",
        "partido": "IND",
        "distrito": "N°3",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1099"
      },
      {
        "prmID": "1104",
        "nombre": "Chiara Barchiesi Chávez",
        "partido": "PREP",
        "distrito": "N°6",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1104"
      },
      {
        "prmID": "1189",
        "nombre": "Jaime Bassa Mercado",
        "partido": "FA",
        "distrito": "N°7",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1189"
      },
      {
        "prmID": "1204",
        "nombre": "Francisco Crisóstomo Llanos",
        "partido": "PS",
        "distrito": "N°19",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1204"
      },
      {
        "prmID": "1210",
        "nombre": "Gustavo Gatica Villarroel",
        "partido": "IND",
        "distrito": "N°8",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1210"
      },
      {
        "prmID": "1220",
        "nombre": "Leandro Kunstmann Collado",
        "partido": "PREP",
        "distrito": "N°24",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1220"
      },
      {
        "prmID": "1141",
        "nombre": "Luis Malla Valenzuela",
        "partido": "PL",
        "distrito": "N°1",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1141"
      },
      {
        "prmID": "1228",
        "nombre": "Paulina Muñoz Minte",
        "partido": "PNL",
        "distrito": "N°25",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1228"
      },
      {
        "prmID": "1233",
        "nombre": "Ricardo Neumann Bertín",
        "partido": "UDI",
        "distrito": "N°16",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1233"
      },
      {
        "prmID": "1060",
        "nombre": "Luis Pardo Sáinz",
        "partido": "RN",
        "distrito": "N°6",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1060"
      },
      {
        "prmID": "1243",
        "nombre": "Tamara Ramírez Ramírez",
        "partido": "PDG",
        "distrito": "N°9",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1243"
      },
      {
        "prmID": "1244",
        "nombre": "Claudia Reyes Larenas",
        "partido": "PREP",
        "distrito": "N°26",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1244"
      }
    ]
  },
  {
    "id": "salud",
    "prmID": "4894",
    "nombre": "Comisión de Salud",
    "descripcion": "Discusión del sistema de salud público y privado, Fonasa, Isapres, hospitales y medicamentos.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Heart",
    "color": "rose",
    "temas": [
      "Isapres",
      "Fonasa",
      "Hospitales",
      "Medicamentos",
      "Listas de Espera",
      "Salud Mental",
      "Ley Corta"
    ],
    "telefono": "(56+32) 250 5520",
    "email": "saludcam@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Ana María Skoknic Defilippis"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Ignacio Sebastian Vásquez Mella"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Silvia Brisa Rivas Mena"
      }
    ],
    "integrantes": [
      {
        "prmID": "1021",
        "nombre": "Andrés Celis Montt",
        "partido": "RN",
        "distrito": "N°7",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1021"
      },
      {
        "prmID": "1102",
        "nombre": "Roberto Arroyo Muñoz",
        "partido": "IND",
        "distrito": "N°20",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1102"
      },
      {
        "prmID": "1107",
        "nombre": "María Francisca Bello Campos",
        "partido": "FA",
        "distrito": "N°6",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1107"
      },
      {
        "prmID": "1025",
        "nombre": "Catalina Del Real Mihovilovic",
        "partido": "PREP",
        "distrito": "N°11",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1025"
      },
      {
        "prmID": "1209",
        "nombre": "Matías Fernández Hartwig",
        "partido": "FA",
        "distrito": "N°24",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1209"
      },
      {
        "prmID": "1140",
        "nombre": "Daniel Lilayu Vivanco",
        "partido": "UDI",
        "distrito": "N°25",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1140"
      },
      {
        "prmID": "1142",
        "nombre": "Daniel Manouchehri Lobos",
        "partido": "PS",
        "distrito": "N°5",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1142"
      },
      {
        "prmID": "1224",
        "nombre": "Cristian Mella Andaur",
        "partido": "DC",
        "distrito": "N°6",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1224"
      },
      {
        "prmID": "1240",
        "nombre": "Zandra Parisi Fernández",
        "partido": "PDG",
        "distrito": "N°12",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1240"
      },
      {
        "prmID": "1165",
        "nombre": "Agustín Romero Leiva",
        "partido": "PREP",
        "distrito": "N°8",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1165"
      },
      {
        "prmID": "1251",
        "nombre": "Macarena Santelices Cañas",
        "partido": "PREP",
        "distrito": "N°12",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1251"
      },
      {
        "prmID": "1257",
        "nombre": "Alejandra Valdebenito Torres",
        "partido": "UDI",
        "distrito": "N°27",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1257"
      },
      {
        "prmID": "1264",
        "nombre": "Fernando Zamorano Peralta",
        "partido": "PPD",
        "distrito": "N°15",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1264"
      }
    ]
  },
  {
    "id": "trabajo-y-prevision",
    "prmID": "4891",
    "nombre": "Comisión de Trabajo y Seguridad Social",
    "descripcion": "Estudio de proyectos relativos al empleo, pensiones, seguridad social y Código del Trabajo.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "HardHat",
    "color": "red",
    "featured": true,
    "temas": [
      "Pensiones",
      "Reforma Previsional",
      "Empleo",
      "40 Horas",
      "Ley Karin",
      "Sindicatos",
      "Salarios"
    ],
    "telefono": "(56+32) 250 5200",
    "email": "sherry.pena@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Pedro Nolasco Muga Ramírez"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Germán Andres Salazar Roblin"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Sherry Sacha Peña Bahamondes"
      }
    ],
    "integrantes": [
      {
        "prmID": "1146",
        "nombre": "José Carlos Meza Pereira",
        "partido": "PREP",
        "distrito": "N°9",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1146"
      },
      {
        "prmID": "1187",
        "nombre": "Carlo Arqueros Pizarro",
        "partido": "PREP",
        "distrito": "N°3",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1187"
      },
      {
        "prmID": "1122",
        "nombre": "Luis Alberto Cuello Peña y Lillo",
        "partido": "PC",
        "distrito": "N°7",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1122"
      },
      {
        "prmID": "1212",
        "nombre": "Erich Grohs Marín",
        "partido": "PNL",
        "distrito": "N°5",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1212"
      },
      {
        "prmID": "1214",
        "nombre": "Constanza Hube Portus",
        "partido": "UDI",
        "distrito": "N°11",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1214"
      },
      {
        "prmID": "1234",
        "nombre": "Mario Olavarría Rodríguez",
        "partido": "UDI",
        "distrito": "N°8",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1234"
      },
      {
        "prmID": "1059",
        "nombre": "Ximena Ossandón Irarrázabal",
        "partido": "RN",
        "distrito": "N°12",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1059"
      },
      {
        "prmID": "1241",
        "nombre": "Patricio Pinilla Valencia",
        "partido": "DC",
        "distrito": "N°21",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1241"
      },
      {
        "prmID": "1243",
        "nombre": "Tamara Ramírez Ramírez",
        "partido": "PDG",
        "distrito": "N°9",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1243"
      },
      {
        "prmID": "1172",
        "nombre": "Stephan Schubert Rubio",
        "partido": "PREP",
        "distrito": "N°23",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1172"
      },
      {
        "prmID": "1178",
        "nombre": "Héctor Ulloa Aguilera",
        "partido": "IND",
        "distrito": "N°26",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1178"
      },
      {
        "prmID": "1181",
        "nombre": "Nelson Venegas Salazar",
        "partido": "PS",
        "distrito": "N°6",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1181"
      },
      {
        "prmID": "1087",
        "nombre": "Gael Yeomans Araya",
        "partido": "FA",
        "distrito": "N°13",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1087"
      }
    ]
  },
  {
    "id": "mineria",
    "prmID": "4892",
    "nombre": "Comisión de Minería y Energía",
    "descripcion": "Marco regulatorio de la minería metálica y no metálica (cobre, litio) y transición energética.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Pickaxe",
    "color": "amber",
    "temas": [
      "Cobre",
      "Litio",
      "Codelco",
      "ENAMI",
      "Transición Energética",
      "Cierre de Faenas"
    ],
    "telefono": "(56+32) 250 5390",
    "email": "cdiaz@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "María Cristina Díaz Fuenzalida"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Carolina Pérez Quinzacara"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Sherry Sacha Peña Bahamondes"
      }
    ],
    "integrantes": [
      {
        "prmID": "1175",
        "nombre": "Cristián Tapia Ramos",
        "partido": "IND",
        "distrito": "N°4",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1175"
      },
      {
        "prmID": "1187",
        "nombre": "Carlo Arqueros Pizarro",
        "partido": "PREP",
        "distrito": "N°3",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1187"
      },
      {
        "prmID": "1207",
        "nombre": "Valentina Cáceres Monsálvez",
        "partido": "IND",
        "distrito": "N°15",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1207"
      },
      {
        "prmID": "1208",
        "nombre": "Jorge Díaz Ibarra",
        "partido": "DC",
        "distrito": "N°1",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1208"
      },
      {
        "prmID": "1212",
        "nombre": "Erich Grohs Marín",
        "partido": "PNL",
        "distrito": "N°5",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1212"
      },
      {
        "prmID": "1216",
        "nombre": "Stephanie Jéldrez Ortiz",
        "partido": "PREP",
        "distrito": "N°1",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1216"
      },
      {
        "prmID": "1236",
        "nombre": "Paula Olmos Contreras",
        "partido": "PDG",
        "distrito": "N°4",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1236"
      },
      {
        "prmID": "1246",
        "nombre": "José Antonio Rivas Villalobos",
        "partido": "PS",
        "distrito": "N°20",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1246"
      },
      {
        "prmID": "1250",
        "nombre": "Bernardo Salinas Maya",
        "partido": "IND",
        "distrito": "N°5",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1250"
      },
      {
        "prmID": "1174",
        "nombre": "Marco Antonio Sulantay Olivares",
        "partido": "UDI",
        "distrito": "N°5",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1174"
      },
      {
        "prmID": "1254",
        "nombre": "Ignacio Urcullú Clèment-Lund",
        "partido": "PREP",
        "distrito": "N°4",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1254"
      },
      {
        "prmID": "1261",
        "nombre": "Daniel Valenzuela Salazar",
        "partido": "IND",
        "distrito": "N°24",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1261"
      },
      {
        "prmID": "1182",
        "nombre": "Sebastián Videla Castillo",
        "partido": "IND",
        "distrito": "N°3",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1182"
      }
    ]
  },
  {
    "id": "economia",
    "prmID": "4893",
    "nombre": "Comisión de Economía, Fomento; Micro, Pequeña y Mediana Empresa; Protección de los Consumidores y Turismo",
    "descripcion": "Fomento productivo, protección de los derechos de los consumidores, pymes y turismo.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "BarChart3",
    "color": "blue",
    "temas": [
      "SERNAC",
      "Pymes",
      "Competencia",
      "FNE",
      "Turismo",
      "Innovación"
    ],
    "telefono": "(56+32) 250 5445",
    "email": "ajhalabid@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Claudia Andrea Rodríguez Andrade"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Carolina de los Ánge Salas Prussing"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Luz Alicia Barrientos Rivadeneira"
      }
    ],
    "integrantes": [
      {
        "prmID": "1248",
        "nombre": "Felipe Ross Correa",
        "partido": "PREP",
        "distrito": "N°13",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1248"
      },
      {
        "prmID": "1193",
        "nombre": "Patricio Briones Moller",
        "partido": "PDG",
        "distrito": "N°20",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1193"
      },
      {
        "prmID": "1196",
        "nombre": "Priscilla Castillo Gerli",
        "partido": "DC",
        "distrito": "N°17",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1196"
      },
      {
        "prmID": "1203",
        "nombre": "Sebastián Cristoffanini Jaraquemada",
        "partido": "PREP",
        "distrito": "N°16",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1203"
      },
      {
        "prmID": "1206",
        "nombre": "Carolina Cucumides Calderón",
        "partido": "IND",
        "distrito": "N°16",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1206"
      },
      {
        "prmID": "1213",
        "nombre": "Irací Hassler Jacob",
        "partido": "PC",
        "distrito": "N°10",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1213"
      },
      {
        "prmID": "1219",
        "nombre": "Tomás Kast Sommerhoff",
        "partido": "EVOP",
        "distrito": "N°23",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1219"
      },
      {
        "prmID": "1245",
        "nombre": "Alejandro Riquelme Ducci",
        "partido": "PREP",
        "distrito": "N°28",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1245"
      },
      {
        "prmID": "1252",
        "nombre": "Constanza Schonhaut Soto",
        "partido": "FA",
        "distrito": "N°11",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1252"
      },
      {
        "prmID": "1077",
        "nombre": "Raúl Soto Mardones",
        "partido": "PPD",
        "distrito": "N°15",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1077"
      },
      {
        "prmID": "1174",
        "nombre": "Marco Antonio Sulantay Olivares",
        "partido": "UDI",
        "distrito": "N°5",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1174"
      },
      {
        "prmID": "1176",
        "nombre": "Hotuiti Teao Drago",
        "partido": "IND",
        "distrito": "N°7",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1176"
      },
      {
        "prmID": "915",
        "nombre": "Germán Verdugo Soto",
        "partido": "PNL",
        "distrito": "N°17",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL915"
      }
    ]
  },
  {
    "id": "vivienda",
    "prmID": "4899",
    "nombre": "Comisión de Vivienda, Desarrollo Urbano y Bienes Nacionales",
    "descripcion": "Políticas habitacionales, integración social, planes reguladores y gestión de bienes nacionales.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Home",
    "color": "cyan",
    "temas": [
      "Déficit Habitacional",
      "Campamentos",
      "Subsidios",
      "Planes Reguladores",
      "Bienes Nacionales"
    ],
    "telefono": "(56+32) 250 5483",
    "email": "viviendacam@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Claudia Andrea Rodríguez Andrade"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Andrés Felipe Cruz González"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Hugo Antonio Balladares Gajardo"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Evelyn Lorena Gómez Salgado"
      }
    ],
    "integrantes": [
      {
        "prmID": "1108",
        "nombre": "Juan Carlos Beltrán Silva",
        "partido": "RN",
        "distrito": "N°22",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1108"
      },
      {
        "prmID": "1198",
        "nombre": "Paz Charpentier Rajcevich",
        "partido": "PREP",
        "distrito": "N°20",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1198"
      },
      {
        "prmID": "1128",
        "nombre": "Ana María Gazmuri Vieira",
        "partido": "PAH",
        "distrito": "N°12",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1128"
      },
      {
        "prmID": "1215",
        "nombre": "Álvaro Jofré Cáceres",
        "partido": "PNL",
        "distrito": "N°2",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1215"
      },
      {
        "prmID": "1229",
        "nombre": "Javier Muñoz Riquelme",
        "partido": "DC",
        "distrito": "N°17",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1229"
      },
      {
        "prmID": "1230",
        "nombre": "Alex Nahuelquin Nahuelquin",
        "partido": "PDG",
        "distrito": "N°26",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1230"
      },
      {
        "prmID": "1232",
        "nombre": "Cristian Neira Martínez",
        "partido": "PREP",
        "distrito": "N°23",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1232"
      },
      {
        "prmID": "1056",
        "nombre": "Emilia Nuyado Ancapichun",
        "partido": "PS",
        "distrito": "N°25",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1056"
      },
      {
        "prmID": "1234",
        "nombre": "Mario Olavarría Rodríguez",
        "partido": "UDI",
        "distrito": "N°8",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1234"
      },
      {
        "prmID": "1249",
        "nombre": "Omar Sabat Guzmán",
        "partido": "IND",
        "distrito": "N°24",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1249"
      },
      {
        "prmID": "1251",
        "nombre": "Macarena Santelices Cañas",
        "partido": "PREP",
        "distrito": "N°12",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1251"
      },
      {
        "prmID": "1178",
        "nombre": "Héctor Ulloa Aguilera",
        "partido": "IND",
        "distrito": "N°26",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1178"
      },
      {
        "prmID": "1256",
        "nombre": "Tatiana Urrutia Herrera",
        "partido": "FA",
        "distrito": "N°8",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1256"
      }
    ]
  },
  {
    "id": "derechos-humanos",
    "prmID": "4887",
    "nombre": "Comisión de Derechos Humanos y Pueblos Originarios",
    "descripcion": "Promoción y defensa de los derechos humanos, memoria histórica y derechos de pueblos originarios.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "HeartHandshake",
    "color": "purple",
    "temas": [
      "INDH",
      "Pueblos Originarios",
      "Memoria",
      "Diversidad",
      "Garantías Fundamentales"
    ],
    "telefono": "(56+32) 250 5000",
    "email": "ddhhcam@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Juan Carlos Herrera Infante"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Fernando Javier García Leiva"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Paula Andrea Batarce Valdés"
      }
    ],
    "integrantes": [
      {
        "prmID": "1152",
        "nombre": "Gloria Naveillan Arriagada",
        "partido": "PNL",
        "distrito": "N°22",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1152"
      },
      {
        "prmID": "1190",
        "nombre": "Enrique Bassaletti Riess",
        "partido": "IND",
        "distrito": "N°8",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1190"
      },
      {
        "prmID": "1184",
        "nombre": "Roberto Celedón Fernández",
        "partido": "IND",
        "distrito": "N°17",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1184"
      },
      {
        "prmID": "1021",
        "nombre": "Andrés Celis Montt",
        "partido": "RN",
        "distrito": "N°7",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1021"
      },
      {
        "prmID": "1205",
        "nombre": "Carlos Cuadrado Prats",
        "partido": "PPD",
        "distrito": "N°9",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1205"
      },
      {
        "prmID": "986",
        "nombre": "Marcela Hernando Pérez",
        "partido": "PR",
        "distrito": "N°3",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL986"
      },
      {
        "prmID": "1044",
        "nombre": "Raúl Leiva Carvajal",
        "partido": "PS",
        "distrito": "N°14",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1044"
      },
      {
        "prmID": "1221",
        "nombre": "Benjamín Lorca Inzunza",
        "partido": "PREP",
        "distrito": "N°6",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1221"
      },
      {
        "prmID": "1148",
        "nombre": "Javiera Morales Alvarado",
        "partido": "FA",
        "distrito": "N°28",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1148"
      },
      {
        "prmID": "1059",
        "nombre": "Ximena Ossandón Irarrázabal",
        "partido": "RN",
        "distrito": "N°12",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1059"
      },
      {
        "prmID": "1159",
        "nombre": "Lorena Pizarro Sierra",
        "partido": "PC",
        "distrito": "N°13",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1159"
      },
      {
        "prmID": "1176",
        "nombre": "Hotuiti Teao Drago",
        "partido": "IND",
        "distrito": "N°7",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1176"
      },
      {
        "prmID": "1257",
        "nombre": "Alejandra Valdebenito Torres",
        "partido": "UDI",
        "distrito": "N°27",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1257"
      }
    ]
  },
  {
    "id": "familias",
    "prmID": "4898",
    "nombre": "Comisión de la Familia",
    "descripcion": "Protección integral de las familias, infancia, adolescencia, adopción y cuidado.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Users",
    "color": "pink",
    "temas": [
      "Niñez",
      "Servicio Mejor Niñez",
      "Pensiones de Alimentos",
      "Adopción",
      "Sociedad Conyugal"
    ],
    "telefono": "(56+32) 250 5445",
    "email": "famicam@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Patricio Alberto Velásquez Weisse"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Carolina de los Ánge Salas Prussing"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Luz Alicia Barrientos Rivadeneira"
      }
    ],
    "integrantes": [
      {
        "prmID": "1133",
        "nombre": "Juan Irarrázaval Rossel",
        "partido": "PREP",
        "distrito": "N°14",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1133"
      },
      {
        "prmID": "1184",
        "nombre": "Roberto Celedón Fernández",
        "partido": "IND",
        "distrito": "N°17",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1184"
      },
      {
        "prmID": "1028",
        "nombre": "Eduardo Durán Salinas",
        "partido": "RN",
        "distrito": "N°13",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1028"
      },
      {
        "prmID": "1127",
        "nombre": "Lorena Fries Monleón",
        "partido": "FA",
        "distrito": "N°10",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1127"
      },
      {
        "prmID": "1218",
        "nombre": "José Antonio Kast Adriasola",
        "partido": "PREP",
        "distrito": "N°10",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1218"
      },
      {
        "prmID": "1221",
        "nombre": "Benjamín Lorca Inzunza",
        "partido": "PREP",
        "distrito": "N°6",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1221"
      },
      {
        "prmID": "1054",
        "nombre": "Francesca Muñoz González",
        "partido": "PCCH",
        "distrito": "N°20",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1054"
      },
      {
        "prmID": "1231",
        "nombre": "Ximena Naranjo Pinto",
        "partido": "IND",
        "distrito": "N°2",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1231"
      },
      {
        "prmID": "1236",
        "nombre": "Paula Olmos Contreras",
        "partido": "PDG",
        "distrito": "N°4",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1236"
      },
      {
        "prmID": "1238",
        "nombre": "Álvaro Ortiz Vera",
        "partido": "DC",
        "distrito": "N°20",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1238"
      },
      {
        "prmID": "1240",
        "nombre": "Zandra Parisi Fernández",
        "partido": "PDG",
        "distrito": "N°12",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1240"
      },
      {
        "prmID": "1159",
        "nombre": "Lorena Pizarro Sierra",
        "partido": "PC",
        "distrito": "N°13",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1159"
      },
      {
        "prmID": "1260",
        "nombre": "César Valenzuela Maass",
        "partido": "PS",
        "distrito": "N°9",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1260"
      }
    ]
  },
  {
    "id": "ciencias",
    "prmID": "4886",
    "nombre": "Comisión de Futuro, Ciencias, Tecnología, Conocimiento e Innovación",
    "descripcion": "Desarrollo científico, tecnológico, inteligencia artificial, ciberseguridad e innovación.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Cpu",
    "color": "cyan",
    "temas": [
      "Inteligencia Artificial",
      "Ciberseguridad",
      "Investigación",
      "ANID",
      "Innovación Tecnológica"
    ],
    "telefono": "(56+32) 250 5017",
    "email": "cienciacam@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "María Soledad Fredes Ruiz"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Paula Ávalos Purralef"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Teresita de Jesús Sandoval Lagos"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "María Teresa Garrido Bravo"
      }
    ],
    "integrantes": [
      {
        "prmID": "1142",
        "nombre": "Daniel Manouchehri Lobos",
        "partido": "PS",
        "distrito": "N°5",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1142"
      },
      {
        "prmID": "1193",
        "nombre": "Patricio Briones Moller",
        "partido": "PDG",
        "distrito": "N°20",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1193"
      },
      {
        "prmID": "1021",
        "nombre": "Andrés Celis Montt",
        "partido": "RN",
        "distrito": "N°7",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1021"
      },
      {
        "prmID": "1223",
        "nombre": "Hans Marowski Cuevas",
        "partido": "PNL",
        "distrito": "N°10",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1223"
      },
      {
        "prmID": "1143",
        "nombre": "Cristóbal Martínez Ramírez",
        "partido": "UDI",
        "distrito": "N°19",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1143"
      },
      {
        "prmID": "1226",
        "nombre": "José Montalva Feuerhake",
        "partido": "IND",
        "distrito": "N°23",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1226"
      },
      {
        "prmID": "1232",
        "nombre": "Cristian Neira Martínez",
        "partido": "PREP",
        "distrito": "N°23",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1232"
      },
      {
        "prmID": "1248",
        "nombre": "Felipe Ross Correa",
        "partido": "PREP",
        "distrito": "N°13",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1248"
      },
      {
        "prmID": "1075",
        "nombre": "Diego Schalper Sepúlveda",
        "partido": "RN",
        "distrito": "N°11",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1075"
      },
      {
        "prmID": "1173",
        "nombre": "Daniela Serrano Salazar",
        "partido": "PC",
        "distrito": "N°12",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1173"
      },
      {
        "prmID": "1180",
        "nombre": "Consuelo Veloso Ávila",
        "partido": "FA",
        "distrito": "N°18",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1180"
      },
      {
        "prmID": "1086",
        "nombre": "Gonzalo Winter Etcheberry",
        "partido": "FA",
        "distrito": "N°10",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1086"
      },
      {
        "prmID": "1087",
        "nombre": "Gael Yeomans Araya",
        "partido": "FA",
        "distrito": "N°13",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1087"
      }
    ]
  },
  {
    "id": "pesca",
    "prmID": "4902",
    "nombre": "Comisión de Pesca, Acuicultura e Intereses Marítimos",
    "descripcion": "Regulación pesquera y de acuicultura, pesca artesanal, cuotas de captura y sustentabilidad marina.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Fish",
    "color": "blue",
    "temas": [
      "Ley de Pesca",
      "Acuicultura",
      "Pesca Artesanal",
      "Cuotas",
      "Sernapesca",
      "Espacios Costeros"
    ],
    "telefono": "(56+32) 250 5142",
    "email": "rfuentes@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Roberto Mario Fuentes Innocenti"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Francisca Javiera Navarro Moyano"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Maria Cristina Toro Pérez"
      }
    ],
    "integrantes": [
      {
        "prmID": "1013",
        "nombre": "Alejandro Bernales Maldonado",
        "partido": "PL",
        "distrito": "N°26",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1013"
      },
      {
        "prmID": "815",
        "nombre": "Sergio Bobadilla Muñoz",
        "partido": "UDI",
        "distrito": "N°20",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL815"
      },
      {
        "prmID": "1114",
        "nombre": "Félix Bugueño Sotelo",
        "partido": "FA",
        "distrito": "N°16",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1114"
      },
      {
        "prmID": "1195",
        "nombre": "Carlos Carvajal Gallardo",
        "partido": "IND",
        "distrito": "N°2",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1195"
      },
      {
        "prmID": "1117",
        "nombre": "Nathalie Castillo Rojas",
        "partido": "PC",
        "distrito": "N°5",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1117"
      },
      {
        "prmID": "1131",
        "nombre": "Mauro González Villarroel",
        "partido": "RN",
        "distrito": "N°26",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1131"
      },
      {
        "prmID": "1222",
        "nombre": "Andrea Macías Palma",
        "partido": "PS",
        "distrito": "N°27",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1222"
      },
      {
        "prmID": "1239",
        "nombre": "Fabián Ossandón Briceño",
        "partido": "PDG",
        "distrito": "N°3",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1239"
      },
      {
        "prmID": "1245",
        "nombre": "Alejandro Riquelme Ducci",
        "partido": "PREP",
        "distrito": "N°28",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1245"
      },
      {
        "prmID": "1074",
        "nombre": "Marisela Santibáñez Novoa",
        "partido": "IND",
        "distrito": "N°14",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1074"
      },
      {
        "prmID": "1177",
        "nombre": "Carolina Tello Rojas",
        "partido": "FA",
        "distrito": "N°5",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1177"
      },
      {
        "prmID": "1258",
        "nombre": "Guillermo Valdés Carmona",
        "partido": "PDG",
        "distrito": "N°17",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1258"
      },
      {
        "prmID": "1262",
        "nombre": "Diego Vergara Rodríguez",
        "partido": "PREP",
        "distrito": "N°14",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1262"
      }
    ]
  },
  {
    "id": "deportes",
    "prmID": "4910",
    "nombre": "Comisión de Deportes y Recreación",
    "descripcion": "Fomento del deporte recreativo y de alto rendimiento, actividad física y regulación deportiva.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Trophy",
    "color": "orange",
    "temas": [
      "Alto Rendimiento",
      "Sociedades Anónimas Deportivas",
      "Violencia en Estadios",
      "Mindep",
      "IND"
    ],
    "telefono": "(56+32) 250 5462",
    "email": "scosta@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Ximena Sonia Inostroza Dragicevic"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Milenka Stanka Kegevic Romero"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Silvia Laura Costa Diaz"
      }
    ],
    "integrantes": [
      {
        "prmID": "1074",
        "nombre": "Marisela Santibáñez Novoa",
        "partido": "IND",
        "distrito": "N°14",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1074"
      },
      {
        "prmID": "1102",
        "nombre": "Roberto Arroyo Muñoz",
        "partido": "IND",
        "distrito": "N°20",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1102"
      },
      {
        "prmID": "1193",
        "nombre": "Patricio Briones Moller",
        "partido": "PDG",
        "distrito": "N°20",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1193"
      },
      {
        "prmID": "1195",
        "nombre": "Carlos Carvajal Gallardo",
        "partido": "IND",
        "distrito": "N°2",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1195"
      },
      {
        "prmID": "1197",
        "nombre": "Carlos Chandía Alarcón",
        "partido": "RN",
        "distrito": "N°19",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1197"
      },
      {
        "prmID": "1200",
        "nombre": "Cristian Contreras Radovic",
        "partido": "PDG",
        "distrito": "N°8",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1200"
      },
      {
        "prmID": "1209",
        "nombre": "Matías Fernández Hartwig",
        "partido": "FA",
        "distrito": "N°24",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1209"
      },
      {
        "prmID": "1224",
        "nombre": "Cristian Mella Andaur",
        "partido": "DC",
        "distrito": "N°6",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1224"
      },
      {
        "prmID": "1251",
        "nombre": "Macarena Santelices Cañas",
        "partido": "PREP",
        "distrito": "N°12",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1251"
      },
      {
        "prmID": "1174",
        "nombre": "Marco Antonio Sulantay Olivares",
        "partido": "UDI",
        "distrito": "N°5",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1174"
      },
      {
        "prmID": "1175",
        "nombre": "Cristián Tapia Ramos",
        "partido": "IND",
        "distrito": "N°4",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1175"
      },
      {
        "prmID": "1176",
        "nombre": "Hotuiti Teao Drago",
        "partido": "IND",
        "distrito": "N°7",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1176"
      },
      {
        "prmID": "1263",
        "nombre": "Sebastián Zamora Soto",
        "partido": "IND",
        "distrito": "N°7",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1263"
      }
    ]
  },
  {
    "id": "zonas-extremas",
    "prmID": "4904",
    "nombre": "Comisión de Zonas Extremas y Antártica Chilena",
    "descripcion": "Legislación e incentivos especiales para las zonas extremas, aislamiento y territorio antártico.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Compass",
    "color": "blue",
    "temas": [
      "Antártica Chilena",
      "Subsidios de Aislamiento",
      "Conectividad Austral",
      "Incentivos Tributarios"
    ],
    "telefono": "(56+32) 250 5200",
    "email": "sherry.pena@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Pedro Nolasco Muga Ramírez"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Germán Andres Salazar Roblin"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Sherry Sacha Peña Bahamondes"
      }
    ],
    "integrantes": [
      {
        "prmID": "1208",
        "nombre": "Jorge Díaz Ibarra",
        "partido": "DC",
        "distrito": "N°1",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1208"
      },
      {
        "prmID": "803",
        "nombre": "René Alinco Bustos",
        "partido": "IND",
        "distrito": "N°27",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL803"
      },
      {
        "prmID": "1012",
        "nombre": "Boris Barrera Moreno",
        "partido": "PC",
        "distrito": "N°9",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1012"
      },
      {
        "prmID": "1110",
        "nombre": "Carlos Bianchi Chelech",
        "partido": "IND",
        "distrito": "N°28",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1110"
      },
      {
        "prmID": "1216",
        "nombre": "Stephanie Jéldrez Ortiz",
        "partido": "PREP",
        "distrito": "N°1",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1216"
      },
      {
        "prmID": "1215",
        "nombre": "Álvaro Jofré Cáceres",
        "partido": "PNL",
        "distrito": "N°2",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1215"
      },
      {
        "prmID": "1141",
        "nombre": "Luis Malla Valenzuela",
        "partido": "PL",
        "distrito": "N°1",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1141"
      },
      {
        "prmID": "1148",
        "nombre": "Javiera Morales Alvarado",
        "partido": "FA",
        "distrito": "N°28",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1148"
      },
      {
        "prmID": "1230",
        "nombre": "Alex Nahuelquin Nahuelquin",
        "partido": "PDG",
        "distrito": "N°26",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1230"
      },
      {
        "prmID": "1056",
        "nombre": "Emilia Nuyado Ancapichun",
        "partido": "PS",
        "distrito": "N°25",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1056"
      },
      {
        "prmID": "1244",
        "nombre": "Claudia Reyes Larenas",
        "partido": "PREP",
        "distrito": "N°26",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1244"
      },
      {
        "prmID": "1257",
        "nombre": "Alejandra Valdebenito Torres",
        "partido": "UDI",
        "distrito": "N°27",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1257"
      },
      {
        "prmID": "1261",
        "nombre": "Daniel Valenzuela Salazar",
        "partido": "IND",
        "distrito": "N°24",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1261"
      }
    ]
  },
  {
    "id": "seguridad",
    "prmID": "4903",
    "nombre": "Comisión de Seguridad Ciudadana",
    "descripcion": "Control de delitos violentos, reforzamiento de instituciones armadas y persecución de crimen organizado.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Shield",
    "color": "blue",
    "featured": true,
    "temas": [
      "Crimen Organizado",
      "Carabineros",
      "PDI",
      "Ley de Armas",
      "Ciberseguridad",
      "Seguridad Pública",
      "Narcotráfico"
    ],
    "telefono": "(56+32) 250 5052",
    "email": "seguridadcam@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Mario Arturo Rebolledo Coddou"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Hugo Antonio Balladares Gajardo"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Claudia Andrea Mora Ramos"
      }
    ],
    "integrantes": [
      {
        "prmID": "1100",
        "nombre": "Cristián Araya Lerdo de Tejada",
        "partido": "PREP",
        "distrito": "N°11",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1100"
      },
      {
        "prmID": "1099",
        "nombre": "Jaime Araya Guerrero",
        "partido": "IND",
        "distrito": "N°3",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1099"
      },
      {
        "prmID": "1104",
        "nombre": "Chiara Barchiesi Chávez",
        "partido": "PREP",
        "distrito": "N°6",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1104"
      },
      {
        "prmID": "1190",
        "nombre": "Enrique Bassaletti Riess",
        "partido": "IND",
        "distrito": "N°8",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1190"
      },
      {
        "prmID": "1199",
        "nombre": "Jaime Coloma Álamos",
        "partido": "UDI",
        "distrito": "N°14",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1199"
      },
      {
        "prmID": "1202",
        "nombre": "Eduardo Cretton Rebolledo",
        "partido": "UDI",
        "distrito": "N°22",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1202"
      },
      {
        "prmID": "1131",
        "nombre": "Mauro González Villarroel",
        "partido": "RN",
        "distrito": "N°26",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1131"
      },
      {
        "prmID": "1044",
        "nombre": "Raúl Leiva Carvajal",
        "partido": "PS",
        "distrito": "N°14",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1044"
      },
      {
        "prmID": "1152",
        "nombre": "Gloria Naveillan Arriagada",
        "partido": "PNL",
        "distrito": "N°22",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1152"
      },
      {
        "prmID": "1241",
        "nombre": "Patricio Pinilla Valencia",
        "partido": "DC",
        "distrito": "N°21",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1241"
      },
      {
        "prmID": "1250",
        "nombre": "Bernardo Salinas Maya",
        "partido": "IND",
        "distrito": "N°5",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1250"
      },
      {
        "prmID": "1256",
        "nombre": "Tatiana Urrutia Herrera",
        "partido": "FA",
        "distrito": "N°8",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1256"
      },
      {
        "prmID": "1259",
        "nombre": "Juan Marcelo Valenzuela Henríquez",
        "partido": "PDG",
        "distrito": "N°7",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1259"
      }
    ]
  },
  {
    "id": "cultura",
    "prmID": "4905",
    "nombre": "Comisión de Cultura, Artes y Comunicaciones",
    "descripcion": "Patrimonio cultural, fomento a las artes, televisión nacional y medios de comunicación.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Palette",
    "color": "purple",
    "temas": [
      "Patrimonio Cultural",
      "Fondos de Cultura",
      "Consejo de Monumentos",
      "Televisión Pública",
      "Artes"
    ],
    "telefono": "(56+32) 250 5483",
    "email": "comcultura@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Claudia Andrea Rodríguez Andrade"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Andrés Felipe Cruz González"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Lía Monserrat Arroyo Canessa"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Evelyn Lorena Gómez Salgado"
      }
    ],
    "integrantes": [
      {
        "prmID": "1247",
        "nombre": "Javiera Rodríguez Pascual",
        "partido": "PREP",
        "distrito": "N°9",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1247"
      },
      {
        "prmID": "1186",
        "nombre": "Ignacio Achurra Díaz",
        "partido": "FA",
        "distrito": "N°14",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1186"
      },
      {
        "prmID": "1013",
        "nombre": "Alejandro Bernales Maldonado",
        "partido": "PL",
        "distrito": "N°26",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1013"
      },
      {
        "prmID": "1197",
        "nombre": "Carlos Chandía Alarcón",
        "partido": "RN",
        "distrito": "N°19",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1197"
      },
      {
        "prmID": "1200",
        "nombre": "Cristian Contreras Radovic",
        "partido": "PDG",
        "distrito": "N°8",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1200"
      },
      {
        "prmID": "1122",
        "nombre": "Luis Alberto Cuello Peña y Lillo",
        "partido": "PC",
        "distrito": "N°7",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1122"
      },
      {
        "prmID": "1150",
        "nombre": "Benjamín Moreno Bascur",
        "partido": "PREP",
        "distrito": "N°17",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1150"
      },
      {
        "prmID": "1233",
        "nombre": "Ricardo Neumann Bertín",
        "partido": "UDI",
        "distrito": "N°16",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1233"
      },
      {
        "prmID": "1237",
        "nombre": "Francisco Orrego Gutiérrez",
        "partido": "RN",
        "distrito": "N°10",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1237"
      },
      {
        "prmID": "1062",
        "nombre": "Joanna Pérez Olea",
        "partido": "DEM",
        "distrito": "N°21",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1062"
      },
      {
        "prmID": "1073",
        "nombre": "Juan Santana Castillo",
        "partido": "PS",
        "distrito": "N°4",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1073"
      },
      {
        "prmID": "1082",
        "nombre": "Cristóbal Urruticoechea Ríos",
        "partido": "PNL",
        "distrito": "N°21",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1082"
      },
      {
        "prmID": "1182",
        "nombre": "Sebastián Videla Castillo",
        "partido": "IND",
        "distrito": "N°3",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1182"
      }
    ]
  },
  {
    "id": "desarrollo-social",
    "prmID": "4907",
    "nombre": "Comisión de Desarrollo Social, Superación de la Pobreza y Planificación",
    "descripcion": "Superación de la pobreza, políticas de inclusión social, grupos vulnerables y planificación.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "LifeBuoy",
    "color": "teal",
    "temas": [
      "Registro Social de Hogares",
      "Pobreza",
      "Subsidios Sociales",
      "Chile Cuida",
      "Inclusión"
    ],
    "telefono": "(56+32) 250 5000",
    "email": "llueiza@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Leonardo Enrique Lueiza Ureta"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Camila Hernando Martel"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Lorena Pascual Rathgeb"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Jrisi Elizabeth Mo Diamantidis Biterna"
      }
    ],
    "integrantes": [
      {
        "prmID": "1243",
        "nombre": "Tamara Ramírez Ramírez",
        "partido": "PDG",
        "distrito": "N°9",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1243"
      },
      {
        "prmID": "1207",
        "nombre": "Valentina Cáceres Monsálvez",
        "partido": "IND",
        "distrito": "N°15",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1207"
      },
      {
        "prmID": "1195",
        "nombre": "Carlos Carvajal Gallardo",
        "partido": "IND",
        "distrito": "N°2",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1195"
      },
      {
        "prmID": "1119",
        "nombre": "Sara Concha Smith",
        "partido": "PCCH",
        "distrito": "N°19",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1119"
      },
      {
        "prmID": "1201",
        "nombre": "Flor Contreras Vivallo",
        "partido": "PDG",
        "distrito": "N°23",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1201"
      },
      {
        "prmID": "1203",
        "nombre": "Sebastián Cristoffanini Jaraquemada",
        "partido": "PREP",
        "distrito": "N°16",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1203"
      },
      {
        "prmID": "1210",
        "nombre": "Gustavo Gatica Villarroel",
        "partido": "IND",
        "distrito": "N°8",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1210"
      },
      {
        "prmID": "1219",
        "nombre": "Tomás Kast Sommerhoff",
        "partido": "EVOP",
        "distrito": "N°23",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1219"
      },
      {
        "prmID": "1220",
        "nombre": "Leandro Kunstmann Collado",
        "partido": "PREP",
        "distrito": "N°24",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1220"
      },
      {
        "prmID": "1222",
        "nombre": "Andrea Macías Palma",
        "partido": "PS",
        "distrito": "N°27",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1222"
      },
      {
        "prmID": "1228",
        "nombre": "Paulina Muñoz Minte",
        "partido": "PNL",
        "distrito": "N°25",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1228"
      },
      {
        "prmID": "1153",
        "nombre": "Coca Ericka Ñanco Vásquez",
        "partido": "FA",
        "distrito": "N°23",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1153"
      },
      {
        "prmID": "1157",
        "nombre": "Marlene Pérez Cartes",
        "partido": "IND",
        "distrito": "N°20",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1157"
      }
    ]
  },
  {
    "id": "recursos-hidricos",
    "prmID": "4909",
    "nombre": "Comisión de Recursos Hídricos y Desertificación",
    "descripcion": "Gestión de recursos hídricos, combate a la desertificación, fiscalización DGA y riego.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Droplet",
    "color": "cyan",
    "temas": [
      "DGA",
      "Desalación",
      "Sequía",
      "APR",
      "Cuencas Hidrográficas",
      "Riego"
    ],
    "telefono": "(56+32) 250 5000",
    "email": "com.recursos.hidricos@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Rafael Alberto Ruz Parra"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Fabiola Alejandra Urbina Rouse"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Erica Margot Sanhueza Escalona"
      }
    ],
    "integrantes": [
      {
        "prmID": "1194",
        "nombre": "Daniel Bustos Leal",
        "partido": "PREP",
        "distrito": "N°18",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1194"
      },
      {
        "prmID": "1009",
        "nombre": "Jorge Alessandri Vergara",
        "partido": "UDI",
        "distrito": "N°10",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1009"
      },
      {
        "prmID": "1105",
        "nombre": "Héctor Barría Angulo",
        "partido": "DC",
        "distrito": "N°25",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1105"
      },
      {
        "prmID": "1107",
        "nombre": "María Francisca Bello Campos",
        "partido": "FA",
        "distrito": "N°6",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1107"
      },
      {
        "prmID": "1117",
        "nombre": "Nathalie Castillo Rojas",
        "partido": "PC",
        "distrito": "N°5",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1117"
      },
      {
        "prmID": "1206",
        "nombre": "Carolina Cucumides Calderón",
        "partido": "IND",
        "distrito": "N°16",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1206"
      },
      {
        "prmID": "843",
        "nombre": "René Manuel García García",
        "partido": "RN",
        "distrito": "N°23",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL843"
      },
      {
        "prmID": "986",
        "nombre": "Marcela Hernando Pérez",
        "partido": "PR",
        "distrito": "N°3",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL986"
      },
      {
        "prmID": "1229",
        "nombre": "Javier Muñoz Riquelme",
        "partido": "DC",
        "distrito": "N°17",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1229"
      },
      {
        "prmID": "1177",
        "nombre": "Carolina Tello Rojas",
        "partido": "FA",
        "distrito": "N°5",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1177"
      },
      {
        "prmID": "1254",
        "nombre": "Ignacio Urcullú Clèment-Lund",
        "partido": "PREP",
        "distrito": "N°4",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1254"
      },
      {
        "prmID": "1255",
        "nombre": "Eileen Urqueta Rojas",
        "partido": "PDG",
        "distrito": "N°5",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1255"
      },
      {
        "prmID": "1264",
        "nombre": "Fernando Zamorano Peralta",
        "partido": "PPD",
        "distrito": "N°15",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1264"
      }
    ]
  },
  {
    "id": "emergencias",
    "prmID": "4912",
    "nombre": "Comisión de Emergencia, Desastres y Bomberos",
    "descripcion": "Prevención y respuesta ante catástrofes naturales, incendios, apoyo a Bomberos y SENAPRED.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Flame",
    "color": "red",
    "temas": [
      "SENAPRED",
      "Bomberos de Chile",
      "Incendios Forestales",
      "Gestión de Riesgos",
      "Reconstrucción"
    ],
    "telefono": "(56+32) 250 5390",
    "email": "cdiaz@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "María Cristina Díaz Fuenzalida"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Carolina Pérez Quinzacara"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Sherry Sacha Peña Bahamondes"
      }
    ],
    "integrantes": [
      {
        "prmID": "1258",
        "nombre": "Guillermo Valdés Carmona",
        "partido": "PDG",
        "distrito": "N°17",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1258"
      },
      {
        "prmID": "1201",
        "nombre": "Flor Contreras Vivallo",
        "partido": "PDG",
        "distrito": "N°23",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1201"
      },
      {
        "prmID": "1216",
        "nombre": "Stephanie Jéldrez Ortiz",
        "partido": "PREP",
        "distrito": "N°1",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1216"
      },
      {
        "prmID": "1227",
        "nombre": "Claudia Mora Vega",
        "partido": "RN",
        "distrito": "N°11",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1227"
      },
      {
        "prmID": "1153",
        "nombre": "Coca Ericka Ñanco Vásquez",
        "partido": "FA",
        "distrito": "N°23",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1153"
      },
      {
        "prmID": "1238",
        "nombre": "Álvaro Ortiz Vera",
        "partido": "DC",
        "distrito": "N°20",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1238"
      },
      {
        "prmID": "1242",
        "nombre": "Rodrigo Ramírez Parra",
        "partido": "IND",
        "distrito": "N°18",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1242"
      },
      {
        "prmID": "1246",
        "nombre": "José Antonio Rivas Villalobos",
        "partido": "PS",
        "distrito": "N°20",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1246"
      },
      {
        "prmID": "1171",
        "nombre": "Emilia Schneider Videla",
        "partido": "FA",
        "distrito": "N°10",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1171"
      },
      {
        "prmID": "1173",
        "nombre": "Daniela Serrano Salazar",
        "partido": "PC",
        "distrito": "N°12",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1173"
      },
      {
        "prmID": "1253",
        "nombre": "Fernando Ugarte Tejeda",
        "partido": "PREP",
        "distrito": "N°15",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1253"
      },
      {
        "prmID": "1180",
        "nombre": "Consuelo Veloso Ávila",
        "partido": "FA",
        "distrito": "N°18",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1180"
      },
      {
        "prmID": "1183",
        "nombre": "Flor Weisse Novoa",
        "partido": "UDI",
        "distrito": "N°21",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1183"
      }
    ]
  },
  {
    "id": "mujeres-genero",
    "prmID": "4913",
    "nombre": "Comisión de Mujeres y Equidad de Género",
    "descripcion": "Equidad de género, erradicación de la violencia hacia las mujeres y derechos reproductivos.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Sparkles",
    "color": "pink",
    "temas": [
      "Violencia de Género",
      "Ley Integral",
      "Brecha Salarial",
      "Corresponsabilidad",
      "SernamEG"
    ],
    "telefono": "(56+32) 250 5462",
    "email": "scosta@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Ximena Sonia Inostroza Dragicevic"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Milenka Stanka Kegevic Romero"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Silvia Laura Costa Diaz"
      }
    ],
    "integrantes": [
      {
        "prmID": "1255",
        "nombre": "Eileen Urqueta Rojas",
        "partido": "PDG",
        "distrito": "N°5",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1255"
      },
      {
        "prmID": "1100",
        "nombre": "Cristián Araya Lerdo de Tejada",
        "partido": "PREP",
        "distrito": "N°11",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1100"
      },
      {
        "prmID": "1191",
        "nombre": "Valentina Becerra Peña",
        "partido": "PREP",
        "distrito": "N°13",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1191"
      },
      {
        "prmID": "1119",
        "nombre": "Sara Concha Smith",
        "partido": "PCCH",
        "distrito": "N°19",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1119"
      },
      {
        "prmID": "1206",
        "nombre": "Carolina Cucumides Calderón",
        "partido": "IND",
        "distrito": "N°16",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1206"
      },
      {
        "prmID": "1213",
        "nombre": "Irací Hassler Jacob",
        "partido": "PC",
        "distrito": "N°10",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1213"
      },
      {
        "prmID": "1227",
        "nombre": "Claudia Mora Vega",
        "partido": "RN",
        "distrito": "N°11",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1227"
      },
      {
        "prmID": "1231",
        "nombre": "Ximena Naranjo Pinto",
        "partido": "IND",
        "distrito": "N°2",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1231"
      },
      {
        "prmID": "1061",
        "nombre": "Andrea Parra Sauterel",
        "partido": "PPD",
        "distrito": "N°22",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1061"
      },
      {
        "prmID": "1247",
        "nombre": "Javiera Rodríguez Pascual",
        "partido": "PREP",
        "distrito": "N°9",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1247"
      },
      {
        "prmID": "1171",
        "nombre": "Emilia Schneider Videla",
        "partido": "FA",
        "distrito": "N°10",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1171"
      },
      {
        "prmID": "1252",
        "nombre": "Constanza Schonhaut Soto",
        "partido": "FA",
        "distrito": "N°11",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1252"
      },
      {
        "prmID": "1180",
        "nombre": "Consuelo Veloso Ávila",
        "partido": "FA",
        "distrito": "N°18",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1180"
      }
    ]
  },
  {
    "id": "personas-mayores",
    "prmID": "4914",
    "nombre": "Comisión de Personas Mayores y Discapacidad",
    "descripcion": "Derechos e inclusión de las personas mayores y personas con discapacidad.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Smile",
    "color": "teal",
    "temas": [
      "SENAMA",
      "Discapacidad",
      "Inclusión Laboral",
      "Cuidados",
      "Accesibilidad"
    ],
    "telefono": "(56+32) 250 5000",
    "email": "com.personasmayoresydiscapacidad@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Mathías Claudius Lindhorst Fernández"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Fernando Javier García Leiva"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Paula Andrea Batarce Valdés"
      }
    ],
    "integrantes": [
      {
        "prmID": "1141",
        "nombre": "Luis Malla Valenzuela",
        "partido": "PL",
        "distrito": "N°1",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1141"
      },
      {
        "prmID": "1191",
        "nombre": "Valentina Becerra Peña",
        "partido": "PREP",
        "distrito": "N°13",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1191"
      },
      {
        "prmID": "1114",
        "nombre": "Félix Bugueño Sotelo",
        "partido": "FA",
        "distrito": "N°16",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1114"
      },
      {
        "prmID": "1208",
        "nombre": "Jorge Díaz Ibarra",
        "partido": "DC",
        "distrito": "N°1",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1208"
      },
      {
        "prmID": "1128",
        "nombre": "Ana María Gazmuri Vieira",
        "partido": "PAH",
        "distrito": "N°12",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1128"
      },
      {
        "prmID": "1211",
        "nombre": "Sofía González Cortés",
        "partido": "PC",
        "distrito": "N°6",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1211"
      },
      {
        "prmID": "1132",
        "nombre": "Jorge Guzmán Zepeda",
        "partido": "EVOP",
        "distrito": "N°17",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1132"
      },
      {
        "prmID": "1230",
        "nombre": "Alex Nahuelquin Nahuelquin",
        "partido": "PDG",
        "distrito": "N°26",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1230"
      },
      {
        "prmID": "1231",
        "nombre": "Ximena Naranjo Pinto",
        "partido": "IND",
        "distrito": "N°2",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1231"
      },
      {
        "prmID": "1232",
        "nombre": "Cristian Neira Martínez",
        "partido": "PREP",
        "distrito": "N°23",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1232"
      },
      {
        "prmID": "1056",
        "nombre": "Emilia Nuyado Ancapichun",
        "partido": "PS",
        "distrito": "N°25",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1056"
      },
      {
        "prmID": "1255",
        "nombre": "Eileen Urqueta Rojas",
        "partido": "PDG",
        "distrito": "N°5",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1255"
      },
      {
        "prmID": "1256",
        "nombre": "Tatiana Urrutia Herrera",
        "partido": "FA",
        "distrito": "N°8",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1256"
      }
    ]
  },
  {
    "id": "inteligencia-estado",
    "prmID": "4911",
    "nombre": "Comisión de Control del Sistema de Inteligencia del Estado",
    "descripcion": "Supervisión y control del Sistema de Inteligencia del Estado y seguridad de la información.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Eye",
    "color": "slate",
    "temas": [
      "ANI",
      "Sistema de Inteligencia del Estado",
      "Seguridad Nacional",
      "Control Parlamentario"
    ],
    "telefono": "(56+32) 250 5000",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Carlos Fernando Cámara Oyarzo"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Elizabeth Michelle Cangas Shand"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Carolina Andrea González Holmes"
      }
    ],
    "integrantes": [
      {
        "prmID": "1235",
        "nombre": "Javier Olivares Avendaño",
        "partido": "PDG",
        "distrito": "N°6",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1235"
      },
      {
        "prmID": "1015",
        "nombre": "Jorge Brito Hasbún",
        "partido": "FA",
        "distrito": "N°7",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1015"
      },
      {
        "prmID": "1211",
        "nombre": "Sofía González Cortés",
        "partido": "PC",
        "distrito": "N°6",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1211"
      },
      {
        "prmID": "1038",
        "nombre": "Marcos Ilabaca Cerda",
        "partido": "PS",
        "distrito": "N°24",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1038"
      },
      {
        "prmID": "1060",
        "nombre": "Luis Pardo Sáinz",
        "partido": "RN",
        "distrito": "N°6",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1060"
      },
      {
        "prmID": "1172",
        "nombre": "Stephan Schubert Rubio",
        "partido": "PREP",
        "distrito": "N°23",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1172"
      },
      {
        "prmID": "1183",
        "nombre": "Flor Weisse Novoa",
        "partido": "UDI",
        "distrito": "N°21",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1183"
      }
    ]
  },
  {
    "id": "subcomision-reglamento",
    "prmID": "4882",
    "nombre": "Comisión de Subcomisión de Reglamento",
    "descripcion": "Revisión técnica de normas reglamentarias internas y procedimientos parlamentarios.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "FileText",
    "color": "slate",
    "temas": [
      "Reglamento de la Cámara",
      "Procedimientos Parlamentarios",
      "Reformas Reglamentarias"
    ],
    "telefono": "(56+32) 250",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Patricio Alberto Velásquez Weisse"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Margarita Maria Risopatron Lemaitre"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Cecilia Elizabeth Césped Riquelme"
      }
    ],
    "integrantes": []
  },
  {
    "id": "subcomision-crimen-organizado",
    "prmID": "4883",
    "nombre": "Comisión de Subcomisión de Crimen Organizado",
    "descripcion": "Estudio especializado de proyectos y medidas contra el crimen organizado transnacional.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "ShieldAlert",
    "color": "red",
    "temas": [
      "Crimen Organizado",
      "Narcotráfico Transnacional",
      "Lavado de Activos"
    ],
    "telefono": "(56+32) 250",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Mario Arturo Rebolledo Coddou"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Hugo Antonio Balladares Gajardo"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Claudia Andrea Mora Ramos"
      }
    ],
    "integrantes": []
  },
  {
    "id": "revisora-cuentas",
    "prmID": "4908",
    "nombre": "Comisión de Revisora de Cuentas",
    "descripcion": "Fiscalización interna, examen de cuentas y presupuesto de la Cámara de Diputadas y Diputados.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Calculator",
    "color": "slate",
    "temas": [
      "Auditoría Interna",
      "Presupuesto de la Cámara",
      "Fiscalización Financiera Interna"
    ],
    "telefono": "(56+32) 250 5000",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Carlos Fernando Cámara Oyarzo"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Elizabeth Michelle Cangas Shand"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Carolina Andrea González Holmes"
      }
    ],
    "integrantes": [
      {
        "prmID": "1264",
        "nombre": "Fernando Zamorano Peralta",
        "partido": "PPD",
        "distrito": "N°15",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1264"
      },
      {
        "prmID": "1012",
        "nombre": "Boris Barrera Moreno",
        "partido": "PC",
        "distrito": "N°9",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1012"
      },
      {
        "prmID": "1209",
        "nombre": "Matías Fernández Hartwig",
        "partido": "FA",
        "distrito": "N°24",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1209"
      },
      {
        "prmID": "843",
        "nombre": "René Manuel García García",
        "partido": "RN",
        "distrito": "N°23",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL843"
      },
      {
        "prmID": "1218",
        "nombre": "José Antonio Kast Adriasola",
        "partido": "PREP",
        "distrito": "N°10",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1218"
      },
      {
        "prmID": "1150",
        "nombre": "Benjamín Moreno Bascur",
        "partido": "PREP",
        "distrito": "N°17",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1150"
      },
      {
        "prmID": "1239",
        "nombre": "Fabián Ossandón Briceño",
        "partido": "PDG",
        "distrito": "N°3",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1239"
      },
      {
        "prmID": "1174",
        "nombre": "Marco Antonio Sulantay Olivares",
        "partido": "UDI",
        "distrito": "N°5",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1174"
      },
      {
        "prmID": "1181",
        "nombre": "Nelson Venegas Salazar",
        "partido": "PS",
        "distrito": "N°6",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1181"
      }
    ]
  },
  {
    "id": "etica",
    "prmID": "4906",
    "nombre": "Comisión de Ética y Transparencia",
    "descripcion": "Vigilancia de la ética parlamentaria, probidad, deberes y sanciones a diputadas y diputados.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Scale",
    "color": "indigo",
    "temas": [
      "Conducta Parlamentaria",
      "Sanciones Disciplinarias",
      "Transparencia",
      "Probidad"
    ],
    "telefono": "(56+32) 250 5052",
    "email": "cmora@congreso.cl",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Mario Arturo Rebolledo Coddou"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Hugo Antonio Balladares Gajardo"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Claudia Andrea Mora Ramos"
      }
    ],
    "integrantes": [
      {
        "prmID": "1253",
        "nombre": "Fernando Ugarte Tejeda",
        "partido": "PREP",
        "distrito": "N°15",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1253"
      },
      {
        "prmID": "1017",
        "nombre": "Álvaro Carter Fernández",
        "partido": "PREP",
        "distrito": "N°12",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1017"
      },
      {
        "prmID": "1195",
        "nombre": "Carlos Carvajal Gallardo",
        "partido": "IND",
        "distrito": "N°2",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1195"
      },
      {
        "prmID": "1127",
        "nombre": "Lorena Fries Monleón",
        "partido": "FA",
        "distrito": "N°10",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1127"
      },
      {
        "prmID": "1210",
        "nombre": "Gustavo Gatica Villarroel",
        "partido": "IND",
        "distrito": "N°8",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1210"
      },
      {
        "prmID": "1132",
        "nombre": "Jorge Guzmán Zepeda",
        "partido": "EVOP",
        "distrito": "N°17",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1132"
      },
      {
        "prmID": "1039",
        "nombre": "Pamela Jiles Moreno",
        "partido": "PDG",
        "distrito": "N°12",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1039"
      },
      {
        "prmID": "1222",
        "nombre": "Andrea Macías Palma",
        "partido": "PS",
        "distrito": "N°27",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1222"
      },
      {
        "prmID": "1166",
        "nombre": "Natalia Romero Talguia",
        "partido": "IND",
        "distrito": "N°15",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1166"
      }
    ]
  },
  {
    "id": "regimen-interno",
    "prmID": "4901",
    "nombre": "Comisión de Régimen Interno y Administración",
    "descripcion": "Administración institucional, funcionamiento de la corporación y gestión de personal.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Building2",
    "color": "slate",
    "temas": [
      "Administración de la Cámara",
      "Personal",
      "Infraestructura",
      "Modernización Institucional"
    ],
    "telefono": "(56+32) 250 5000",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Miguel Humberto Landeros Perkic"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Sebastián Ignacio Flores Cuneo"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "Patricia del Carmen Miranda Ramos"
      }
    ],
    "integrantes": [
      {
        "prmID": "1009",
        "nombre": "Jorge Alessandri Vergara",
        "partido": "UDI",
        "distrito": "N°10",
        "rol": "Presidente de Comisión",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1009"
      },
      {
        "prmID": "1189",
        "nombre": "Jaime Bassa Mercado",
        "partido": "FA",
        "distrito": "N°7",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1189"
      },
      {
        "prmID": "1116",
        "nombre": "Felipe Camaño Cárdenas",
        "partido": "IND",
        "distrito": "N°19",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1116"
      },
      {
        "prmID": "1201",
        "nombre": "Flor Contreras Vivallo",
        "partido": "PDG",
        "distrito": "N°23",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1201"
      },
      {
        "prmID": "1025",
        "nombre": "Catalina Del Real Mihovilovic",
        "partido": "PREP",
        "distrito": "N°11",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1025"
      },
      {
        "prmID": "1142",
        "nombre": "Daniel Manouchehri Lobos",
        "partido": "PS",
        "distrito": "N°5",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1142"
      },
      {
        "prmID": "1152",
        "nombre": "Gloria Naveillan Arriagada",
        "partido": "PNL",
        "distrito": "N°22",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1152"
      },
      {
        "prmID": "1059",
        "nombre": "Ximena Ossandón Irarrázabal",
        "partido": "RN",
        "distrito": "N°12",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1059"
      },
      {
        "prmID": "1061",
        "nombre": "Andrea Parra Sauterel",
        "partido": "PPD",
        "distrito": "N°22",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1061"
      },
      {
        "prmID": "1074",
        "nombre": "Marisela Santibáñez Novoa",
        "partido": "IND",
        "distrito": "N°14",
        "rol": "Miembro Titular",
        "fotoUrl": "https://www.camara.cl/img.aspx?prmID=GRCL1074"
      }
    ]
  },
  {
    "id": "subcomision-comunicaciones",
    "prmID": "4915",
    "nombre": "Comisión de Subcomisión de Régimen Interno en materia de Comunicaciones",
    "descripcion": "Supervisión de medios de comunicación institucional, canal CDTV y radio de la Cámara.",
    "estado": "Comisión Permanente",
    "chamber": "CD",
    "prefix": "cd-",
    "icon": "Tv",
    "color": "slate",
    "temas": [
      "CDTV",
      "Radio Cámara",
      "Comunicaciones Institucionales",
      "Prensa"
    ],
    "telefono": "(56+32) 250 5000",
    "staff": [
      {
        "cargo": "Abogado Secretario",
        "nombre": "Luis Amado Rojas Gallardo"
      },
      {
        "cargo": "Abogado Ayudante",
        "nombre": "Constanza María F. Toro Justiniano"
      },
      {
        "cargo": "Secretaria Ejecutiva",
        "nombre": "María Carolina Cancino Díaz"
      }
    ],
    "integrantes": []
  }
];

export const SENADO_COMISIONES_DETALLE: ComisionMeta[] = [
  {
    id: "gobierno",
    senadoId: "185",
    nombre: "Comisión de Gobierno, Descentralización y Regionalización",
    descripcion: "Reforma al Estado, descentralización fiscal y administrativa, gobiernos regionales, municipios y división político-administrativa.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Landmark",
    color: "blue",
    featured: true,
    telefono: "(56-32) 250 4116",
    email: "gobsen@senado.cl",
    temas: ["Descentralización","Gobiernos Regionales","Municipios","Modernización del Estado","Regiones"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Juan Pablo Durán"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Niscia Rubio"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Beatriz Galleguillos"
      }
    ],
    integrantes: [
      {
        nombre: "Danisa Astudillo Peiretti",
        partido: "PS",
        rol: "Presidenta de Comisión",
        email: "dastudillo@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13AA-0722-E063-5A68A8C08157/danisa-astudillo-pieretti-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Miguel Ángel Becker Alvear",
        partido: "RN",
        rol: "Miembro Titular",
        email: "mbecker@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC30-6F29-E063-5968A8C00BC5/miguel-angel-becker-alvear-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Loreto Carvajal Ambiado",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "lcarvajal@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBAB-6F29-E063-5968A8C00BC5/loreto-carvajal-ambiado-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Renzo Trisotti Martínez",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "rtrisotti@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBC8-6F29-E063-5968A8C00BC5/renzo-trisotti-martinez-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Esteban Velásquez Núñez",
        partido: "FRVS",
        rol: "Miembro Titular",
        email: "evelasquez@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC1C-6F29-E063-5968A8C00BC5/esteban-velasquez-nunez-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "relaciones-exteriores",
    senadoId: "221",
    nombre: "Comisión de Relaciones Exteriores",
    descripcion: "Tratados y acuerdos internacionales, política exterior de Chile, integración vecinal y representación diplomática.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Globe",
    color: "blue",
    featured: true,
    telefono: "(56-32) 2504348",
    email: "relacionesexteriores@senado.cl",
    temas: ["Tratados Internacionales","Cancillería","Comercio Exterior","Límites","Integración Regional"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Julio Cámara"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Magdalena Ascorra"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Paula  Sagredo"
      }
    ],
    integrantes: [
      {
        nombre: "Rodolfo Carter Fernández",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "rcarter@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13AF-0722-E063-5A68A8C08157/rodolfo-carter-fernandez-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Loreto Carvajal Ambiado",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "lcarvajal@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBAB-6F29-E063-5968A8C00BC5/loreto-carvajal-ambiado-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Vlado Mirosevic Verdugo",
        partido: "PL",
        rol: "Miembro Titular",
        email: "vmirosevic@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBBC-6F29-E063-5968A8C00BC5/vlado-mirosevic-verdugo-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Iván Moreira Barros",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "imoreira@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DA07-6F29-E063-5968A8C00BC5/ivan-moreira-barros-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Manuel José Ossandón Irarrázabal",
        partido: "RN",
        rol: "Presidente de Comisión",
        email: "mjossandon@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBA4-6F29-E063-5968A8C00BC5/manuel-jose-ossandon-irarrazabal-sen_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "constitucion",
    senadoId: "186",
    nombre: "Comisión de Constitución, Legislación, Justicia y Reglamento",
    descripcion: "Reformas a la Constitución Política, leyes orgánicas constitucionales, sistema judicial, nombramientos de ministros de Corte y TC.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Scale",
    color: "slate",
    featured: true,
    telefono: "322504225-3225",
    email: "constitucion@senado.cl",
    temas: ["Constitución","Corte Suprema","Tribunal Constitucional","Justicia","Leyes Orgánicas","Código Penal"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Ignacio Vasquez"
      },
      {
        cargo: "Abogado Secretario",
        nombre: "Rodrigo Pineda"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Cristián Contador"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Mauricio Fuentes"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Alejandra Díaz"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Lorena Martínez"
      }
    ],
    integrantes: [
      {
        nombre: "Pedro Araya Guerrero",
        partido: "PPD",
        rol: "Presidente de Comisión",
        email: "paraya@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DAD8-6F29-E063-5968A8C00BC5/pedro-araya-guerrero-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Andrés Longton Herrera",
        partido: "RN",
        rol: "Miembro Titular",
        email: "alongton@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBF7-6F29-E063-5968A8C00BC5/andres-longton-herrera-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Claudia Pascual Grau",
        partido: "PC",
        rol: "Miembro Titular",
        email: "cpascual@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DCA1-6F29-E063-5968A8C00BC5/claudia-pascual-grau-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Arturo Squella Ovalle",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "asquella@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-D9F5-6F29-E063-5968A8C00BC5/arturo-squella-ovalle-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Paulina Vodanovic Rojas",
        partido: "PS",
        rol: "Miembro Titular",
        email: "pvodanovic@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC24-6F29-E063-5968A8C00BC5/paulina-vodanovic-rojas-sen_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "economia",
    senadoId: "187",
    nombre: "Comisión de Economía",
    descripcion: "Fomento productivo, libre competencia, protección al consumidor, inversiones, pymes y desarrollo económico.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "TrendingUp",
    color: "emerald",
    featured: true,
    telefono: "(56-32) 250 4336",
    email: "econosen@senado.cl",
    temas: ["Libre Competencia","SERNAC","Pymes","Inversión","Comercio","Mercados"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Pedro Fadic"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Robert Angelbeck"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Claudia Karmy"
      }
    ],
    integrantes: [
      {
        nombre: "Ricardo Celis Araya",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "rcelis@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBDD-6F29-E063-5968A8C00BC5/ricardo-celis-araya-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Diego Ibáñez Cotroneo",
        partido: "FA",
        rol: "Miembro Titular",
        email: "dibanez@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBEE-6F29-E063-5968A8C00BC5/diego-ibanez-cotroneo-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Carlos Ignacio Kuschel Silva",
        partido: "RN",
        rol: "Miembro Titular",
        email: "ckuschel@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DA66-6F29-E063-5968A8C00BC5/carlos-ignacio-kuschel-silva-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Gastón Saavedra Chandía",
        partido: "PS",
        rol: "Presidente de Comisión",
        email: "gsaavedra@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC10-6F29-E063-5968A8C00BC5/gaston-saavedra-chandia-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Matías Walker Prieto",
        partido: "Demócratas",
        rol: "Miembro Titular",
        email: "mwalker@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-D9FC-6F29-E063-5968A8C00BC5/matias-walker-prieto-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "hacienda",
    senadoId: "188",
    nombre: "Comisión de Hacienda",
    descripcion: "Ley de Presupuestos de la Nación, política tributaria, sostenibilidad fiscal, deuda pública y regulación financiera.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "DollarSign",
    color: "emerald",
    featured: true,
    telefono: "(56-32) 250 4402",
    email: "hacisen@senado.cl",
    temas: ["Presupuesto Nacional","Reforma Tributaria","Sostenibilidad Fiscal","Pacto Fiscal","CFA","Deuda"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "María Soledad Aravena"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Alejandra Pacheco"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Sebastián Montenegro"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Cecilia Vielma"
      }
    ],
    integrantes: [
      {
        nombre: "Rodolfo Carter Fernández",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "rcarter@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13AF-0722-E063-5A68A8C08157/rodolfo-carter-fernandez-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Daniella Cicardini Milla",
        partido: "PS",
        rol: "Miembro Titular",
        email: "dcicardini@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBAC-6F29-E063-5968A8C00BC5/daniella-cicardini-milla-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "María José Gatica Bertin",
        partido: "RN",
        rol: "Miembro Titular",
        email: "mgatica@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC9B-6F29-E063-5968A8C00BC5/maria-jose-gatica-bertin-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Javier Macaya Danús",
        partido: "UDI",
        rol: "Presidente de Comisión",
        email: "jmacaya@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-D9E9-6F29-E063-5968A8C00BC5/javier-macaya-danus-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Paulina Vodanovic Rojas",
        partido: "PS",
        rol: "Miembro Titular",
        email: "pvodanovic@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC24-6F29-E063-5968A8C00BC5/paulina-vodanovic-rojas-sen_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "educacion",
    senadoId: "189",
    nombre: "Comisión de Educación",
    descripcion: "Políticas educativas nacionales, financiamiento escolar y superior, estatuto docente, SLEP y calidad educativa.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "GraduationCap",
    color: "indigo",
    featured: true,
    telefono: "(56-32) 250 4040",
    email: "edusen@senado.cl",
    temas: ["Educación Escolar","Educación Superior","SLEP","Estatuto Docente","Gratuidad","Calidad"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Francisco Vives"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Carol Fuller"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Diana Robles"
      }
    ],
    integrantes: [
      {
        nombre: "Rojo Edwards",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "redwards@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC97-6F29-E063-5968A8C00BC5/rojo-edwards-silva-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Vlado Mirosevic Verdugo",
        partido: "PL",
        rol: "Miembro Titular",
        email: "vmirosevic@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBBC-6F29-E063-5968A8C00BC5/vlado-mirosevic-verdugo-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Yasna Provoste Campillay",
        partido: "DC",
        rol: "Miembro Titular",
        email: "yprovoste@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBC3-6F29-E063-5968A8C00BC5/yasna-provoste-campillay-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Gustavo Sanhueza Dueñas",
        partido: "UDI",
        rol: "Presidente de Comisión",
        email: "gsanhueza@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC11-6F29-E063-5968A8C00BC5/gustavo-sanhueza-duenas-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Cristian Vial Maceratta",
        partido: "IND",
        rol: "Miembro Titular",
        email: "cvial@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13BC-0722-E063-5A68A8C08157/cristian-vial-maceratta-sen_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "defensa",
    senadoId: "190",
    nombre: "Comisión de Defensa Nacional",
    descripcion: "Soberanía nacional, Fuerzas Armadas (Ejército, Armada, FACH), compras militares, defensa cibernética y fronteras.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Shield",
    color: "slate",
    telefono: "(56-32) 250 4604",
    email: "defensen@senado.cl",
    temas: ["Fuerzas Armadas","Soberanía","Defensa Nacional","Ciberdefensa","Fronteras"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Milena Karelovic"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Fernanda Esteban"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Mabel Alberti"
      }
    ],
    integrantes: [
      {
        nombre: "Pedro Araya Guerrero",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "paraya@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DAD8-6F29-E063-5968A8C00BC5/pedro-araya-guerrero-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Camila Flores Oporto",
        partido: "RN",
        rol: "Miembro Titular",
        email: "cflores@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBE7-6F29-E063-5968A8C00BC5/camila-flores-oporto-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Francisco Huenchumilla Jaramillo",
        partido: "DC",
        rol: "Presidente de Comisión",
        email: "fhuenchumilla@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DAFD-6F29-E063-5968A8C00BC5/francisco-huenchumilla-jaramillo-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Gastón Saavedra Chandía",
        partido: "PS",
        rol: "Miembro Titular",
        email: "gsaavedra@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC10-6F29-E063-5968A8C00BC5/gaston-saavedra-chandia-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Cristian Vial Maceratta",
        partido: "IND",
        rol: "Miembro Titular",
        email: "cvial@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13BC-0722-E063-5A68A8C08157/cristian-vial-maceratta-sen_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "obras-publicas",
    senadoId: "191",
    nombre: "Comisión de Obras Públicas",
    descripcion: "Infraestructura vial, portuaria y aeroportuaria, concesiones públicas, agua potable rural y conectividad nacional.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Truck",
    color: "amber",
    telefono: "(56-32) 250 4604",
    email: "ooppsen@senado.cl",
    temas: ["Concesiones","MOP","Carreteras","Puentes","Agua Potable Rural","Infraestructura"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Milena Karelovic"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Fernanda Esteban"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Mabel Alberti"
      }
    ],
    integrantes: [
      {
        nombre: "Rodolfo Carter Fernández",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "rcarter@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13AF-0722-E063-5A68A8C08157/rodolfo-carter-fernandez-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Alfonso De Urresti Longton",
        partido: "PS",
        rol: "Miembro Titular",
        email: "adeurresti@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DAA4-6F29-E063-5968A8C00BC5/alfonso-de-urresti-longton-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "María José Gatica Bertin",
        partido: "RN",
        rol: "Presidente de Comisión",
        email: "mgatica@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC9B-6F29-E063-5968A8C00BC5/maria-jose-gatica-bertin-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Ximena Ordenes Neira",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "xordenes@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC8E-6F29-E063-5968A8C00BC5/ximena-ordenes-neira-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Ignacio Urrutia Bonilla",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "iurrutia@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DB61-6F29-E063-5968A8C00BC5/ignacio-urrutia-bonilla-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "agricultura",
    senadoId: "192",
    nombre: "Comisión de Agricultura",
    descripcion: "Desarrollo silvoagropecuario, seguridad alimentaria, fiscalización SAG/INDAP, uso de suelos y recursos rurales.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Sprout",
    color: "emerald",
    telefono: "(56-32) 250 4075",
    email: "agrisen@senado.cl",
    temas: ["SAG","INDAP","Suelo Agrícola","Seguridad Alimentaria","Riego","Desarrollo Rural"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Ximena Belmar"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Carolina Loyola"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Elizabeth Donoso"
      }
    ],
    integrantes: [
      {
        nombre: "Andrea Balladares Letelier",
        partido: "RN",
        rol: "Miembro Titular",
        email: "aballadares@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13AB-0722-E063-5A68A8C08157/andrea-balladares-letelier-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Loreto Carvajal Ambiado",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "lcarvajal@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBAB-6F29-E063-5968A8C00BC5/loreto-carvajal-ambiado-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Alfonso De Urresti Longton",
        partido: "PS",
        rol: "Miembro Titular",
        email: "adeurresti@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DAA4-6F29-E063-5968A8C00BC5/alfonso-de-urresti-longton-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Alejandra Sepúlveda Orbenes",
        partido: "IND",
        rol: "Presidente de Comisión",
        email: "asepulveda@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DB22-6F29-E063-5968A8C00BC5/alejandra-sepulveda-orbenes-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Ignacio Urrutia Bonilla",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "iurrutia@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DB61-6F29-E063-5968A8C00BC5/ignacio-urrutia-bonilla-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "medio-ambiente",
    senadoId: "193",
    nombre: "Comisión de Medio Ambiente, Cambio Climático y Bienes Nacionales",
    descripcion: "Evaluación ambiental, ley de glaciares, mitigación climática, biodiversidad, áreas protegidas y bienes fiscales.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Leaf",
    color: "emerald",
    featured: true,
    telefono: "(56-32) 250 4250",
    email: "medioambiente@senado.cl",
    temas: ["Cambio Climático","Biodiversidad","SEIA","Glaciares","Bienes Nacionales","Áreas Protegidas"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Juan Pablo Libuy"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Nicolás Montero"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "María Teresa Ibarra"
      }
    ],
    integrantes: [
      {
        nombre: "Miguel Ángel Calisto Águila",
        partido: "DEM",
        rol: "Miembro Titular",
        email: "mcalisto@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBD9-6F29-E063-5968A8C00BC5/miguel-angel-calisto-aguila-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Ricardo Celis Araya",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "rcelis@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBDD-6F29-E063-5968A8C00BC5/ricardo-celis-araya-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Alfonso De Urresti Longton",
        partido: "PS",
        rol: "Miembro Titular",
        email: "adeurresti@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DAA4-6F29-E063-5968A8C00BC5/alfonso-de-urresti-longton-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Sergio Gahona Salazar",
        partido: "UDI",
        rol: "Presidente de Comisión",
        email: "sgahona@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBB6-6F29-E063-5968A8C00BC5/sergio-gahona-salazar-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Andrés Longton Herrera",
        partido: "RN",
        rol: "Miembro Titular",
        email: "alongton@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBF7-6F29-E063-5968A8C00BC5/andres-longton-herrera-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "trabajo-y-prevision",
    senadoId: "194",
    nombre: "Comisión de Trabajo y Previsión Social",
    descripcion: "Reforma al sistema previsional, pensiones, Código del Trabajo, seguridad social, empleo y negociación colectiva.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "HardHat",
    color: "emerald",
    featured: true,
    telefono: "(56-32) 250 4205",
    email: "trabajo@senado.cl",
    temas: ["Pensiones","Reforma Previsional","Seguridad Social","Código del Trabajo","Jornada Laboral","Empleo"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Pilar Silva"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Mireya Canavati"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Paulina Collado"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Angélica Antiguay"
      }
    ],
    integrantes: [
      {
        nombre: "Andrea Balladares Letelier",
        partido: "RN",
        rol: "Miembro Titular",
        email: "aballadares@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13AB-0722-E063-5A68A8C08157/andrea-balladares-letelier-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Luciano Cruz-Coke Carvallo",
        partido: "Evópoli",
        rol: "Presidente de Comisión",
        email: "lcruzcoke@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBE1-6F29-E063-5968A8C00BC5/luciano-cruz-coke-carvallo-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Daniel Núñez Arancibia",
        partido: "PC",
        rol: "Miembro Titular",
        email: "dnunez@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBBE-6F29-E063-5968A8C00BC5/daniel-nunez-arancibia-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Gastón Saavedra Chandía",
        partido: "PS",
        rol: "Miembro Titular",
        email: "gsaavedra@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC10-6F29-E063-5968A8C00BC5/gaston-saavedra-chandia-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Arturo Squella Ovalle",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "asquella@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-D9F5-6F29-E063-5968A8C00BC5/arturo-squella-ovalle-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "salud",
    senadoId: "195",
    nombre: "Comisión de Salud",
    descripcion: "Sistema de salud público (Fonasa) y privado (Isapres), red hospitalaria, medicamentos, listas de espera y bioética.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Heart",
    color: "rose",
    featured: true,
    telefono: "(56-32) 250 4526",
    email: "saludsen@senado.cl",
    temas: ["Fonasa","Isapres","Hospitales","Medicamentos","Listas de Espera","Salud Mental"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Marcela Correa"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Evelyn Coronado"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Paula Pérez"
      }
    ],
    integrantes: [
      {
        nombre: "Karol Cariola Oliva",
        partido: "PC",
        rol: "Miembro Titular",
        email: "kcariola@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBAA-6F29-E063-5968A8C00BC5/karol-cariola-oliva-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Juan Luis Castro González",
        partido: "PS",
        rol: "Presidente de Comisión",
        email: "jcastro@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DB93-6F29-E063-5968A8C00BC5/juan-luis-castro-gonzalez-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Sergio Gahona Salazar",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "sgahona@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBB6-6F29-E063-5968A8C00BC5/sergio-gahona-salazar-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Enrique Lee Flores",
        partido: "IND",
        rol: "Miembro Titular",
        email: "elee@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13B5-0722-E063-5A68A8C08157/enrique-lee-flores-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Ximena Ordenes Neira",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "xordenes@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC8E-6F29-E063-5968A8C00BC5/ximena-ordenes-neira-sen_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "mineria-y-energia",
    senadoId: "196",
    nombre: "Comisión de Minería y Energía",
    descripcion: "Royalty minero, estrategia nacional del litio, transición energética, energías renovables, Codelco y Enami.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Zap",
    color: "amber",
    featured: true,
    telefono: "(56-32) 250 4348",
    email: "mineria@senado.cl",
    temas: ["Litio","Cobre","Codelco","Transición Energética","Energías Renovables","Royalty"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Julio Cámara"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Magdalena Ascorra"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Paula  Sagredo"
      }
    ],
    integrantes: [
      {
        nombre: "Miguel Ángel Calisto Águila",
        partido: "DEM",
        rol: "Miembro Titular",
        email: "mcalisto@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBD9-6F29-E063-5968A8C00BC5/miguel-angel-calisto-aguila-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Juan Luis Castro González",
        partido: "PS",
        rol: "Miembro Titular",
        email: "jcastro@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DB93-6F29-E063-5968A8C00BC5/juan-luis-castro-gonzalez-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Daniel Núñez Arancibia",
        partido: "PC",
        rol: "Miembro Titular",
        email: "dnunez@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBBE-6F29-E063-5968A8C00BC5/daniel-nunez-arancibia-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Yasna Provoste Campillay",
        partido: "DC",
        rol: "Presidenta de Comisión",
        email: "yprovoste@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBC3-6F29-E063-5968A8C00BC5/yasna-provoste-campillay-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Renzo Trisotti Martínez",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "rtrisotti@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBC8-6F29-E063-5968A8C00BC5/renzo-trisotti-martinez-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "vivienda",
    senadoId: "197",
    nombre: "Comisión de Vivienda y Urbanismo",
    descripcion: "Plan de emergencia habitacional, subsidios habitacionales, ordenamiento territorial, campamentos y desarrollo urbano.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Home",
    color: "blue",
    telefono: "(56) 32 2504156",
    email: "vivienda@senado.cl",
    temas: ["Plan Habitacional","Subsidios","Urbanismo","Campamentos","Regeneración Urbana"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Jorge Jenschke"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Luis Díaz"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Pamela Monsalves"
      }
    ],
    integrantes: [
      {
        nombre: "Miguel Ángel Becker Alvear",
        partido: "RN",
        rol: "Miembro Titular",
        email: "mbecker@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC30-6F29-E063-5968A8C00BC5/miguel-angel-becker-alvear-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Loreto Carvajal Ambiado",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "lcarvajal@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBAB-6F29-E063-5968A8C00BC5/loreto-carvajal-ambiado-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Fidel Espinoza Sandoval",
        partido: "PS",
        rol: "Presidente de Comisión",
        email: "fespinoza@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DADC-6F29-E063-5968A8C00BC5/fidel-espinoza-sandoval-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Gustavo Sanhueza Dueñas",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "gsanhueza@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC11-6F29-E063-5968A8C00BC5/gustavo-sanhueza-duenas-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Alejandra Sepúlveda Orbenes",
        partido: "IND",
        rol: "Miembro Titular",
        email: "asepulveda@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DB22-6F29-E063-5968A8C00BC5/alejandra-sepulveda-orbenes-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "transportes",
    senadoId: "198",
    nombre: "Comisión de Transportes y Telecomunicaciones",
    descripcion: "Regulación de transporte público y de carga, subsidios al transporte, 5G, ciberseguridad y conectividad digital.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Compass",
    color: "cyan",
    telefono: "(56-32) 2504372",
    email: "transen@senado.cl",
    temas: ["Transporte Público","Subsidio Transporte","Telecomunicaciones","5G","Conectividad Digital"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Araceli Garrido"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Francisca Phillips"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Patricia Jara"
      }
    ],
    integrantes: [
      {
        nombre: "Danisa Astudillo Peiretti",
        partido: "PS",
        rol: "Miembro Titular",
        email: "dastudillo@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13AA-0722-E063-5A68A8C08157/danisa-astudillo-pieretti-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Loreto Carvajal Ambiado",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "lcarvajal@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBAB-6F29-E063-5968A8C00BC5/loreto-carvajal-ambiado-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Camila Flores Oporto",
        partido: "RN",
        rol: "Presidente de Comisión",
        email: "cflores@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBE7-6F29-E063-5968A8C00BC5/camila-flores-oporto-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Alejandro Kusanovic Glusevic",
        partido: "IND",
        rol: "Miembro Titular",
        email: "akusanovic@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC9D-6F29-E063-5968A8C00BC5/alejandro-kusanovic-glusevic-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Enrique Van Rysselberghe Herrera",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "evanrysselberghe@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-D9F9-6F29-E063-5968A8C00BC5/enrique-van-rysselberghe-herrera-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "derechos-humanos",
    senadoId: "199",
    nombre: "Comisión de Derechos Humanos, Nacionalidad y Ciudadanía",
    descripcion: "Protección y promoción de los derechos fundamentales, memoria histórica, nacionalidad, refugio e inclusión.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Users",
    color: "purple",
    telefono: "(56-32) 250 4075",
    email: "ddhhsen@senado.cl",
    temas: ["Derechos Humanos","Memoria","Nacionalidad","Inclusión","Reparación"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Ximena Belmar"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Carolina Loyola"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Elizabeth Donoso"
      }
    ],
    integrantes: [
      {
        nombre: "Fabiola Campillai Rojas",
        partido: "IND",
        rol: "Presidenta de Comisión",
        email: "fcampillai@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC94-6F29-E063-5968A8C00BC5/fabiola-campillai-rojas-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Loreto Carvajal Ambiado",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "lcarvajal@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBAB-6F29-E063-5968A8C00BC5/loreto-carvajal-ambiado-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Fidel Espinoza Sandoval",
        partido: "PS",
        rol: "Miembro Titular",
        email: "fespinoza@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DADC-6F29-E063-5968A8C00BC5/fidel-espinoza-sandoval-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Enrique Van Rysselberghe Herrera",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "evanrysselberghe@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-D9F9-6F29-E063-5968A8C00BC5/enrique-van-rysselberghe-herrera-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Matías Walker Prieto",
        partido: "Demócratas",
        rol: "Miembro Titular",
        email: "mwalker@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-D9FC-6F29-E063-5968A8C00BC5/matias-walker-prieto-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "pesca",
    senadoId: "200",
    nombre: "Comisión de Intereses Marítimos, Pesca y Acuicultura",
    descripcion: "Nueva Ley de Pesca, cuotas de captura, protección de pesca artesanal e industrial, acuicultura sustentable y borde costero.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Fish",
    color: "cyan",
    featured: true,
    telefono: "(56-32) 250 4250",
    email: "pescasen@senado.cl",
    temas: ["Ley de Pesca","Pesca Artesanal","Acuicultura","Borde Costero","Cuotas Pesqueras"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Juan Pablo Libuy"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Nicolás Montero"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "María Teresa Ibarra"
      }
    ],
    integrantes: [
      {
        nombre: "Miguel Ángel Calisto Águila",
        partido: "DEM",
        rol: "Miembro Titular",
        email: "mcalisto@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBD9-6F29-E063-5968A8C00BC5/miguel-angel-calisto-aguila-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Fidel Espinoza Sandoval",
        partido: "PS",
        rol: "Miembro Titular",
        email: "fespinoza@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DADC-6F29-E063-5968A8C00BC5/fidel-espinoza-sandoval-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Iván Flores García",
        partido: "DC",
        rol: "Miembro Titular",
        email: "iflores@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBB3-6F29-E063-5968A8C00BC5/ivan-flores-garcia-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Alejandro Kusanovic Glusevic",
        partido: "IND",
        rol: "Miembro Titular",
        email: "akusanovic@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC9D-6F29-E063-5968A8C00BC5/alejandro-kusanovic-glusevic-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Carlos Ignacio Kuschel Silva",
        partido: "RN",
        rol: "Presidente de Comisión",
        email: "ckuschel@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DA66-6F29-E063-5968A8C00BC5/carlos-ignacio-kuschel-silva-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "regimen-interior",
    senadoId: "201",
    nombre: "Comisión de Régimen Interior",
    descripcion: "Administración institucional del Senado, presupuesto interno de la Corporación, personal y reglamentación interna.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Building2",
    color: "slate",
    telefono: "(56-32) 250 4000",
    email: "regimen-interior@senado.cl",
    temas: ["Administración del Senado","Presupuesto Corporación","Reglamento","Gestión Interna"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Luis Rojas"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Leonel Figueroa"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Marcia León"
      }
    ],
    integrantes: [
      {
        nombre: "Juan Luis Castro González",
        partido: "PS",
        rol: "Miembro Titular",
        email: "jcastro@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DB93-6F29-E063-5968A8C00BC5/juan-luis-castro-gonzalez-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Sergio Gahona Salazar",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "sgahona@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBB6-6F29-E063-5968A8C00BC5/sergio-gahona-salazar-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Iván Moreira Barros",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "imoreira@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DA07-6F29-E063-5968A8C00BC5/ivan-moreira-barros-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Paulina Núñez Urrutia",
        partido: "RN",
        rol: "Presidenta de Comisión",
        email: "pnunez@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBBF-6F29-E063-5968A8C00BC5/paulina-nunez-urrutia-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Manuel José Ossandón Irarrázabal",
        partido: "RN",
        rol: "Miembro Titular",
        email: "mjossandon@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBA4-6F29-E063-5968A8C00BC5/manuel-jose-ossandon-irarrazabal-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Yasna Provoste Campillay",
        partido: "DC",
        rol: "Miembro Titular",
        email: "yprovoste@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBC3-6F29-E063-5968A8C00BC5/yasna-provoste-campillay-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Ignacio Urrutia Bonilla",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "iurrutia@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DB61-6F29-E063-5968A8C00BC5/ignacio-urrutia-bonilla-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "revisora-cuentas",
    senadoId: "202",
    nombre: "Comisión Revisora de Cuentas",
    descripcion: "Auditoría, control financiero y revisión de cuentas de los gastos y presupuestos de la Corporación del Senado.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "BookOpen",
    color: "slate",
    telefono: "(56-32) 250 4348",
    email: "ctasen@senado.cl",
    temas: ["Auditoría Interna","Control de Gastos","Cuentas del Senado","Transparencia"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Pedro Fadic"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Claudia Karmy"
      }
    ],
    integrantes: [
    ]
  },
  {
    id: "etica",
    senadoId: "718",
    nombre: "Comisión de Ética y Transparencia del Senado",
    descripcion: "Supervisión de la conducta parlamentaria, probidad pública, declaraciones de intereses y sanciones disciplinarias.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Award",
    color: "indigo",
    telefono: "(56-32) 250 4057",
    email: "eticaytransparencia@senado.cl",
    temas: ["Probidad","Ética Parlamentaria","Transparencia","Conflictos de Interés"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Julio Cámara"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Viviana Castro"
      }
    ],
    integrantes: [
      {
        nombre: "Andrea Balladares Letelier",
        partido: "RN",
        rol: "Miembro Titular",
        email: "aballadares@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13AB-0722-E063-5A68A8C08157/andrea-balladares-letelier-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Juan Luis Castro González",
        partido: "PS",
        rol: "Miembro Titular",
        email: "jcastro@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DB93-6F29-E063-5968A8C00BC5/juan-luis-castro-gonzalez-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Francisco Huenchumilla Jaramillo",
        partido: "DC",
        rol: "Miembro Titular",
        email: "fhuenchumilla@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DAFD-6F29-E063-5968A8C00BC5/francisco-huenchumilla-jaramillo-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Gustavo Sanhueza Dueñas",
        partido: "UDI",
        rol: "Presidente de Comisión",
        email: "gsanhueza@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC11-6F29-E063-5968A8C00BC5/gustavo-sanhueza-duenas-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Ignacio Urrutia Bonilla",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "iurrutia@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DB61-6F29-E063-5968A8C00BC5/ignacio-urrutia-bonilla-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "desafios-futuro",
    senadoId: "941",
    nombre: "Comisión de Desafíos del Futuro, Ciencia, Tecnología e Innovación",
    descripcion: "Inteligencia Artificial, regulación tecnológica, exploración espacial, ciencia aplicada, innovación y Congreso Futuro.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Cpu",
    color: "purple",
    featured: true,
    telefono: "(56-32) 250 4336",
    email: "comisionfuturo@senado.cl",
    temas: ["Inteligencia Artificial","Congreso Futuro","Ciencia e Innovación","Tecnología","Espacio"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Pedro Fadic"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Robert Angelbeck"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Claudia Karmy"
      }
    ],
    integrantes: [
      {
        nombre: "Ricardo Celis Araya",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "rcelis@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBDD-6F29-E063-5968A8C00BC5/ricardo-celis-araya-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Daniella Cicardini Milla",
        partido: "PS",
        rol: "Miembro Titular",
        email: "dcicardini@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBAC-6F29-E063-5968A8C00BC5/daniella-cicardini-milla-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Luciano Cruz-Coke Carvallo",
        partido: "Evópoli",
        rol: "Miembro Titular",
        email: "lcruzcoke@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBE1-6F29-E063-5968A8C00BC5/luciano-cruz-coke-carvallo-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Rojo Edwards",
        partido: "PREP",
        rol: "Presidente de Comisión",
        email: "redwards@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC97-6F29-E063-5968A8C00BC5/rojo-edwards-silva-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Manuel José Ossandón Irarrázabal",
        partido: "RN",
        rol: "Miembro Titular",
        email: "mjossandon@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBA4-6F29-E063-5968A8C00BC5/manuel-jose-ossandon-irarrazabal-sen_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "seguridad-publica",
    senadoId: "615",
    nombre: "Comisión de Seguridad Pública",
    descripcion: "Combate al crimen organizado, modernización de Carabineros y PDI, Ley Antiterrorista, Reglas de Uso de la Fuerza y cárceles.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Shield",
    color: "slate",
    featured: true,
    telefono: "(56-32) 250 4227",
    email: "seguridadpublica@senado.cl",
    temas: ["Seguridad Pública","Crimen Organizado","Carabineros","PDI","Ley Antiterrorista","RUF"],
    integrantes: [
      {
        nombre: "Pedro Araya Guerrero",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "paraya@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DAD8-6F29-E063-5968A8C00BC5/pedro-araya-guerrero-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Karim Bianchi Retamales",
        partido: "IND",
        rol: "Presidente de Comisión",
        email: "kbianchi@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBD7-6F29-E063-5968A8C00BC5/karim-bianchi-retamales-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Juan Luis Castro González",
        partido: "PS",
        rol: "Miembro Titular",
        email: "jcastro@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DB93-6F29-E063-5968A8C00BC5/juan-luis-castro-gonzalez-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Andrés Longton Herrera",
        partido: "RN",
        rol: "Miembro Titular",
        email: "alongton@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBF7-6F29-E063-5968A8C00BC5/andres-longton-herrera-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Cristian Vial Maceratta",
        partido: "IND",
        rol: "Miembro Titular",
        email: "cvial@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13BC-0722-E063-5A68A8C08157/cristian-vial-maceratta-sen_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "recursos-hidricos",
    senadoId: "1009",
    nombre: "Comisión de Recursos Hídricos, Desertificación y Sequía",
    descripcion: "Código de Aguas, gestión de cuencas hidrográficas, desalinización, combate a la sequía y seguridad hídrica.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Droplets",
    color: "cyan",
    featured: true,
    telefono: "(56-32) 250 4156",
    email: "recursoshidricos@senado.cl",
    temas: ["Código de Aguas","Sequía","Desalinización","Cuencas","Seguridad Hídrica"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Jorge Jenschke"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Luis Díaz"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Pamela Monsalves"
      }
    ],
    integrantes: [
      {
        nombre: "Karol Cariola Oliva",
        partido: "PC",
        rol: "Presidenta de Comisión",
        email: "kcariola@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBAA-6F29-E063-5968A8C00BC5/karol-cariola-oliva-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Ricardo Celis Araya",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "rcelis@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBDD-6F29-E063-5968A8C00BC5/ricardo-celis-araya-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Daniella Cicardini Milla",
        partido: "PS",
        rol: "Miembro Titular",
        email: "dcicardini@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBAC-6F29-E063-5968A8C00BC5/daniella-cicardini-milla-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Carlos Ignacio Kuschel Silva",
        partido: "RN",
        rol: "Miembro Titular",
        email: "ckuschel@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DA66-6F29-E063-5968A8C00BC5/carlos-ignacio-kuschel-silva-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Ignacio Urrutia Bonilla",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "iurrutia@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DB61-6F29-E063-5968A8C00BC5/ignacio-urrutia-bonilla-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "mujer-genero",
    senadoId: "1126",
    nombre: "Comisión de la Mujer y Equidad de Género",
    descripcion: "Derechos de las mujeres, prevención y sanción de la violencia de género, igualdad salarial y corresponsabilidad.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Sparkles",
    color: "rose",
    featured: true,
    telefono: "(56-32) 250 4205",
    email: "comisiondelamujer@senado.cl",
    temas: ["Equidad de Género","Violencia contra la Mujer","Igualdad Salarial","Cuidados"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Pilar Silva"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Paulina Collado"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Angélica Antiguay"
      }
    ],
    integrantes: [
      {
        nombre: "Loreto Carvajal Ambiado",
        partido: "PPD",
        rol: "Presidenta de Comisión",
        email: "lcarvajal@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBAB-6F29-E063-5968A8C00BC5/loreto-carvajal-ambiado-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Daniella Cicardini Milla",
        partido: "PS",
        rol: "Miembro Titular",
        email: "dcicardini@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBAC-6F29-E063-5968A8C00BC5/daniella-cicardini-milla-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Vanessa Kaiser Barents-Von Hohenhagen",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "vkaiser@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13B4-0722-E063-5A68A8C08157/vanessa-kaiser-barents-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Paulina Núñez Urrutia",
        partido: "RN",
        rol: "Miembro Titular",
        email: "pnunez@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBBF-6F29-E063-5968A8C00BC5/paulina-nunez-urrutia-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Beatriz Sánchez Muñoz",
        partido: "FA",
        rol: "Miembro Titular",
        email: "bsanchez@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13B8-0722-E063-5A68A8C08157/beatriz-sanchez-munoz-sen_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "adulto-mayor-discapacidad",
    senadoId: "1133",
    nombre: "Comisión del Adulto Mayor y Discapacidad",
    descripcion: "Políticas integrales para personas mayores, sistema nacional de cuidados, inclusión laboral y accesibilidad universal.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Smile",
    color: "amber",
    telefono: "(56-32) 250 4116",
    email: "adultomydiscapacidad@senado.cl",
    temas: ["Personas Mayores","Discapacidad","Cuidados","Inclusión","Accesibilidad"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Juan Pablo Durán"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Niscia Rubio"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Beatriz Galleguillos"
      }
    ],
    integrantes: [
      {
        nombre: "Miguel Ángel Becker Alvear",
        partido: "RN",
        rol: "Miembro Titular",
        email: "mbecker@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC30-6F29-E063-5968A8C00BC5/miguel-angel-becker-alvear-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Fabiola Campillai Rojas",
        partido: "IND",
        rol: "Miembro Titular",
        email: "fcampillai@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC94-6F29-E063-5968A8C00BC5/fabiola-campillai-rojas-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Juan Luis Castro González",
        partido: "PS",
        rol: "Miembro Titular",
        email: "jcastro@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DB93-6F29-E063-5968A8C00BC5/juan-luis-castro-gonzalez-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Vanessa Kaiser Barents-Von Hohenhagen",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "vkaiser@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13B4-0722-E063-5A68A8C08157/vanessa-kaiser-barents-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Sebastián Keitel Bianchi",
        partido: "Evópoli",
        rol: "Presidente de Comisión",
        email: "skeitel@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBF3-6F29-E063-5968A8C00BC5/sebastian-keitel-bianchi-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "cultura-deportes",
    senadoId: "1324",
    nombre: "Comisión de Cultura, Patrimonio, Artes, Deportes y Recreación",
    descripcion: "Protección del patrimonio cultural, financiamiento de artes escénicas y museos, alto rendimiento y deporte formativo.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Music",
    color: "purple",
    telefono: "(56-32) 250 4040",
    email: "culturaydeportes@senado.cl",
    temas: ["Patrimonio","Artes y Cultura","Deporte","Alto Rendimiento","Monumentos"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Francisco Vives"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Jacqueline Calderón"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Diana Robles"
      }
    ],
    integrantes: [
      {
        nombre: "Alfonso De Urresti Longton",
        partido: "PS",
        rol: "Presidente de Comisión",
        email: "adeurresti@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DAA4-6F29-E063-5968A8C00BC5/alfonso-de-urresti-longton-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Sebastián Keitel Bianchi",
        partido: "Evópoli",
        rol: "Miembro Titular",
        email: "skeitel@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBF3-6F29-E063-5968A8C00BC5/sebastian-keitel-bianchi-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Enrique Lee Flores",
        partido: "IND",
        rol: "Miembro Titular",
        email: "elee@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13B5-0722-E063-5A68A8C08157/enrique-lee-flores-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Beatriz Sánchez Muñoz",
        partido: "FA",
        rol: "Miembro Titular",
        email: "bsanchez@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13B8-0722-E063-5A68A8C08157/beatriz-sanchez-munoz-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Alejandra Sepúlveda Orbenes",
        partido: "IND",
        rol: "Miembro Titular",
        email: "asepulveda@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DB22-6F29-E063-5968A8C00BC5/alejandra-sepulveda-orbenes-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "familia-infancia",
    senadoId: "1323",
    nombre: "Comisión de Familia, Infancia y Adolescencia",
    descripcion: "Garantías y protección integral de la niñez y adolescencia, adopción, servicio Mejor Niñez y derechos de las familias.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "Users",
    color: "rose",
    telefono: "(56-32) 250 4372",
    email: "comisioninfancia@senado.cl",
    temas: ["Protección de la Niñez","Mejor Niñez","Adopción","Familias","Derechos de Infancia"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Araceli Garrido"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Francisca Phillips"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Patricia Jara"
      }
    ],
    integrantes: [
      {
        nombre: "Andrea Balladares Letelier",
        partido: "RN",
        rol: "Miembro Titular",
        email: "aballadares@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13AB-0722-E063-5A68A8C08157/andrea-balladares-letelier-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Fabiola Campillai Rojas",
        partido: "IND",
        rol: "Miembro Titular",
        email: "fcampillai@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC94-6F29-E063-5968A8C00BC5/fabiola-campillai-rojas-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Loreto Carvajal Ambiado",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "lcarvajal@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBAB-6F29-E063-5968A8C00BC5/loreto-carvajal-ambiado-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Vanessa Kaiser Barents-Von Hohenhagen",
        partido: "PREP",
        rol: "Presidenta de Comisión",
        email: "vkaiser@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13B4-0722-E063-5A68A8C08157/vanessa-kaiser-barents-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Enrique Van Rysselberghe Herrera",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "evanrysselberghe@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-D9F9-6F29-E063-5968A8C00BC5/enrique-van-rysselberghe-herrera-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "especial-mixta-presupuestos",
    senadoId: "367",
    nombre: "Comisión Especial Mixta de Presupuestos",
    descripcion: "Instancia parlamentaria bicameral de 26 legisladores encargada de la tramitación integral de la Ley de Presupuestos del Sector Público.",
    estado: "Comisión Permanente",
    chamber: "SR",
    prefix: "senado-",
    icon: "DollarSign",
    color: "emerald",
    featured: true,
    telefono: "(56-32) 250 4402",
    email: "compres@senado.cl",
    temas: ["Ley de Presupuestos","Partidas Presupuestarias","Erario Nacional","DIPRES","Gasto Público"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "María Soledad Aravena"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Alejandra Pacheco"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Sebastián Montenegro"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Cecilia Vielma"
      }
    ],
    integrantes: [
      {
        nombre: "Andrea Balladares Letelier",
        partido: "RN",
        rol: "Miembro Titular",
        email: "aballadares@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13AB-0722-E063-5A68A8C08157/andrea-balladares-letelier-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Boris Barrera Moreno",
        partido: "PC",
        rol: "Miembro Titular",
        email: "bbarrera@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBD5-6F29-E063-5968A8C00BC5/boris-barrera-moreno-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Carlos Bianchi Chelech",
        partido: "IND",
        rol: "Miembro Titular",
        email: "cbianchi@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DA96-6F29-E063-5968A8C00BC5/carlos-bianchi-chelech-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Jorge Brito Hasbún",
        partido: "FA",
        rol: "Miembro Titular",
        email: "jbrito@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBD8-6F29-E063-5968A8C00BC5/jorge-brito-hasbun-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Rodolfo Carter Fernández",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "rcarter@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13AF-0722-E063-5A68A8C08157/rodolfo-carter-fernandez-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Priscilla Castillo Gerli",
        partido: "DC",
        rol: "Miembro Titular",
        email: "pcastillo@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4DC90314-4044-303C-E063-5A68A8C06A3A/priscilla-castillo-gerli_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Daniella Cicardini Milla",
        partido: "PS",
        rol: "Miembro Titular",
        email: "dcicardini@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBAC-6F29-E063-5968A8C00BC5/daniella-cicardini-milla-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Jaime Coloma Álamos",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "jcoloma@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4DC90314-4047-303C-E063-5A68A8C06A3A/jaime-coloma-alamos_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Luciano Cruz-Coke Carvallo",
        partido: "Evópoli",
        rol: "Miembro Titular",
        email: "lcruzcoke@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBE1-6F29-E063-5968A8C00BC5/luciano-cruz-coke-carvallo-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Alfonso De Urresti Longton",
        partido: "PS",
        rol: "Miembro Titular",
        email: "adeurresti@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DAA4-6F29-E063-5968A8C00BC5/alfonso-de-urresti-longton-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Eduardo Durán Salinas",
        partido: "RN",
        rol: "Miembro Titular",
        email: "eduran@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBE5-6F29-E063-5968A8C00BC5/eduardo-duran-salinas-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "María José Gatica Bertin",
        partido: "RN",
        rol: "Miembro Titular",
        email: "mgatica@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC9B-6F29-E063-5968A8C00BC5/maria-jose-gatica-bertin-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Pier Karlezi Hazleby",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "pkarlezi@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4DC90314-4059-303C-E063-5A68A8C06A3A/pier-karlezi-hazleby_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Javier Macaya Danús",
        partido: "UDI",
        rol: "Presidente de Comisión",
        email: "jmacaya@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-D9E9-6F29-E063-5968A8C00BC5/javier-macaya-danus-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "José Carlos Meza Pereira",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "jmeza@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC58-6F29-E063-5968A8C00BC5/jose-carlos-meza-pereira-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Daniel Núñez Arancibia",
        partido: "PC",
        rol: "Miembro Titular",
        email: "dnunez@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBBE-6F29-E063-5968A8C00BC5/daniel-nunez-arancibia-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Ximena Ordenes Neira",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "xordenes@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC8E-6F29-E063-5968A8C00BC5/ximena-ordenes-neira-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Yasna Provoste Campillay",
        partido: "DC",
        rol: "Miembro Titular",
        email: "yprovoste@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBC3-6F29-E063-5968A8C00BC5/yasna-provoste-campillay-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Agustín Romero Leiva",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "aromero@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC6B-6F29-E063-5968A8C00BC5/agustin-romero-leiva-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Gustavo Sanhueza Dueñas",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "gsanhueza@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC11-6F29-E063-5968A8C00BC5/gustavo-sanhueza-duenas-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Diego Schalper Sepúlveda",
        partido: "RN",
        rol: "Miembro Titular",
        email: "dschalper@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC14-6F29-E063-5968A8C00BC5/diego-schalper-sepulveda-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Renzo Trisotti Martínez",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "rtrisotti@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBC8-6F29-E063-5968A8C00BC5/renzo-trisotti-martinez-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Fernando Ugarte Tejeda",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "fugarte@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4DC90314-407D-303C-E063-5A68A8C06A3A/fernando-ugarte-tejeda_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Juan Valenzuela Henríquez",
        partido: "PDG",
        rol: "Miembro Titular",
        email: "jvalenzuela@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4DC90314-4083-303C-E063-5A68A8C06A3A/juan-valenzuela-henriquez_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Paulina Vodanovic Rojas",
        partido: "PS",
        rol: "Miembro Titular",
        email: "pvodanovic@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC24-6F29-E063-5968A8C00BC5/paulina-vodanovic-rojas-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Flor Weisse Novoa",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "fweisse@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC7D-6F29-E063-5968A8C00BC5/flor-weisse-novoa-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "bicameral-art-153",
    senadoId: "1340",
    nombre: "Comisión Bicameral Art. 153 de la Constitución Política",
    descripcion: "Comisión Bicameral para la armonización y evaluación de reformas en virtud del art. 153 de la Carta Fundamental.",
    estado: "Comisión Especial",
    chamber: "SR",
    prefix: "senado-",
    icon: "Scale",
    color: "slate",
    telefono: "(56-32) 250 4225",
    email: "constitucion@senado.cl",
    temas: ["Constitución","Bicameral","Normativa Constitucional"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Rodrigo Pineda"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Cristián Contador"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Susana Guajardo"
      }
    ],
    integrantes: [
      {
        nombre: "Eric Aedo Jeldres",
        partido: "DC",
        rol: "Miembro Titular",
        email: "eaedo@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC27-6F29-E063-5968A8C00BC5/eric-aedo-jeldres-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Miguel Ángel Calisto Águila",
        partido: "DEM",
        rol: "Miembro Titular",
        email: "mcalisto@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBD9-6F29-E063-5968A8C00BC5/miguel-angel-calisto-aguila-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Loreto Carvajal Ambiado",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "lcarvajal@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBAB-6F29-E063-5968A8C00BC5/loreto-carvajal-ambiado-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Juan Antonio Coloma Alamos",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "jcoloma@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBAD-6F29-E063-5968A8C00BC5/juan-antonio-coloma-alamos-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Luciano Cruz-Coke Carvallo",
        partido: "Evópoli",
        rol: "Miembro Titular",
        email: "lcruzcoke@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBE1-6F29-E063-5968A8C00BC5/luciano-cruz-coke-carvallo-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Luis Cuello Peña Y Lillo",
        partido: "PC",
        rol: "Miembro Titular",
        email: "lcuello@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC40-6F29-E063-5968A8C00BC5/luis-cuello-pena-y-lillo-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Tomás De Rementería Venegas",
        partido: "PS",
        rol: "Miembro Titular",
        email: "tderementeria@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC42-6F29-E063-5968A8C00BC5/tomas-de-rementeria-venegas-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Alfonso De Urresti Longton",
        partido: "PS",
        rol: "Miembro Titular",
        email: "adeurresti@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DAA4-6F29-E063-5968A8C00BC5/alfonso-de-urresti-longton-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Luz Eliana Ebensperger Orrego",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "lebensperger@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC82-6F29-E063-5968A8C00BC5/luz-eliana-ebensperger-orrego-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Rodrigo Galilea Vial",
        partido: "RN",
        rol: "Miembro Titular",
        email: "rgalilea@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC8A-6F29-E063-5968A8C00BC5/rodrigo-galilea-vial-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Francisco Huenchumilla Jaramillo",
        partido: "DC",
        rol: "Miembro Titular",
        email: "fhuenchumilla@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DAFD-6F29-E063-5968A8C00BC5/francisco-huenchumilla-jaramillo-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Paulina Núñez Urrutia",
        partido: "RN",
        rol: "Miembro Titular",
        email: "pnunez@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBBF-6F29-E063-5968A8C00BC5/paulina-nunez-urrutia-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Claudia Pascual Grau",
        partido: "PC",
        rol: "Miembro Titular",
        email: "cpascual@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DCA1-6F29-E063-5968A8C00BC5/claudia-pascual-grau-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Catalina Pérez Salinas",
        partido: "FA",
        rol: "Miembro Titular",
        email: "cperez@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC08-6F29-E063-5968A8C00BC5/catalina-perez-salinas-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Luis Sánchez Ossa",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "lsanchez@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DB03-6F29-E063-5968A8C00BC5/luis-monge-sanchez-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Diego Schalper Sepúlveda",
        partido: "RN",
        rol: "Miembro Titular",
        email: "dschalper@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC14-6F29-E063-5968A8C00BC5/diego-schalper-sepulveda-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Raúl Soto Mardones",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "rsoto@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC16-6F29-E063-5968A8C00BC5/raul-soto-mardones-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Matías Walker Prieto",
        partido: "Demócratas",
        rol: "Presidente de Comisión",
        email: "mwalker@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-D9FC-6F29-E063-5968A8C00BC5/matias-walker-prieto-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "grupo-transparencia",
    senadoId: "971",
    nombre: "Grupo Bicameral de Transparencia",
    descripcion: "Promoción de políticas de Parlamento Abierto, acceso a la información pública, integridad y datos abiertos del Congreso.",
    estado: "Comisión Especial",
    chamber: "SR",
    prefix: "senado-",
    icon: "Award",
    color: "indigo",
    telefono: "(56-32) 2505629",
    email: "rocio.noriega@congreso.cl",
    temas: ["Transparencia","Parlamento Abierto","Probidad","Acceso a la Información"],
    integrantes: [
      {
        nombre: "Alfonso De Urresti Longton",
        partido: "PS",
        rol: "Miembro Titular",
        email: "adeurresti@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DAA4-6F29-E063-5968A8C00BC5/alfonso-de-urresti-longton-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Javier Macaya Danús",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "jmacaya@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-D9E9-6F29-E063-5968A8C00BC5/javier-macaya-danus-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Vlado Mirosevic Verdugo",
        partido: "PL",
        rol: "Miembro Titular",
        email: "vmirosevic@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBBC-6F29-E063-5968A8C00BC5/vlado-mirosevic-verdugo-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Paulina Núñez Urrutia",
        partido: "RN",
        rol: "Miembro Titular",
        email: "pnunez@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBBF-6F29-E063-5968A8C00BC5/paulina-nunez-urrutia-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Leonardo Soto Ferrada",
        partido: "PS",
        rol: "Miembro Titular",
        email: "lsoto@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBC7-6F29-E063-5968A8C00BC5/leonardo-soto-ferrada-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "bicameral-seguridad",
    senadoId: "1314",
    nombre: "Comisión Bicameral de Seguridad Pública",
    descripcion: "Coordinación legislativa conjunta entre Senado y Cámara para tramitar la agenda prioritaria de seguridad ciudadana y combate al crimen.",
    estado: "Comisión Especial",
    chamber: "SR",
    prefix: "senado-",
    icon: "Shield",
    color: "slate",
    featured: true,
    telefono: "(56-32) 250 4040",
    email: "seguridadpublica@senado.cl",
    temas: ["Agenda de Seguridad","Crimen Organizado","Policías","Leyes de Seguridad"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Francisco Vives"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Niscia Rubio"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Diana Robles"
      }
    ],
    integrantes: [
      {
        nombre: "Jorge Alessandri Vergara",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "jalessandri@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBD2-6F29-E063-5968A8C00BC5/jorge-alessandri-vergara-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Cristián Araya Lerdo de Tejada",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "caraya@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC2A-6F29-E063-5968A8C00BC5/cristian-araya-lerdo-de-tejada-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Lorena Fries Monleón",
        partido: "FA",
        rol: "Miembro Titular",
        email: "lfries@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC45-6F29-E063-5968A8C00BC5/lorena-fries-monleon-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "José Miguel Insulza Salinas",
        partido: "PS",
        rol: "Presidente de Comisión",
        email: "jminsulza@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC81-6F29-E063-5968A8C00BC5/jose-miguel-insulza-salinas-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Andrés Jouannet Valderrama",
        partido: "Amarillos",
        rol: "Miembro Titular",
        email: "ajouannet@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC4C-6F29-E063-5968A8C00BC5/andres-jouannet-valderrama-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Raúl Leiva Carvajal",
        partido: "PS",
        rol: "Miembro Titular",
        email: "rleiva@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBF5-6F29-E063-5968A8C00BC5/raul-leiva-carvajal-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Andrés Longton Herrera",
        partido: "RN",
        rol: "Miembro Titular",
        email: "alongton@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBF7-6F29-E063-5968A8C00BC5/andres-longton-herrera-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Maite Orsini Pascal",
        partido: "FA",
        rol: "Miembro Titular",
        email: "morsini@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC03-6F29-E063-5968A8C00BC5/maite-orsini-pascal-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Alejandra Placencia Cabello",
        partido: "PC",
        rol: "Miembro Titular",
        email: "aplacencia@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC66-6F29-E063-5968A8C00BC5/alejandra-placencia-cabello-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Rafael Prohens Espinosa",
        partido: "RN",
        rol: "Miembro Titular",
        email: "rprohens@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC84-6F29-E063-5968A8C00BC5/rafael-prohens-espinosa-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Yasna Provoste Campillay",
        partido: "DC",
        rol: "Miembro Titular",
        email: "yprovoste@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBC3-6F29-E063-5968A8C00BC5/yasna-provoste-campillay-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Jaime Quintana Leal",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "jquintana@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DB5B-6F29-E063-5968A8C00BC5/jaime-quintana-leal-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Enrique Van Rysselberghe Herrera",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "evanrysselberghe@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-D9F9-6F29-E063-5968A8C00BC5/enrique-van-rysselberghe-herrera-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "zonas-extremas",
    senadoId: "899",
    nombre: "Comisión Especial de Zonas Extremas y Territorios Especiales",
    descripcion: "Políticas de desarrollo, conectividad, incentivos tributarios y subsidios para Arica, Tarapacá, Aysén, Magallanes, Rapa Nui y Juan Fernández.",
    estado: "Comisión Especial",
    chamber: "SR",
    prefix: "senado-",
    icon: "Compass",
    color: "blue",
    featured: true,
    telefono: "(56-32) 250 4526",
    email: "zonasextremas@senado.cl",
    temas: ["Zonas Extremas","Magallanes","Aysén","Arica","Territorios Especiales","Incentivos"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Marcela Correa"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Evelyn Coronado"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Paula Pérez"
      }
    ],
    integrantes: [
      {
        nombre: "Danisa Astudillo Peiretti",
        partido: "PS",
        rol: "Miembro Titular",
        email: "dastudillo@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13AA-0722-E063-5A68A8C08157/danisa-astudillo-pieretti-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Karim Bianchi Retamales",
        partido: "IND",
        rol: "Miembro Titular",
        email: "kbianchi@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBD7-6F29-E063-5968A8C00BC5/karim-bianchi-retamales-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Miguel Ángel Calisto Águila",
        partido: "DEM",
        rol: "Miembro Titular",
        email: "mcalisto@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBD9-6F29-E063-5968A8C00BC5/miguel-angel-calisto-aguila-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Karol Cariola Oliva",
        partido: "PC",
        rol: "Miembro Titular",
        email: "kcariola@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBAA-6F29-E063-5968A8C00BC5/karol-cariola-oliva-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Fidel Espinoza Sandoval",
        partido: "PS",
        rol: "Miembro Titular",
        email: "fespinoza@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DADC-6F29-E063-5968A8C00BC5/fidel-espinoza-sandoval-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Camila Flores Oporto",
        partido: "RN",
        rol: "Miembro Titular",
        email: "cflores@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBE7-6F29-E063-5968A8C00BC5/camila-flores-oporto-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Diego Ibáñez Cotroneo",
        partido: "FA",
        rol: "Miembro Titular",
        email: "dibanez@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBEE-6F29-E063-5968A8C00BC5/diego-ibanez-cotroneo-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Alejandro Kusanovic Glusevic",
        partido: "IND",
        rol: "Miembro Titular",
        email: "akusanovic@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC9D-6F29-E063-5968A8C00BC5/alejandro-kusanovic-glusevic-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Carlos Ignacio Kuschel Silva",
        partido: "RN",
        rol: "Miembro Titular",
        email: "ckuschel@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DA66-6F29-E063-5968A8C00BC5/carlos-ignacio-kuschel-silva-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Enrique Lee Flores",
        partido: "IND",
        rol: "Presidente de Comisión",
        email: "elee@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13B5-0722-E063-5A68A8C08157/enrique-lee-flores-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Andrés Longton Herrera",
        partido: "RN",
        rol: "Miembro Titular",
        email: "alongton@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBF7-6F29-E063-5968A8C00BC5/andres-longton-herrera-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Vlado Mirosevic Verdugo",
        partido: "PL",
        rol: "Miembro Titular",
        email: "vmirosevic@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBBC-6F29-E063-5968A8C00BC5/vlado-mirosevic-verdugo-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Iván Moreira Barros",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "imoreira@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DA07-6F29-E063-5968A8C00BC5/ivan-moreira-barros-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Ximena Ordenes Neira",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "xordenes@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC8E-6F29-E063-5968A8C00BC5/ximena-ordenes-neira-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Arturo Squella Ovalle",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "asquella@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-D9F5-6F29-E063-5968A8C00BC5/arturo-squella-ovalle-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Renzo Trisotti Martínez",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "rtrisotti@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBC8-6F29-E063-5968A8C00BC5/renzo-trisotti-martinez-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "bicameral-art-66",
    senadoId: "1114",
    nombre: "Comisión Bicameral del artículo 66 de la LOC Congreso Nacional",
    descripcion: "Comisión Bicameral de resolución y análisis de la Ley Orgánica Constitucional del Congreso Nacional.",
    estado: "Comisión Especial",
    chamber: "SR",
    prefix: "senado-",
    icon: "Building2",
    color: "slate",
    telefono: "(56-32) 250 4116",
    email: "gobierno@senado.cl",
    temas: ["LOC Congreso Nacional","Reglamento","Funcionamiento Legislativo"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Juan Pablo Durán"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Niscia Rubio"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Beatriz Galleguillos"
      }
    ],
    integrantes: [
      {
        nombre: "Pedro Araya Guerrero",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "paraya@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DAD8-6F29-E063-5968A8C00BC5/pedro-araya-guerrero-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Jaime Bassa Mercado",
        partido: "IND",
        rol: "Miembro Titular",
        email: "jbassa@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4DC90314-403D-303C-E063-5A68A8C06A3A/jaime-bassa-mercado_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Flor Contreras Vivallo",
        partido: "RN",
        rol: "Miembro Titular",
        email: "fcontreras@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4DC90314-4049-303C-E063-5A68A8C06A3A/flor-contreras-vivallo_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Catalina Del Real Mihovilovic",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "cdelreal@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBE2-6F29-E063-5968A8C00BC5/catalina-del-real-mihovilovic-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Sergio Gahona Salazar",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "sgahona@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBB6-6F29-E063-5968A8C00BC5/sergio-gahona-salazar-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Daniel Manouchehri Lobos",
        partido: "PS",
        rol: "Miembro Titular",
        email: "dmanouchehri@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC54-6F29-E063-5968A8C00BC5/daniel-manouchehri-lobos-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Manuel José Ossandón Irarrázabal",
        partido: "RN",
        rol: "Presidente de Comisión",
        email: "mjossandon@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBA4-6F29-E063-5968A8C00BC5/manuel-jose-ossandon-irarrazabal-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Yasna Provoste Campillay",
        partido: "DC",
        rol: "Miembro Titular",
        email: "yprovoste@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBC3-6F29-E063-5968A8C00BC5/yasna-provoste-campillay-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "subcomision-1-presupuestos",
    senadoId: "624",
    nombre: "Primera Subcomisión Mixta de Presupuestos",
    descripcion: "Estudio y fiscalización de partidas presupuestarias ministeriales (Agricultura, Economía, etc.).",
    estado: "Subcomisión Mixta de Presupuestos",
    chamber: "SR",
    prefix: "senado-",
    icon: "DollarSign",
    color: "emerald",
    telefono: "32-2504075 - 25",
    email: "agrisen@senado.cl",
    temas: ["Presupuestos","Ministerio de Agricultura","Economía","Partidas Presupuestarias"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Juan Pablo Durán"
      },
      {
        cargo: "Abogado Secretario",
        nombre: "Ximena Belmar"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Carolina Loyola"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Niscia Rubio"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Beatriz Galleguillos"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Elizabeth Donoso"
      }
    ],
    integrantes: [
      {
        nombre: "Andrea Balladares Letelier",
        partido: "RN",
        rol: "Miembro Titular",
        email: "aballadares@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13AB-0722-E063-5A68A8C08157/andrea-balladares-letelier-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Jorge Brito Hasbún",
        partido: "FA",
        rol: "Miembro Titular",
        email: "jbrito@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBD8-6F29-E063-5968A8C00BC5/jorge-brito-hasbun-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Daniella Cicardini Milla",
        partido: "PS",
        rol: "Miembro Titular",
        email: "dcicardini@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBAC-6F29-E063-5968A8C00BC5/daniella-cicardini-milla-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Luciano Cruz-Coke Carvallo",
        partido: "Evópoli",
        rol: "Presidente de Comisión",
        email: "lcruzcoke@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBE1-6F29-E063-5968A8C00BC5/luciano-cruz-coke-carvallo-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Diego Schalper Sepúlveda",
        partido: "RN",
        rol: "Miembro Titular",
        email: "dschalper@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC14-6F29-E063-5968A8C00BC5/diego-schalper-sepulveda-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "subcomision-2-presupuestos",
    senadoId: "617",
    nombre: "Segunda Subcomisión Mixta de Presupuestos",
    descripcion: "Estudio y fiscalización de partidas presupuestarias de Obras Públicas, Transportes y Telecomunicaciones.",
    estado: "Subcomisión Mixta de Presupuestos",
    chamber: "SR",
    prefix: "senado-",
    icon: "DollarSign",
    color: "emerald",
    telefono: "32- 2504604 250",
    email: "subcomision-2-presupuestos@senado.cl",
    temas: ["Presupuestos","Obras Públicas","Transportes","Partidas Presupuestarias"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Milena Karelovic"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Fernanda Esteban"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Katherine Ortiz"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Carolina Galleguillos"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Mabel Alberti"
      }
    ],
    integrantes: [
      {
        nombre: "Rodolfo Carter Fernández",
        partido: "PREP",
        rol: "Presidente de Comisión",
        email: "rcarter@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4CC00500-13AF-0722-E063-5A68A8C08157/rodolfo-carter-fernandez-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Priscilla Castillo Gerli",
        partido: "DC",
        rol: "Miembro Titular",
        email: "pcastillo@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4DC90314-4044-303C-E063-5A68A8C06A3A/priscilla-castillo-gerli_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Alfonso De Urresti Longton",
        partido: "PS",
        rol: "Miembro Titular",
        email: "adeurresti@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DAA4-6F29-E063-5968A8C00BC5/alfonso-de-urresti-longton-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Javier Macaya Danús",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "jmacaya@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-D9E9-6F29-E063-5968A8C00BC5/javier-macaya-danus-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "José Carlos Meza Pereira",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "jmeza@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC58-6F29-E063-5968A8C00BC5/jose-carlos-meza-pereira-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "subcomision-3-presupuestos",
    senadoId: "618",
    nombre: "Tercera Subcomisión Mixta de Presupuestos",
    descripcion: "Estudio y fiscalización de partidas presupuestarias de Salud, Trabajo y Previsión Social.",
    estado: "Subcomisión Mixta de Presupuestos",
    chamber: "SR",
    prefix: "senado-",
    icon: "DollarSign",
    color: "emerald",
    telefono: "(56-32) 250 4205",
    email: "trabasen@senado.cl",
    temas: ["Presupuestos","Salud","Trabajo","Partidas Presupuestarias"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Ignacio Vasquez"
      },
      {
        cargo: "Abogado Secretario",
        nombre: "Pilar Silva"
      },
      {
        cargo: "Abogado Secretario",
        nombre: "Rodrigo Pineda"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Cristián Contador"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Mauricio Fuentes"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Paulina Collado"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Alejandra Díaz"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Angélica Antiguay"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Lorena Martínez"
      }
    ],
    integrantes: [
      {
        nombre: "Jaime Coloma Álamos",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "jcoloma@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4DC90314-4047-303C-E063-5A68A8C06A3A/jaime-coloma-alamos_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Pier Karlezi Hazleby",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "pkarlezi@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4DC90314-4059-303C-E063-5A68A8C06A3A/pier-karlezi-hazleby_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Ximena Ordenes Neira",
        partido: "PPD",
        rol: "Miembro Titular",
        email: "xordenes@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC8E-6F29-E063-5968A8C00BC5/ximena-ordenes-neira-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Agustín Romero Leiva",
        partido: "PREP",
        rol: "Presidente de Comisión",
        email: "aromero@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC6B-6F29-E063-5968A8C00BC5/agustin-romero-leiva-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Fernando Ugarte Tejeda",
        partido: "PREP",
        rol: "Miembro Titular",
        email: "fugarte@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4DC90314-407D-303C-E063-5A68A8C06A3A/fernando-ugarte-tejeda_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "subcomision-4-presupuestos",
    senadoId: "619",
    nombre: "Cuarta Subcomisión Mixta de Presupuestos",
    descripcion: "Estudio y fiscalización de partidas presupuestarias de Educación, Cultura y Ciencias.",
    estado: "Subcomisión Mixta de Presupuestos",
    chamber: "SR",
    prefix: "senado-",
    icon: "DollarSign",
    color: "emerald",
    telefono: "32 2504040 4336",
    email: "edusen@senado.cl",
    temas: ["Presupuestos","Educación","Ciencia","Partidas Presupuestarias"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Francisco Vives"
      },
      {
        cargo: "Abogado Secretario",
        nombre: "Jorge Jenschke"
      },
      {
        cargo: "Abogado Secretario",
        nombre: "Julio Cámara"
      },
      {
        cargo: "Abogado Secretario",
        nombre: "Pedro Fadic"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Carol Fuller"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Jacqueline Calderón"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Luis Díaz"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Magdalena Ascorra"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Niscia Rubio"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Robert Angelbeck"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Claudia Karmy"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Diana Robles"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Pamela Monsalves"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Paula  Sagredo"
      }
    ],
    integrantes: [
      {
        nombre: "Boris Barrera Moreno",
        partido: "PC",
        rol: "Miembro Titular",
        email: "bbarrera@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBD5-6F29-E063-5968A8C00BC5/boris-barrera-moreno-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Eduardo Durán Salinas",
        partido: "RN",
        rol: "Miembro Titular",
        email: "eduran@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBE5-6F29-E063-5968A8C00BC5/eduardo-duran-salinas-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Yasna Provoste Campillay",
        partido: "DC",
        rol: "Presidenta de Comisión",
        email: "yprovoste@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBC3-6F29-E063-5968A8C00BC5/yasna-provoste-campillay-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Gustavo Sanhueza Dueñas",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "gsanhueza@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC11-6F29-E063-5968A8C00BC5/gustavo-sanhueza-duenas-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Renzo Trisotti Martínez",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "rtrisotti@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBC8-6F29-E063-5968A8C00BC5/renzo-trisotti-martinez-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Juan Valenzuela Henríquez",
        partido: "PDG",
        rol: "Miembro Titular",
        email: "jvalenzuela@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/4DC90314-4083-303C-E063-5A68A8C06A3A/juan-valenzuela-henriquez_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "subcomision-5-presupuestos",
    senadoId: "620",
    nombre: "Quinta Subcomisión Mixta de Presupuestos",
    descripcion: "Estudio y fiscalización de partidas presupuestarias de Interior, Seguridad Pública, Justicia y Defensa.",
    estado: "Subcomisión Mixta de Presupuestos",
    chamber: "SR",
    prefix: "senado-",
    icon: "DollarSign",
    color: "emerald",
    telefono: "(56-32) 250 4250",
    email: "quintasubcomision@senado.cl",
    temas: ["Presupuestos","Interior","Seguridad Pública","Defensa","Partidas Presupuestarias"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Araceli Garrido"
      },
      {
        cargo: "Abogado Secretario",
        nombre: "Juan Pablo Libuy"
      },
      {
        cargo: "Abogado Secretario",
        nombre: "Marcela Correa"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Evelyn Coronado"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Francisca Phillips"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Nicolás Montero"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "María Teresa Ibarra"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Patricia Jara"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Paula Pérez"
      }
    ],
    integrantes: [
      {
        nombre: "Carlos Bianchi Chelech",
        partido: "IND",
        rol: "Miembro Titular",
        email: "cbianchi@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DA96-6F29-E063-5968A8C00BC5/carlos-bianchi-chelech-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "María José Gatica Bertin",
        partido: "RN",
        rol: "Miembro Titular",
        email: "mgatica@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC9B-6F29-E063-5968A8C00BC5/maria-jose-gatica-bertin-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Daniel Núñez Arancibia",
        partido: "PC",
        rol: "Miembro Titular",
        email: "dnunez@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DBBE-6F29-E063-5968A8C00BC5/daniel-nunez-arancibia-dip_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Paulina Vodanovic Rojas",
        partido: "PS",
        rol: "Presidenta de Comisión",
        email: "pvodanovic@senado.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC24-6F29-E063-5968A8C00BC5/paulina-vodanovic-rojas-sen_450x750.jpg",
        camara: "Senado de la República"
      },
      {
        nombre: "Flor Weisse Novoa",
        partido: "UDI",
        rol: "Miembro Titular",
        email: "fweisse@congreso.cl",
        fotoUrl: "https://cdn.senado.cl/portal-senado-produccion/public/parlamentarios/049F997F-DC7D-6F29-E063-5968A8C00BC5/flor-weisse-novoa-dip_450x750.jpg",
        camara: "Senado de la República"
      }
    ]
  },
  {
    id: "mixta-16569-25",
    senadoId: "1471",
    nombre: "Comisión Mixta para Boletín Nº 16569-25",
    descripcion: "Comisión Mixta encargada de resolver las discrepancias suscitadas entre ambas Cámaras respecto del Boletín Nº 16569-25.",
    estado: "Comisión Mixta",
    chamber: "SR",
    prefix: "senado-",
    icon: "Scale",
    color: "purple",
    telefono: "(56-32) 250 4658",
    email: "constitucion@senado.cl",
    temas: ["Tramitación Mixta","Resolución de Discrepancias","Congreso Nacional"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Ignacio Vasquez"
      },
      {
        cargo: "Abogado Secretario",
        nombre: "Rodrigo Pineda"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Cristián Contador"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Mauricio Fuentes"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Elisa Calderon"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Lorena Martínez"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Susana Guajardo"
      }
    ],
    integrantes: [
    ]
  },
  {
    id: "mixta-ruf-15805-07",
    senadoId: "1464",
    nombre: "Comisión Mixta para Boletín Nº 15805-07 (Reglas de Uso de la Fuerza - RUF)",
    descripcion: "Comisión Mixta encargada de resolver discrepancias sobre el proyecto que establece las Reglas de Uso de la Fuerza (RUF) para las Fuerzas Armadas y de Orden.",
    estado: "Comisión Mixta",
    chamber: "SR",
    prefix: "senado-",
    icon: "Shield",
    color: "purple",
    featured: true,
    telefono: "32- 2504604 250",
    email: "defensen@senado.cl",
    temas: ["Tramitación Mixta","Resolución de Discrepancias","Congreso Nacional"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Milena Karelovic"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Fernanda Esteban"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Mabel Alberti"
      }
    ],
    integrantes: [
    ]
  },
  {
    id: "mixta-17640-06",
    senadoId: "1487",
    nombre: "Comisión Mixta para Boletín Nº 17640-06",
    descripcion: "Comisión Mixta encargada de resolver discrepancias legislativas sobre el Boletín Nº 17640-06.",
    estado: "Comisión Mixta",
    chamber: "SR",
    prefix: "senado-",
    icon: "Scale",
    color: "purple",
    telefono: "(56-32) 250 4000",
    email: "comisiones@senado.cl",
    temas: ["Tramitación Mixta","Resolución de Discrepancias","Congreso Nacional"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Juan Pablo Durán"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Niscia Rubio"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Beatriz Galleguillos"
      }
    ],
    integrantes: [
    ]
  },
  {
    id: "mixta-16836-06",
    senadoId: "1480",
    nombre: "Comisión Mixta para Boletín Nº 16836-06",
    descripcion: "Comisión Mixta encargada de dirimir diferencias entre Senado y Cámara respecto del Boletín Nº 16836-06.",
    estado: "Comisión Mixta",
    chamber: "SR",
    prefix: "senado-",
    icon: "Scale",
    color: "purple",
    telefono: "(56-32) 250 4000",
    email: "comisiones@senado.cl",
    temas: ["Tramitación Mixta","Resolución de Discrepancias","Congreso Nacional"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Juan Pablo Durán"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Niscia Rubio"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Beatriz Galleguillos"
      }
    ],
    integrantes: [
    ]
  },
  {
    id: "mixta-16481-25",
    senadoId: "1475",
    nombre: "Comisión Mixta para Boletín Nº 16481-25",
    descripcion: "Comisión Mixta encargada de resolver discrepancias respecto del Boletín Nº 16481-25.",
    estado: "Comisión Mixta",
    chamber: "SR",
    prefix: "senado-",
    icon: "Scale",
    color: "purple",
    telefono: "(56-32) 250 4658",
    email: "constsen@senado.cl",
    temas: ["Tramitación Mixta","Resolución de Discrepancias","Congreso Nacional"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Ignacio Vasquez"
      },
      {
        cargo: "Abogado Secretario",
        nombre: "Rodrigo Pineda"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Cristián Contador"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Mauricio Fuentes"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Lorena Martínez"
      }
    ],
    integrantes: [
    ]
  },
  {
    id: "mixta-16335-14",
    senadoId: "1461",
    nombre: "Comisión Mixta para Boletín Nº 16335-14",
    descripcion: "Comisión Mixta encargada de resolver discrepancias respecto del Boletín Nº 16335-14.",
    estado: "Comisión Mixta",
    chamber: "SR",
    prefix: "senado-",
    icon: "Scale",
    color: "purple",
    telefono: "(56-32) 250 4075",
    email: "agrisen@senado.cl",
    temas: ["Tramitación Mixta","Resolución de Discrepancias","Congreso Nacional"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Ximena Belmar"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Carolina Loyola"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Elizabeth Donoso"
      }
    ],
    integrantes: [
    ]
  },
  {
    id: "mixta-15975-25",
    senadoId: "1485",
    nombre: "Comisión Mixta para Boletín Nº 15975-25",
    descripcion: "Comisión Mixta encargada de resolver discrepancias legislativas sobre el Boletín Nº 15975-25.",
    estado: "Comisión Mixta",
    chamber: "SR",
    prefix: "senado-",
    icon: "Scale",
    color: "purple",
    telefono: "(56-32) 250 4000",
    email: "comisiones@senado.cl",
    temas: ["Tramitación Mixta","Resolución de Discrepancias","Congreso Nacional"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Mireya Canavati"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Katherine Ortiz"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Carolina Galleguillos"
      }
    ],
    integrantes: [
    ]
  },
  {
    id: "mixta-11992-04",
    senadoId: "1426",
    nombre: "Comisión Mixta para Boletín Nº 11992-04",
    descripcion: "Comisión Mixta encargada de resolver discrepancias respecto del Boletín Nº 11992-04.",
    estado: "Comisión Mixta",
    chamber: "SR",
    prefix: "senado-",
    icon: "Scale",
    color: "purple",
    telefono: "(56-32) 250 4000",
    email: "comisiones@senado.cl",
    temas: ["Tramitación Mixta","Resolución de Discrepancias","Congreso Nacional"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Francisco Vives"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Carol Fuller"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Diana Robles"
      }
    ],
    integrantes: [
    ]
  },
  {
    id: "mixta-14309-04",
    senadoId: "1477",
    nombre: "Comisión Mixta para Boletín Nº 14309-04",
    descripcion: "Comisión Mixta encargada de resolver discrepancias respecto del Boletín Nº 14309-04.",
    estado: "Comisión Mixta",
    chamber: "SR",
    prefix: "senado-",
    icon: "Scale",
    color: "purple",
    telefono: "(56-32) 250 4000",
    email: "comisiones@senado.cl",
    temas: ["Tramitación Mixta","Resolución de Discrepancias","Congreso Nacional"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Francisco Vives"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Carol Fuller"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Diana Robles"
      }
    ],
    integrantes: [
    ]
  },
  {
    id: "mixta-18216-05",
    senadoId: "1482",
    nombre: "Comisión Mixta para Boletín Nº 18216-05",
    descripcion: "Comisión Mixta encargada de resolver discrepancias respecto del Boletín Nº 18216-05.",
    estado: "Comisión Mixta",
    chamber: "SR",
    prefix: "senado-",
    icon: "Scale",
    color: "purple",
    telefono: "(56-32) 250 4000",
    email: "comisiones@senado.cl",
    temas: ["Tramitación Mixta","Resolución de Discrepancias","Congreso Nacional"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "María Soledad Aravena"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Alejandra Pacheco"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Sebastián Montenegro"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Cecilia Vielma"
      }
    ],
    integrantes: [
    ]
  },
  {
    id: "mixta-17012-14",
    senadoId: "1488",
    nombre: "Comisión Mixta para Boletín Nº 17012-14",
    descripcion: "Comisión Mixta encargada de resolver discrepancias respecto del Boletín Nº 17012-14.",
    estado: "Comisión Mixta",
    chamber: "SR",
    prefix: "senado-",
    icon: "Scale",
    color: "purple",
    telefono: "(56-32) 250 4000",
    email: "comisiones@senado.cl",
    temas: ["Tramitación Mixta","Resolución de Discrepancias","Congreso Nacional"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Jorge Jenschke"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Luis Díaz"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Pamela Monsalves"
      }
    ],
    integrantes: [
    ]
  },
  {
    id: "defensa-y-seguridad-unidas",
    senadoId: "1130",
    nombre: "Comisión de Defensa Nacional y de Seguridad Pública, unidas",
    descripcion: "Instancia conjunta de comisiones unidas del Senado para proyectos de alta trascendencia en defensa y orden público.",
    estado: "Comisión Unida",
    chamber: "SR",
    prefix: "senado-",
    icon: "Shield",
    color: "slate",
    featured: true,
    telefono: "(56-32) 250 4604",
    email: "defensen@senado.cl",
    temas: ["Tramitación Mixta","Resolución de Discrepancias","Congreso Nacional"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Milena Karelovic"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Fernanda Esteban"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Mabel Alberti"
      }
    ],
    integrantes: [
    ]
  },
  {
    id: "constitucion-y-economia-unidas",
    senadoId: "1467",
    nombre: "Comisión de Constitución y de Economía, unidas (Boletín S 2716-05)",
    descripcion: "Comisión unida de Constitución y Economía para el análisis conjunto de materias regulatorias e institucionales.",
    estado: "Comisión Unida",
    chamber: "SR",
    prefix: "senado-",
    icon: "Scale",
    color: "slate",
    telefono: "(56-32) 250 4658",
    email: "constitucion@senado.cl",
    temas: ["Tramitación Mixta","Resolución de Discrepancias","Congreso Nacional"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Ignacio Vasquez"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Mauricio Fuentes"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Lorena Martínez"
      }
    ],
    integrantes: [
    ]
  },
  {
    id: "agricultura-conjunta-fotovoltaicos",
    senadoId: "1478",
    nombre: "Comisión Conjunta de Agricultura: Paneles Fotovoltaicos",
    descripcion: "Comisión conjunta de Agricultura de ambas Cámaras para analizar el emplazamiento de paneles fotovoltaicos en predios agrícolas.",
    estado: "Comisión Especiales",
    chamber: "SR",
    prefix: "senado-",
    icon: "Sun",
    color: "amber",
    telefono: "(56-32) 250 4075",
    email: "agrisen@senado.cl",
    temas: ["Tramitación Mixta","Resolución de Discrepancias","Congreso Nacional"],
    staff: [
      {
        cargo: "Abogado Secretario",
        nombre: "Ximena Belmar"
      },
      {
        cargo: "Abogado Ayudante",
        nombre: "Carolina Loyola"
      },
      {
        cargo: "Secretaria Ejecutiva",
        nombre: "Elizabeth Donoso"
      }
    ],
    integrantes: [
    ]
  }
];

export const TODAS_COMISIONES_DETALLE: ComisionMeta[] = [
  ...DIPUTADOS_COMISIONES_DETALLE,
  ...SENADO_COMISIONES_DETALLE
];

export interface AutocompleteResult {
  comisiones: Array<ComisionMeta & { matchReason?: string }>;
  integrantes: Array<{
    nombre: string;
    partido: string;
    rol: string;
    email?: string;
    comisionId: string;
    comisionNombre: string;
    chamber: "CD" | "SR";
  }>;
  temas: Array<{
    nombre: string;
    comisionId: string;
    comisionNombre: string;
    chamber: "CD" | "SR";
  }>;
}

export function searchComisionesAutocomplete(query: string): AutocompleteResult {
  const normQuery = query.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  if (!normQuery) {
    return {
      comisiones: TODAS_COMISIONES_DETALLE.slice(0, 6),
      integrantes: [],
      temas: []
    };
  }

  const queryWords = normQuery.split(/\s+/).filter(w => w.length > 1);

  // 1. Match commissions
  const matchedComs: Array<ComisionMeta & { matchReason?: string }> = [];
  for (const c of TODAS_COMISIONES_DETALLE) {
    const normNombre = c.nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const normDesc = c.descripcion.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const normId = c.id.toLowerCase();
    const normChamber = c.chamber === "CD" ? "camara diputados diputadas" : "senado republica";

    if (normNombre.includes(normQuery)) {
      matchedComs.push({ ...c, matchReason: "Nombre de comisión" });
    } else if (normDesc.includes(normQuery)) {
      matchedComs.push({ ...c, matchReason: "Materia / Descripción" });
    } else if (queryWords.every(w => normNombre.includes(w) || normDesc.includes(w) || normId.includes(w) || normChamber.includes(w))) {
      matchedComs.push({ ...c, matchReason: "Término relacionado" });
    }
  }

  // 2. Match parliamentarians / committee members
  const matchedIntegrantes: AutocompleteResult["integrantes"] = [];
  const seenMemberComMap = new Set<string>();

  for (const c of TODAS_COMISIONES_DETALLE) {
    for (const i of c.integrantes) {
      const normMemberName = i.nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      const normParty = (i.partido || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      const normRole = (i.rol || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

      const matchesName = normMemberName.includes(normQuery) || queryWords.every(w => normMemberName.includes(w));
      const matchesParty = normParty.includes(normQuery) && normQuery.length >= 3;
      const matchesRole = normRole.includes(normQuery) && normQuery.length >= 4;

      if (matchesName || matchesParty || matchesRole) {
        const key = `${i.nombre}_${c.id}`;
        if (!seenMemberComMap.has(key)) {
          seenMemberComMap.add(key);
          matchedIntegrantes.push({
            nombre: i.nombre,
            partido: i.partido || "Parlamentario",
            rol: i.rol,
            email: i.email,
            comisionId: `${c.prefix}${c.id}`,
            comisionNombre: c.nombre,
            chamber: c.chamber
          });
        }
      }
    }
  }

  // 3. Match topics / tags
  const matchedTemas: AutocompleteResult["temas"] = [];
  for (const c of TODAS_COMISIONES_DETALLE) {
    if (c.temas) {
      for (const t of c.temas) {
        const normTema = t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        if (normTema.includes(normQuery)) {
          matchedTemas.push({
            nombre: t,
            comisionId: `${c.prefix}${c.id}`,
            comisionNombre: c.nombre,
            chamber: c.chamber
          });
        }
      }
    }
  }

  return {
    comisiones: matchedComs.slice(0, 6),
    integrantes: matchedIntegrantes.slice(0, 8),
    temas: matchedTemas.slice(0, 4)
  };
}

/**
 * Robust Commission Resolver: Matches any format like "cd-constitucion", "constitucion",
 * "senado-constitucion", "cd-trabajo-y-prevision", "trabajo", "hacienda", etc.
 */
export function findComisionMetaById(rawId: string): ComisionMeta | undefined {
  if (!rawId) return undefined;
  const cleanId = rawId.toLowerCase().trim();
  const strippedId = cleanId.replace(/^(cd-|senado-|sr-)/, "");

  // 1. Exact match on id
  let found = TODAS_COMISIONES_DETALLE.find(c => c.id.toLowerCase() === cleanId);
  if (found) return found;

  // 2. Full prefixed match: `${c.prefix}${c.id}` === cleanId (e.g. "cd-constitucion", "senado-constitucion")
  found = TODAS_COMISIONES_DETALLE.find(c => `${c.prefix}${c.id}`.toLowerCase() === cleanId);
  if (found) return found;

  // 3. Match stripped with chamber priority
  const isSenadoReq = cleanId.startsWith("senado") || cleanId.startsWith("sr");
  found = TODAS_COMISIONES_DETALLE.find(c => {
    const cStripped = c.id.replace(/^(cd-|senado-|sr-)/, "").toLowerCase();
    const matches = cStripped === strippedId || c.id.toLowerCase() === strippedId;
    if (matches) {
      if (isSenadoReq && c.chamber === "SR") return true;
      if (!isSenadoReq && c.chamber === "CD") return true;
    }
    return false;
  });
  if (found) return found;

  // Any stripped match
  found = TODAS_COMISIONES_DETALLE.find(c => {
    const cStripped = c.id.replace(/^(cd-|senado-|sr-)/, "").toLowerCase();
    return cStripped === strippedId || c.id.toLowerCase() === strippedId;
  });
  if (found) return found;

  // 4. Token & Substring Match
  found = TODAS_COMISIONES_DETALLE.find(c => {
    const normCId = c.id.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const normCNombre = c.nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const matchesName = normCNombre.includes(strippedId) || strippedId.includes(normCId);
    if (matchesName) {
      if (isSenadoReq && c.chamber === "SR") return true;
      if (!isSenadoReq && c.chamber === "CD") return true;
    }
    return false;
  });
  if (found) return found;

  // 5. Fallback first match containing search token
  return TODAS_COMISIONES_DETALLE.find(c => {
    const normCId = c.id.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const normCNombre = c.nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    return normCNombre.includes(strippedId) || normCId.includes(strippedId) || strippedId.includes(normCId);
  });
}

/**
 * Generates tailored priority bills for any commission based on its thematic area and chamber.
 */
/**
 * Generates tailored priority bills for any commission based on its thematic area, chamber, and official weekly agendas.
 */
/**
 * Proyectos de una comisión. Ya no hay listas precargadas (eran una foto antigua de 7,5 MB): los proyectos los
 * entrega el servidor en /api/comision/:id, desde el listado oficial de tramitación o el registro oficial de sesiones.
 */
export function getProyectosForComision(_meta: ComisionMeta): Proyecto[] {
  return [];
}

// Sesiones concluidas con respaldo documental (acta y/o video oficial). Solo se
// registran aquí sesiones verificables; no se generan sesiones genéricas.
// Vacío: las sesiones concluidas ahora vienen de fuentes reales (videos oficiales
// de YouTube, citaciones guardadas y, en el Senado, su registro oficial de sesiones).
// La entrada escrita a mano que había para Agricultura tenía acuerdos sin fuente.
const SESIONES_CONCLUIDAS_DOCUMENTADAS: Record<string, SesionItem[]> = {};

export function generateFullComisionData(meta: ComisionMeta): Comision {
  const isSenado = meta.chamber === "SR" || meta.prefix === "senado-";
  const periodoStr = isSenado ? "Senado de la República (2022 - 2030)" : "56º Período Legislativo (2022 - 2026)";


  const proyectosLista = getProyectosForComision(meta);

  // Las citaciones ya no vienen precargadas (eran de una semana antigua y podían mostrarse como "próxima sesión"):
  // las sesiones y citaciones reales llegan del registro oficial que se sincroniza cada día.
  const weekCitaciones: any[] = [];

  const proximaReal = weekCitaciones.length > 0 ? weekCitaciones[0] : null;

  // Sesiones: solo citaciones oficiales cargadas y sesiones concluidas documentadas con
  // fuente (acta/video). Se eliminaron las sesiones genéricas inventadas que antes se
  // agregaban a todas las comisiones.
  const sesionesReales: SesionItem[] = [
    ...weekCitaciones.map((rc: any, idx: number) => ({
      id: `ses-semana-${idx + 1}`,
      fecha: rc.fecha,
      hora: rc.hora,
      lugar: rc.lugar,
      tipo: rc.tipo || "Sesión de Comisión",
      materia: rc.materia,
      invitados: rc.invitados,
      citacionNumero: rc.citacionNumero,
      acuerdosCount: 0,
      completada: false,
      tabla: rc.tabla
    })),
    ...(SESIONES_CONCLUIDAS_DOCUMENTADAS[meta.id] || [])
  ];

  return {
    id: `${meta.prefix}${meta.id}`,
    nombre: meta.nombre,
    descripcion: meta.descripcion,
    periodo: periodoStr,
    officialUrl: isSenado 
      ? `https://www.senado.cl/comisiones/${meta.id}`
      : `https://www.camara.cl/legislacion/comisiones/integrantes.aspx?prmID=${meta.prmID || meta.id}`,
    citacionesUrl: isSenado
      ? "https://www.senado.cl/actividad-legislativa/comisiones/citaciones"
      : "https://www.camara.cl/legislacion/comisiones/citaciones_semana.aspx",
    tramitacionUrl: isSenado
      ? (meta.senadoId ? `https://tramitacion.senado.cl/appsenado/index.php?mo=tramitacion&ac=boletin_x_fecha&comiid=${meta.senadoId}&titulo=${encodeURIComponent("Senado: Com. " + meta.nombre)}` : "https://tramitacion.senado.cl/appsenado/templates/tramitacion/index.php")
      : (meta.prmID ? `https://www.camara.cl/legislacion/comisiones/proyectos.aspx?prmID=${meta.prmID}` : "https://www.camara.cl/legislacion/comisiones/"),
    // Solo conteos que se pueden calcular desde datos reales cargados; lo que no se
    // conoce queda en 0 (la interfaz lo muestra como "Sin datos"), nunca un número inventado.
    sesionesRealizadas: sesionesReales.filter(s => s.completada).length,
    proyectosContados: proyectosLista.length,
    audienciasSostenidas: 0,
    documentosContados: 0,
    alertasActivas: 0,
    prmID: meta.prmID,
    telefono: meta.telefono,
    email: meta.email,
    staff: meta.staff,
    integrantes: meta.integrantes,
    temas: meta.temas || ["Legislación", "Trámite Constitucional", "Debate Técnico"],
    proyectos: proyectosLista,
    proyectosFuente: "sin_datos",
    proyectosIds: proyectosLista.map(p => p.id),
    audiencias: {
      // Sin fuente oficial cargada de audiencias por comisión: se informa en cero
      // en lugar de mostrar cifras y entidades inventadas.
      sectorPublico: 0,
      sociedadCivil: 0,
      academia: 0,
      ultimasAsistencias: []
    },
    proximaSesion: proximaReal ? {
      id: proximaReal.id || "ses-prox-real",
      fecha: proximaReal.fecha,
      hora: proximaReal.hora,
      lugar: proximaReal.lugar,
      modalidad: proximaReal.modalidad || "No informada",
      citacionNumero: proximaReal.citacionNumero,
      tipo: proximaReal.tipo,
      materia: proximaReal.materia,
      invitados: proximaReal.invitados,
      acuerdosCount: 0,
      tabla: proximaReal.tabla && proximaReal.tabla.length > 0 ? proximaReal.tabla : [proximaReal.materia]
    } : undefined,
    sesiones: sesionesReales,
    documentosGroups: [],
    // Actividad reciente derivada solo de las sesiones reales disponibles.
    actividades: sesionesReales.slice(0, 5).map((ses, idx) => ({
      id: `act-${idx + 1}`,
      fecha: ses.fecha,
      titulo: ses.completada ? "Sesión concluida" : "Sesión citada",
      descripcion: ses.materia,
      tipo: "sesion" as const
    }))
  };
}
