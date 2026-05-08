// Género de película

enum Genero {
  ACCION = "Acción",
  COMEDIA = "Comedia",
  DRAMA = "Drama",
  ROMANCE = "Romance",
  ANIMACION = "Animación",
  AVENTURA = "Aventura",
  FANTASIA = "Fantasía",
  MUSICAL = "Musical"
}

// País de la película

enum Pais {
  ESTADOS_UNIDOS = "Estados Unidos",
  BELGICA = "Bélgica",
  FRANCIA = "Francia",
  JAPON = "Japón",
  LETONIA = "Letonia",
  REINO_UNIDO = "Reino Unido",
  ALEMANIA = "Alemania",
  AUSTRALIA = "Australia"
}

// Películas con portada

interface Pelicula {
  titulo: string;
  tituloOriginal: string;
  genero: Genero[];
  pais: Pais[];
  ano: number;
  portada: string;
}

// Lista de películas

const peliculas: Pelicula[] = [
  {
    titulo: "FLOW",
    tituloOriginal: "Flow",
    genero: [Genero.ANIMACION, Genero.AVENTURA],
    pais: [Pais.LETONIA, Pais.BELGICA, Pais.FRANCIA],
    ano: 2024,
    portada: "static/FLOW.jpg"
  },
  {
    titulo: "HARU Y EL REINO DE LOS GATOS",
    tituloOriginal: "Neko no ongaeshi",
    genero: [Genero.ANIMACION, Genero.FANTASIA],
    pais: [Pais.JAPON],
    ano: 2002,
    portada: "static/HARUYELREINODELOSGATOS.jpg"
  },
  {
    titulo: "ISLA DE PERROS",
    tituloOriginal: "Isle of Dogs",
    genero: [Genero.ANIMACION, Genero.AVENTURA, Genero.COMEDIA],
    pais: [Pais.ESTADOS_UNIDOS, Pais.REINO_UNIDO, Pais.ALEMANIA, Pais.JAPON],
    ano: 2018,
    portada: "static/ISLADEPERROS.jpg"
  },
  {
    titulo: "KUNG FU PANDA 2",
    tituloOriginal: "Kung Fu Panda 2",
    genero: [Genero.ANIMACION, Genero.ACCION, Genero.AVENTURA],
    pais: [Pais.ESTADOS_UNIDOS],
    ano: 2011,
    portada: "static/KUNFUPANDA2.jpg"
  },
  {
    titulo: "MOULIN ROUGE",
    tituloOriginal: "Moulin Rouge!",
    genero: [Genero.MUSICAL, Genero.ROMANCE, Genero.DRAMA],
    pais: [Pais.ESTADOS_UNIDOS, Pais.AUSTRALIA, Pais.REINO_UNIDO],
    ano: 2001,
    portada: "static/MOULINROUGE.jpg"
  }
];


const RATIO_PORTADA = { ancho: 341, alto: 512 };

function repetir(cadena: string, veces: number): string {
  let resultado = "";
  for (let i = 0; i < veces; i++) {
    resultado += cadena;
  }
  return resultado;
}

async function mostrarPortada(portada: string, ancho: number): Promise<void> {
  const alto = Math.round(ancho * RATIO_PORTADA.alto / RATIO_PORTADA.ancho);
  try {
    const { default: terminalImage } = await import('terminal-image');
    const image = await terminalImage.file(portada, { width: ancho, height: alto, preserveAspectRatio: false });
    console.log(image);
    return;
  } catch {
    // Fallback si terminal-image no funciona
  }
  const borde = repetir("═", ancho);
  const contenido = `PORTADA: ${portada}`;
  const paddingIzq = Math.floor((ancho - contenido.length) / 2) - 1;
  const paddingDer = ancho - contenido.length - paddingIzq - 2;
  const lineaPortada = `${" ".repeat(Math.max(0, paddingIzq))}${contenido}${" ".repeat(Math.max(0, paddingDer))}`;
  console.log(`  ${borde}`);
  console.log(`  ║${" ".repeat(ancho - 2)}║`);
  console.log(`  ║${lineaPortada.substring(0, ancho - 2)}║`);
  console.log(`  ║${" ".repeat(ancho - 2)}║`);
  console.log(`  ${borde}`);
}

async function main() {
  const separador = repetir("═", 54);

  console.log("\n╔" + separador.slice(1, -1) + "╗");
  console.log("║" + "        LISTA DE PELÍCULAS        ".padEnd(53) + "║");
  console.log("╚" + separador.slice(1, -1) + "╝");

  for (let i = 0; i < peliculas.length; i++) {
    const peli = peliculas[i]!;

    console.log(`\n  #${i + 1} ${peli.titulo}`);
    console.log(`  ${repetir("-", 50)}`);

    await mostrarPortada(peli.portada, 50);

    console.log(`  Título original:  ${peli.tituloOriginal}`);
    console.log(`  Género:           ${peli.genero.join(" / ")}`);
    console.log(`  País:             ${peli.pais.join(", ")}`);
    console.log(`  Año:              ${peli.ano}`);
  }

  console.log(`\n${repetir("═", 54)}`);
  console.log(`  Total de películas: ${peliculas.length}`);
  console.log(`${repetir("═", 54)}\n`);
}

main().catch(console.error);
