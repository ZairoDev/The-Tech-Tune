import Image from "next/image";
import { ArrowDownRight, Search, ShoppingBag } from "lucide-react";
import { money, products, type Product } from "./demo-data";

export function ProductImage({ product, priority = false, sizes = "(max-width: 760px) 42vw, 23vw", detail = false }: {
  product: Product; priority?: boolean; sizes?: string; detail?: boolean;
}) {
  return (
    <figure className={`shop-product-image shop-image-${product.id}${detail ? " shop-image-detail" : ""}`}>
      <Image src={product.image} alt={product.alt} fill sizes={sizes} priority={priority} />
    </figure>
  );
}

export function StorefrontStill({ priority = false }: { priority?: boolean }) {
  const featured = products[0];
  return (
    <div className="shop-store-still shop-store-hero" data-ui="">
      <div className="shop-store-bar">
        <strong>Stillform<span>.</span></strong>
        <span className="shop-store-links">Shop &nbsp; / &nbsp; Collections</span>
        <span className="shop-store-icons"><Search size={15} /><ShoppingBag size={15} /></span>
      </div>
      <div className="shop-still-feature">
        <div><small>THE CARRY EDIT</small><strong>Good things<br />to carry.</strong><span>Shop the collection <ArrowDownRight size={13} /></span></div>
        <ProductImage product={featured} priority={priority} sizes="(max-width: 760px) 52vw, 26vw" />
      </div>
      <div className="shop-still-products">
        {products.slice(1).map((product) => (
          <div key={product.id}>
            <ProductImage product={product} sizes="(max-width: 760px) 35vw, 18vw" />
            <p>{product.name} <span>{money(product.price)}</span></p>
          </div>
        ))}
      </div>
    </div>
  );
}
