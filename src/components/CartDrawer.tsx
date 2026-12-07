import { Product } from '../data/catalog';
import { Button } from './Button';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onClear: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onClear,
}: CartDrawerProps) {
  if (!open) return null;

  const totalVials = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const discountRate =
    totalVials >= 10 ? 0.2 : totalVials >= 5 ? 0.1 : totalVials >= 3 ? 0.05 : 0;
  const discount = subtotal * discountRate;
  const total = subtotal - discount;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative z-10 w-full max-w-[420px] bg-[#071634] border-l border-[rgba(95,225,255,0.2)] h-full flex flex-col p-4 sm:p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-[rgba(95,225,255,0.14)]">
          <div>
            <p className="font-bold text-[12px] text-[#5fe1ff] tracking-[1.44px] uppercase">
              Research Order
            </p>
            <h2 className="font-extrabold text-[22px] text-white">
              Cart ({totalVials} {totalVials === 1 ? 'vial' : 'vials'})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-[10px] border border-[rgba(95,225,255,0.25)] px-3 py-1.5 text-[13px] font-semibold text-white/80 hover:text-white hover:border-[#5fe1ff]"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4 flex flex-col gap-3">
          {items.length === 0 ? (
            <div className="text-center py-12 text-[rgba(255,255,255,0.55)] text-[15px]">
              Your cart is empty. Add verified lots from the catalogue.
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-center gap-3.5 bg-[rgba(255,255,255,0.03)] border border-[rgba(95,225,255,0.14)] rounded-[16px] p-3"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="size-[64px] rounded-[10px] object-contain bg-[#0a1e44] p-1 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-[15px] text-white truncate">
                    {product.name}
                  </p>
                  <p className="text-[12px] text-[rgba(255,255,255,0.55)]">
                    {product.lotNumber} · {product.priceFormatted}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, -1)}
                      className="cursor-pointer size-7 rounded-[8px] border border-[rgba(95,225,255,0.3)] text-white hover:border-[#5fe1ff] text-[15px] font-bold"
                    >
                      −
                    </button>
                    <span className="text-[14px] font-bold text-[#5fe1ff] min-w-[20px] text-center">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, 1)}
                      className="cursor-pointer size-7 rounded-[8px] border border-[rgba(95,225,255,0.3)] text-white hover:border-[#5fe1ff] text-[15px] font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
                <span className="font-extrabold text-[16px] text-white shrink-0">
                  ${(product.price * quantity).toFixed(2)}
                </span>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="pt-4 border-t border-[rgba(95,225,255,0.14)] flex flex-col gap-3">
            <div className="flex justify-between text-[14px] text-[rgba(255,255,255,0.65)]">
              <span>Subtotal</span>
              <span className="text-white font-semibold">${subtotal.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-[14px] text-[#12b76a]">
                <span>Bundle tier ({Math.round(discountRate * 100)}% off)</span>
                <span className="font-semibold">−${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-[18px] font-extrabold text-white">
              <span>Total</span>
              <span className="text-[#5fe1ff]">${total.toFixed(2)}</span>
            </div>
            <div className="flex flex-wrap sm:flex-nowrap gap-2 mt-1">
              <Button
                label="Checkout verified lot"
                className="flex-1 min-w-[200px]"
                onClick={onClose}
              />
              <button
                type="button"
                onClick={onClear}
                className="cursor-pointer px-4 py-3 sm:py-0 rounded-[999px] border border-[rgba(255,255,255,0.2)] text-[13px] font-semibold text-white/70 hover:text-white hover:border-white/50 flex-1 sm:flex-initial"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
