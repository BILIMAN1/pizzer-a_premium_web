/* ============================================================================
   PIZZA LOS JARROS — DATOS EDITABLES
   ----------------------------------------------------------------------------
   Este archivo se puede abrir y editar con el Bloc de notas.
   Aquí viven los datos básicos del negocio: nombre, teléfono, horario,
   dirección, enlaces de Uber Eats / Rappi, menú y tamaños.

   REGLAS DE ORO al editar:
   1. Cambia SOLO el texto que está entre comillas "así".
   2. No borres comas, llaves { } ni corchetes [ ].
   3. Guarda el archivo y recarga la web con Ctrl + F5.

   El texto principal de la página también está en index.html (búscalo con
   Ctrl + B / Ctrl + F desde el Bloc de notas). El README.md explica todo.
   ============================================================================ */
(function () {
  "use strict";

  window.__JARROS__ = {

    /* ------------------------------------------------------------------
       DATOS DEL NEGOCIO
       ------------------------------------------------------------------ */
    brand: {
      name: "Pizza Los Jarros",
      slogan: "Una pizza de buen sabor, mmm…",
      address: "Av. Malecón 61, Paseos del Valle, Tonalá, Jal.",
      city: "Tonalá · Jalisco",

      // Teléfono como se muestra en pantalla:
      phoneDisplay: "33 3680 7266",
      // Teléfono para el enlace de llamada (sin espacios, con lada):
      phoneLink: "3336807266",

      // WhatsApp: código de país (52) + número, todo junto, sin "+" ni espacios.
      // Si cambian de número, cámbialo aquí Y listo: toda la web lo usa.
      whatsapp: "523336807266",

      // Horario como se muestra en pantalla:
      hoursDisplay: "Lunes a domingo · 1:00 PM → 9:45 PM",
      hoursShort: "LUN → DOM · 1:00 PM → 9:45 PM",

      // Enlaces de venta online. Pega aquí el enlace EXACTO de tu tienda
      // en cada plataforma (cópialo desde la app o el navegador):
      uberEats: "https://www.ubereats.com/mx/search?q=Pizza%20Los%20Jarros",
      rappi: "https://www.rappi.com.mx/restaurantes",

      year: "2026"
    },

    /* ------------------------------------------------------------------
       MENÚ — las 10 tarjetas del carrusel (4 "Del horno" + 6 "De la cocina")
       Estos nombres alimentan el selector del formulario de pedido.
       ------------------------------------------------------------------ */
    menu: [
      { name: "Pepperoni",           serie: "Del horno",    sub: "La de siempre" },
      { name: "Hawaiana",            serie: "Del horno",    sub: "Dulce y salada" },
      { name: "Mexicana",            serie: "Del horno",    sub: "Con picor tapatío" },
      { name: "Especial Los Jarros", serie: "Del horno",    sub: "La de la casa" },
      { name: "Calzone Italiano",    serie: "De la cocina", sub: "Gigante, para compartir" },
      { name: "Lasaña",              serie: "De la cocina", sub: "Al horno, en capas" },
      { name: "Hamburguesa de Res",  serie: "De la cocina", sub: "A la plancha" },
      { name: "Alitas",              serie: "De la cocina", sub: "Búfalo o BBQ" },
      { name: "Boneless",            serie: "De la cocina", sub: "Sin hueso, puro sabor" },
      { name: "Costillitas BBQ",     serie: "De la cocina", sub: "Doraditas y pegajosas" }
    ],

    /* ------------------------------------------------------------------
       TAMAÑOS DE PIZZA — alimentan la sección 03 y el formulario
       ------------------------------------------------------------------ */
    sizes: [
      { name: "Chica",        copy: "Para uno con hambre normal." },
      { name: "Mediana",      copy: "Para dos que comparten bien." },
      { name: "Grande",       copy: "La favorita de la mesa." },
      { name: "Familiar",     copy: "Para toda la familia, en serio." },
      { name: "Extra Grande", copy: "Cuando el hambre es en grande." }
    ],

    /* ------------------------------------------------------------------
       COMPLEMENTOS
       ------------------------------------------------------------------ */
    sides: [
      "Papas Gajo",
      "Papas a la francesa",
      "Pan de ajo (trenzas horneadas)"
    ]
  };

  // Alias técnico (no tocar): permite que otras herramientas encuentren los datos.
  window.__BRAND__ = window.__JARROS__;
})();
