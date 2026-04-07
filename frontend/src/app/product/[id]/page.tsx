interface Props {
  params: {
    id: string;
  };
}
export default function ProductByIdPage({ params }: Props) {
  return <p>Страница продукта: {params.id}</p>;
}
