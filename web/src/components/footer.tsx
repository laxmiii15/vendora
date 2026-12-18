
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-rule bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">

        <div>
          <Link href="/" className="font-display text-2xl font-bold text-ink">
            vendora.
          </Link>

          <p className="mt-4 max-w-xs text-sm leading-6 text-ink-muted">
            Discover your style with curated fashion from independent sellers.
            Find pieces that feel like you.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-ink">Explore</h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-muted">
            <li><Link href="/#shop" className="hover:text-ink">Shop all</Link></li>
            <li><Link href="/#shop" className="hover:text-ink">Categories</Link></li>
            <li><Link href="/orders" className="hover:text-ink">My orders</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-ink">Account</h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-muted">
            <li><Link href="/login" className="hover:text-ink">Login</Link></li>
            <li><Link href="/register" className="hover:text-ink">Create account</Link></li>
            <li><Link href="/cart" className="hover:text-ink">Shopping cart</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-ink">Vendora</h3>
          <p className="mt-4 text-sm leading-6 text-ink-muted">
            A marketplace bringing independent sellers and fashion lovers together.
          </p>
        </div>
      </div>

      <div className="border-t border-rule">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Vendora. All rights reserved.</p>
          <p>Made with care for your everyday style.</p>
        </div>
      </div>
    </footer>
  );
}
