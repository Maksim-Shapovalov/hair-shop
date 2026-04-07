interface Props {
  params: {
    id: string;
  };
}

export default function HairByIdPage({ params }: Props) {
  return <p>Страница волос: {params.id}</p>;
}
