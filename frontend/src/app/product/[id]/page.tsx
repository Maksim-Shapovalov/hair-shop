import {
  AddToCartButton,
  BackNavButton,
  Container,
  ProductPhotosSection,
  Title,
} from "@/components/shared";
import { Api } from "@/services/api-client";
import { collectProductImageUrls } from "@/services/products";
import { notFound } from "next/navigation";

type RouteParams = { id: string };

interface Props {
  /** Next 16+ may pass a Promise; older typings use a plain object */
  params: Promise<RouteParams> | RouteParams;
}

export default async function ProductByIdPage({ params }: Props) {
  const { id } = await Promise.resolve(params);
  if (!id) {
    notFound();
  }
  const product = await Api.products.getProductById(id);
  const imageUrls = collectProductImageUrls(product);

  return (
    <>
      <Container className="mt-10 pb-14">
        <div className="mb-5">
          <BackNavButton fallbackHref="/products" />
          <Title
            text={product.name}
            size="lg"
            className="mb-5 font-extrabold"
          />
        </div>
        <ProductPhotosSection
          name={product.name}
          description={product.description}
          price={product.price}
          imageUrls={imageUrls}
          cartSlot={
            <AddToCartButton
              kind="product"
              id={product.id}
              name={product.name}
              unitPrice={product.price}
              imageUrl={imageUrls[0]}
              className="w-full sm:w-auto"
            />
          }
        />
      </Container>
    </>
  );
}
