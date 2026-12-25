import { Suspense } from "react";
import Interview from "@/components/Interview";

type Props = { params: Promise<{ sessionId: string }> };

async function Content({ params }: Props) {
  const { sessionId } = await params;
  return <Interview key={sessionId} id={sessionId} />;
}

export default function Page(props: Props) {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <Content {...props} />
    </Suspense>
  );
}
