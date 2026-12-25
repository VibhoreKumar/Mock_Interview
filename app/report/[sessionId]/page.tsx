import { Suspense } from "react";
import Report from "@/components/Report";

type Props = { params: Promise<{ sessionId: string }> };

async function Content({ params }: Props) {
  const { sessionId } = await params;
  return <Report id={sessionId} />;
}

export default function Page(props: Props) {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <Content {...props} />
    </Suspense>
  );
}
