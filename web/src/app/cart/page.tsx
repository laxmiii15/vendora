'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/header';
import { useAuth } from '@/lib/auth-context';
import { useCart } from '@/lib/cart-context';
import { formatPrice } from '@/lib/format-price';

export default function CartPage() {
  const { items, totalPrice, updateQuantity, removeItem } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  function handleCheckout() {
    if (!user) {
      router.push('/login');
      return;
    }
    router.push('/checkout');
  }

  return (
    <div className="flex flex-1 flex-col">
      <Header />
     <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12 sm:py-16">
        <div>
  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
    Your selection
  </p>
  <h1 className="mt-2 font-display text-4xl font-semibold text-ink">
    Shopping cart
  </h1>
  <p className="mt-2 text-sm text-ink-muted">
    Review your items before proceeding to checkout.
  </p>
</div>

        {items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-rule bg-surface p-10 text-center">
            <p className="text-ink-muted">Your cart is empty.</p>
            <Link href="/#shop" className="mt-4 inline-block">
              <Button>Continue shopping</Button>
            </Link>
          </div>
        ) : (
          <>
            <ul className="mt-8 flex flex-col gap-4">
              {items.map((line) => (
                <li
                  key={line.productId}
                  className="flex flex-wrap items-center gap-4 border-b border-rule py-6 first:border-t"
                >
                  <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden bg-[#f7f6f3] sm:h-28 sm:w-28">
                    {line.imageUrl && (
                      <Image
                        src={line.imageUrl}
                        alt={line.name}
                        fill
                        sizes="80px"
                        className="object-contain p-2"
                      />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col gap-1">
                    <h3 className="font-medium text-ink">{line.name}</h3>
                    <p className="text-xs text-ink-muted">Size {line.size}</p>
                    <p className="text-sm font-semibold text-ink">
                      {formatPrice(line.price)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQuantity(line.productId, line.quantity - 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-rule text-ink transition-colors hover:bg-surface-sunken"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm text-ink">
                      {line.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(line.productId, line.quantity + 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-rule text-ink hover:bg-surface-sunken"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(line.productId)}
                    className="ml-2 text-xs font-medium text-danger hover:underline"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>

            <div className="ml-auto mt-10 flex w-full max-w-md flex-col gap-5 border border-rule bg-surface p-6 sm:p-8">
              <div className="flex items-center justify-between text-lg">
                <span className="text-sm text-ink-muted">Subtotal</span>
                <span className="font-semibold text-ink">{formatPrice(totalPrice)}</span>
              </div>
              <Button onClick={handleCheckout} className="w-full py-3">
                {user ? 'Proceed to checkout' : 'Log in to checkout'}
              </Button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
