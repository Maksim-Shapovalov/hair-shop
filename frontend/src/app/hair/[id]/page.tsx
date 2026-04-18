import {
  AddToCartButton,
  BackNavButton,
  Container,
  ProductPhotosSection,
  Title,
} from "@/components/shared";
import { Api } from "@/services/api-client";
import { collectHairImageUrls } from "@/services/hairs";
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
  const hair = await Api.hairs.getHairById(id);
  const imageUrls = collectHairImageUrls(hair);

  return (
    <>
      <Container className="mt-10 pb-14">
        <div className="mb-5">
          <BackNavButton fallbackHref="/" />
          <Title text={hair.name} size="lg" className="mb-5 font-extrabold" />
        </div>
        <ProductPhotosSection
          name={hair.name}
          description={hair.description}
          price={hair.price}
          imageUrls={imageUrls}
          cartSlot={
            <AddToCartButton
              kind="hair"
              id={hair.id}
              name={hair.name}
              unitPrice={hair.price}
              imageUrl={imageUrls[0]}
              className="w-full sm:w-auto"
            />
          }
        />
      </Container>
    </>
  );
}
