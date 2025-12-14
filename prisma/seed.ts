import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando seed de la base de datos...");

  // Limpiar datos existentes
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  // Crear categorías
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: "Teclados Mecánicos",
        slug: "teclados",
        description: "Teclados mecánicos premium para la mejor experiencia de escritura",
      },
    }),
    prisma.category.create({
      data: {
        name: "Mousepads",
        slug: "mousepads",
        description: "Mousepads de alta calidad para gaming y productividad",
      },
    }),
    prisma.category.create({
      data: {
        name: "Accesorios",
        slug: "accesorios",
        description: "Accesorios esenciales para completar tu setup",
      },
    }),
  ]);

  console.log(`✅ Creadas ${categories.length} categorías`);

  // Helper para convertir array de imágenes a JSON string
  const toImagesJson = (urls: string[]) => JSON.stringify(urls);

  // Crear productos
  const products = await Promise.all([
    // Teclados
    prisma.product.create({
      data: {
        name: "Keychron K8 Pro",
        slug: "keychron-k8-pro",
        description:
          "Teclado mecánico inalámbrico TKL con switches Gateron G Pro y retroiluminación RGB. Compatible con Mac y Windows, cuenta con conectividad Bluetooth 5.1 y cable USB-C. Marco de aluminio premium con teclas PBT double-shot.",
        price: 2499.0,
        comparePrice: 2999.0,
        stock: 15,
        images: toImagesJson([
          "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&q=80",
          "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80",
        ]),
        featured: true,
        categoryId: categories[0].id,
      },
    }),
    prisma.product.create({
      data: {
        name: "NuPhy Air75 V2",
        slug: "nuphy-air75-v2",
        description:
          "Teclado mecánico ultra-delgado de 75% con perfil bajo. Switches Gateron x NuPhy, retroiluminación RGB por tecla, conectividad triple (Bluetooth, 2.4GHz, USB-C). Diseño elegante y portátil.",
        price: 3299.0,
        stock: 8,
        images: toImagesJson([
          "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80",
        ]),
        featured: true,
        categoryId: categories[0].id,
      },
    }),
    prisma.product.create({
      data: {
        name: "HHKB Professional Hybrid",
        slug: "hhkb-professional-hybrid",
        description:
          "El legendario Happy Hacking Keyboard con switches Topre de 45g. Layout compacto de 60 teclas optimizado para programadores. Conectividad Bluetooth y USB-C, batería recargable.",
        price: 6999.0,
        stock: 3,
        images: toImagesJson([
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
        ]),
        categoryId: categories[0].id,
      },
    }),
    prisma.product.create({
      data: {
        name: "Akko 5075B Plus",
        slug: "akko-5075b-plus",
        description:
          "Teclado mecánico gasket-mount de 75% con perilla de volumen. Switches Akko CS, espuma de silenciamiento, placa de montaje flexible. Excelente relación calidad-precio.",
        price: 1899.0,
        comparePrice: 2199.0,
        stock: 20,
        images: toImagesJson([
          "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=800&q=80",
        ]),
        categoryId: categories[0].id,
      },
    }),

    // Mousepads
    prisma.product.create({
      data: {
        name: "Grovemade Desk Pad",
        slug: "grovemade-desk-pad",
        description:
          "Desk pad de cuero vegano premium con base de corcho natural. Tamaño grande (900x400mm), superficie suave y resistente al agua. Fabricación artesanal en USA.",
        price: 1799.0,
        stock: 12,
        images: toImagesJson([
          "https://images.unsplash.com/photo-1527814050087-3793815479db?w=800&q=80",
        ]),
        featured: true,
        categoryId: categories[1].id,
      },
    }),
    prisma.product.create({
      data: {
        name: "Artisan FX Zero XL",
        slug: "artisan-fx-zero-xl",
        description:
          "Mousepad japonés de alta gama con superficie de tela tejida a mano. Control excepcional, durabilidad superior, base de espuma suave. El favorito de los profesionales.",
        price: 1299.0,
        stock: 6,
        images: toImagesJson([
          "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&q=80",
        ]),
        categoryId: categories[1].id,
      },
    }),
    prisma.product.create({
      data: {
        name: "Minimal Desk Pad Negro",
        slug: "minimal-desk-pad-negro",
        description:
          "Desk pad minimalista de fieltro de lana merino. Tamaño XL (800x300mm), tacto suave premium, protege tu escritorio con estilo. Disponible en negro mate.",
        price: 899.0,
        comparePrice: 1199.0,
        stock: 25,
        images: toImagesJson([
          "https://images.unsplash.com/photo-1586210579191-33b45e38fa2c?w=800&q=80",
        ]),
        categoryId: categories[1].id,
      },
    }),

    // Accesorios
    prisma.product.create({
      data: {
        name: "Keycaps PBT Cherry Profile",
        slug: "keycaps-pbt-cherry",
        description:
          "Set completo de 129 keycaps PBT double-shot con perfil Cherry. Compatibles con switches MX, leyendas nítidas que no se desvanecen. Incluye teclas de diferentes tamaños.",
        price: 799.0,
        stock: 30,
        images: toImagesJson([
          "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&q=80",
        ]),
        categoryId: categories[2].id,
      },
    }),
    prisma.product.create({
      data: {
        name: "Cable Coiled USB-C",
        slug: "cable-coiled-usb-c",
        description:
          "Cable USB-C a USB-A coiled artesanal con conector aviador. Longitud total 1.5m, trenzado paracord premium. Disponible en múltiples colores para combinar con tu setup.",
        price: 599.0,
        stock: 18,
        images: toImagesJson([
          "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=800&q=80",
        ]),
        featured: true,
        categoryId: categories[2].id,
      },
    }),
    prisma.product.create({
      data: {
        name: "Wrist Rest de Madera",
        slug: "wrist-rest-madera",
        description:
          "Reposamuñecas artesanal de madera de nogal con acabado natural. Diseño ergonómico, compatible con teclados TKL y 75%. Cada pieza es única.",
        price: 699.0,
        stock: 10,
        images: toImagesJson([
          "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80",
        ]),
        categoryId: categories[2].id,
      },
    }),
    prisma.product.create({
      data: {
        name: "Switch Tester 72 Keys",
        slug: "switch-tester-72",
        description:
          "Probador de switches mecánicos con 72 switches diferentes. Incluye Cherry MX, Gateron, Kailh y más. Perfecto para encontrar tu switch ideal antes de comprar.",
        price: 499.0,
        stock: 15,
        images: toImagesJson([
          "https://images.unsplash.com/photo-1595044426077-d36d9236d54a?w=800&q=80",
        ]),
        categoryId: categories[2].id,
      },
    }),
  ]);

  console.log(`✅ Creados ${products.length} productos`);

  // Crear una orden de ejemplo
  const order = await prisma.order.create({
    data: {
      orderNumber: "NS-20241214-DEMO",
      status: "DELIVERED",
      customerEmail: "demo@example.com",
      customerName: "Cliente Demo",
      shippingAddress: "Av. Reforma 123",
      shippingCity: "Ciudad de México",
      shippingState: "CDMX",
      shippingZip: "06600",
      shippingCountry: "MX",
      subtotal: 3297.0,
      shippingCost: 99.0,
      total: 3396.0,
      items: {
        create: [
          {
            productId: products[0].id,
            productName: products[0].name,
            productPrice: products[0].price,
            quantity: 1,
            total: products[0].price,
          },
          {
            productId: products[4].id,
            productName: products[4].name,
            productPrice: products[4].price,
            quantity: 1,
            total: products[4].price,
          },
        ],
      },
    },
  });

  console.log(`✅ Creada orden de ejemplo: ${order.orderNumber}`);

  console.log("🎉 Seed completado exitosamente!");
}

main()
  .catch((e) => {
    console.error("❌ Error durante el seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
