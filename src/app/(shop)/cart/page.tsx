import { Metadata } from "next";
import Link from "next/link";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Carrito",
  description: "Tu carrito de compras en NicheStore",
};

export default function CartPage() {
  // TODO: Implementar lógica de carrito con estado persistente
  const cartItems: never[] = [];
  const isEmpty = cartItems.length === 0;

  if (isEmpty) {
    return (
      <div className="container py-16">
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-muted">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" />
          </div>
          <h1 className="mt-6 text-2xl font-bold">Tu carrito está vacío</h1>
          <p className="mt-2 text-muted-foreground">
            Parece que aún no has agregado ningún producto a tu carrito.
          </p>
          <Button asChild className="mt-8" size="lg">
            <Link href="/products">
              Explorar productos
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8 md:py-12">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
        Carrito de compras
      </h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Cart Items */}
        <div className="lg:col-span-8">
          <div className="rounded-lg border">
            {/* Items will be rendered here */}
            <div className="p-6">
              <p className="text-muted-foreground">
                Los items del carrito aparecerán aquí.
              </p>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 rounded-lg border bg-card p-6">
            <h2 className="text-lg font-semibold">Resumen del pedido</h2>
            <Separator className="my-4" />
            
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>$0.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Envío</span>
                <span>Calculado al checkout</span>
              </div>
            </div>
            
            <Separator className="my-4" />
            
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>$0.00</span>
            </div>

            <Button asChild className="mt-6 w-full" size="lg">
              <Link href="/checkout">
                Proceder al checkout
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <p className="mt-4 text-center text-xs text-muted-foreground">
              Impuestos incluidos. Envío calculado al finalizar la compra.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

